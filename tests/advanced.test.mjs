// Run from the repository root with Node.js and Playwright installed:
// node tests/advanced.test.mjs (optionally set CHROMIUM_PATH).
// All traffic stays in this test browser. No real profiles, microphones or network services.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const modules=new Map(['content','lab'].map(name=>{
  const path='/portal/advanced/'+name+'.js';
  return [path,readFileSync('.'+path,'utf8')];
}));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('**/*',route=>{
    const path=new URL(route.request().url()).pathname;
    if(path==='/')return route.fulfill({contentType:'text/html',body:'<!DOCTYPE html><main id="lab"></main>'});
    if(modules.has(path))return route.fulfill({contentType:'text/javascript',body:modules.get(path)});
    return route.abort();
  });
  await page.goto('https://advanced.invalid/');
  const report=await page.evaluate(async()=>{
    const {advancedPractice}=await import('/portal/advanced/lab.js');
    const {topics,cases,classCases}=await import('/portal/advanced/content.js');
    const lab=document.querySelector('#lab');
    const counts={checks:0,expert:0,mixed:0,retries:0,interruptions:0};
    const check=(ok,msg)=>{
      if(!ok)throw Error(msg+'\n'+lab.innerText.slice(0,600));
      counts.checks++;
    };
    const find=id=>lab.querySelector('[data-ax="'+id+'"]');
    const hit=id=>{const b=find(id);check(b&&!b.disabled,'Missing button '+id);b.click()};
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const empty=()=>'';
    let seed=13;
    const shuffle=items=>{
      const out=[...items];
      for(let i=out.length-1;i>0;i--){
        seed=(seed*16807)%2147483647;
        const j=seed%(i+1);
        [out[i],out[j]]=[out[j],out[i]];
      }
      return out;
    };
    let state,saved,release=empty;
    function load(profile){
      release();
      state=profile?structuredClone(saved):{};
      advancedPractice({lab,state,profile,route:'route',topics,cases,classCases,shuffle,esc,
        record:()=>{saved=structuredClone(state)},icon:empty,toast:empty,progress:empty,
        exitLab:empty,goLab:empty,onRelease:cleanup=>{release=cleanup}});
    }
    const trip=()=>state.advanced.trip;
    const truck=()=>lab.querySelector('.ax-truck')?.getAttribute('transform');
    const verifyMap=done=>{
      const label=lab.querySelector('.ax-map')?.getAttribute('aria-label')||'';
      check(!!truck()&&label.includes(' '+done+' de 48'),'Truck position or map progress missing');
    };
    function interrupt(profile){
      const expected=JSON.stringify(trip());
      hit('back');load(profile);
      check(JSON.stringify(trip())===expected,'Trip changed on re-entry');
      hit('resume');counts.interruptions++;
    }
    function answer(k,correct=true){
      const buttons=[...lab.querySelectorAll('[data-ax^="say"]')];
      check(buttons.length===3,'Expected three distinct choices');
      const button=buttons.find(b=>b.querySelector('span').textContent===cases[k][correct?2:3]);
      check(button,'Missing expected reply');
      button.click();
    }
    const input=()=>lab.querySelector('#ax-input');
    function submit(value,enter=false){
      input().value=value;
      if(enter)input().dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));
      else hit('check');
    }
    const assertOrder=()=>{
      const q=trip().queue;
      check(new Set(q).size===q.length,'Duplicate queued case');
      check(q.every((k,i)=>Math.floor(k/6)===Math.floor((48-q.length+i)/6)),'A case crossed a stage boundary');
    };
    check(cases.length===48&&new Set(cases.map(c=>c[0])).size===48,'Expected 48 distinct cases');
    for(const row of cases){
      check(row.length===7&&new Set(row.slice(2,5)).size===3,'Invalid case');
      check(row[2].split(row[6]).length===2,'Writing target must occur exactly once');
    }
    check(topics.length===16&&topics.every(t=>t.words.length===18),'Expected 16 topics of 18 expressions');
    for(const mode of ['expert','mixed']){
      const profile=mode==='expert';
      if(profile)saved={};
      load(profile);hit('work');hit(mode);
      let writeCount=0;
      for(let done=0;done<48;done++){
        assertOrder();
        const k=trip().queue[0];
        verifyMap(done);
        const before=truck();
        check(lab.querySelector('.ax-question').textContent===cases[k][0],'Incorrect incoming message');
        check(lab.querySelector('.ax-log p').textContent===cases[k][1],'Incorrect context');
        if(done===6||done===42)interrupt(profile);
        answer(k);
        const needsWriting=mode==='expert'||k%2===1;
        check(!!input()===needsWriting,'Unexpected writing frequency');
        if(needsWriting){
          if(!writeCount){
            input().value='unfinished';interrupt(profile);answer(k);
            check(!input().value,'Unsubmitted text persisted');
            submit('   ');
            check(input()&&!find('next'),'Empty answer was graded');
          }
          const word=cases[k][6];
          check(!lab.querySelector('.ax-work .ax-option'),'Choices exposed during recall');
          check(lab.querySelector('.ax-gap mark')?.textContent!==word,'Expression not hidden');
          submit(' '+word.toUpperCase().replaceAll("'","’")+'. ',!!(done%2));writeCount++;
        }
        check(!trip().errors.length&&trip().queue.length===47-done,'Correct response not accepted');
        check(lab.querySelector('.ax-note')?.textContent.includes(cases[k][5]),'Missing feedback');
        verifyMap(done+1);
        check(truck()!==before,'The truck failed to advance');
        counts[mode]++;
        if(done===47)load(profile);
        else hit('next');
      }
      check(writeCount===(profile?48:24),'Unexpected written response count');
      check(!!find('again')&&state.advanced.best===48,'Perfect score missing after restart');
      check(lab.querySelectorAll('.ax-stages .ax-card').length===8,'Missing stage results');
      hit('again');
      check(!trip()&&find(mode),'Unable to start another trip');
    }
    // Exercise a wrong reply, a wrong written expression and a skipped answer.
    // Miss one case in each stage twice, once before and once after re-entering.
    const profile=true;
    load(profile);hit('expert');
    for(let leg=0;leg<8;leg++){
      const first=trip().queue[0],before=truck();
      if(leg%3===0)answer(first,false);
      else{
        answer(first);
        if(leg%3===1)submit('unrelated answer');
        else hit('skip');
      }
      check(truck()===before,'The truck moved after an incorrect response');
      check(trip().queue[5]===first&&trip().queue.length===48-leg*6,'Wrong case not deferred within stage');
      check(trip().errors.length===leg+1,'Wrong first-attempt score');
      assertOrder();
      hit('next');interrupt(profile);
      for(let j=0;j<5;j++){
        const k=trip().queue[0];
        check(k!==first,'Repeated case too early');
        answer(k);submit(cases[k][6]);hit('next');
      }
      check(trip().queue[0]===first,'Missing end-of-stage retry');
      answer(first,false);
      check(trip().errors.length===leg+1,'Retry counted as a new error');
      assertOrder();
      hit('next');answer(first);submit(cases[first][6]);hit('next');
      counts.retries++;
    }
    check(find('again')&&trip().queue.length===0,'Failed to finish after corrections');
    check(lab.querySelector('.ax-side').textContent.includes('40 / 48'),'Incorrect first-attempt result');
    check(state.advanced.best===48,'A lower score erased a previous record');
    check(lab.querySelectorAll('details.ax-card').length===8,'Missing review items');
    check([...lab.querySelectorAll('.ax-stages .ax-card')].every(row=>row.textContent.includes('5 / 6')),'Incorrect stage breakdown');
    const before=JSON.stringify(trip());
    hit('course');
    const lesson=k=>{
      check(lab.querySelector('.ax-question').textContent===classCases[k][0],'Incorrect session');
      const choice=[...lab.querySelectorAll('[data-ax^="say"]')].find(b=>b.querySelector('span').textContent===classCases[k][2]);
      check(!!choice,'Missing correct answer');
      choice.click();
      submit(classCases[k][6]);
      check(lab.querySelector('.ax-note').textContent.includes(classCases[k][5]),'Missing session feedback');
      hit('next');
    };
    for(let i=0;i<48;i++){
      lab.querySelector('#ax-lesson').value=String(i);hit('one');lesson(i);
      check(!state.advanced.course.trip,'An individual exercise changed the route');
    }
    hit('expert');
    for(let i=0;i<48;i++){
      const k=state.advanced.course.trip.queue[0];
      verifyMap(i);lesson(k);
      if(i===16){hit('back');hit('work');hit('course');hit('resume')}
    }
    check(state.advanced.course.best===48,'Course not successfully completed');
    check(JSON.stringify(trip())===before,'The two routes shared progress');
    counts.sessions=48;counts.standalone=48;
    release();
    return counts;
  });
  assert.deepEqual(errors,[]);
  console.log(report);
}finally{await browser.close()}
