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
// Use the private test build when available. CI uses inert synthetic exercises.
const study=process.env.NF_STUDY_DIR?JSON.parse(readFileSync(process.env.NF_STUDY_DIR+'/av.json','utf8')):Object.fromEntries(
  Array.from({length:44},(_,i)=>{
    const n=i+1,extra=n<29&&![3,4,5].includes(n);
    const cards=Array.from({length:5},(_,j)=>['Ficha '+n+'.'+j,'Question '+n+'.'+j+'?','¿Pregunta '+n+'.'+j+'?','I see '+n+' boxes.','Veo '+n+' cajas.','Pista '+n+'.'+j]);
    const exam=cards.flatMap(c=>[c[4]+' → I ___ '+n+' boxes.','Can you ___ it?','They ___ it.','We ___ them.'].map((p,k)=>[k===3?'Otro ejemplo':p,'see','seeing','seen','saw',c[5]]));
    return [n,{extra,cards,exam}];
  }));
const group={id:'av',sessions:Object.entries(study).map(([n,study])=>({n:+n,study}))};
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
  const report=await page.evaluate(async group=>{
    const {advancedPractice}=await import('/portal/advanced/lab.js');
    const {buildAdvanced}=await import('/portal/advanced/content.js');
    const {topics,cases,classCases,normalCases,normalClasses}=buildAdvanced(group);
    const data={buildAdvanced,group};
    const lab=document.querySelector('#lab');
    const counts={checks:0,rounds:0,questions:0,standalone:0,interruptions:0,writing:0,hints:0,reviewed:0};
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
    let state,saved={},release=empty;
    function load(profile){
      release();
      state=profile?structuredClone(saved):{};
      advancedPractice({lab,state,profile,route:'route',...data,shuffle,esc,
        record:()=>{saved=structuredClone(state)},icon:empty,toast:empty,progress:empty,
        exitLab:empty,goLab:empty,onRelease:cleanup=>{release=cleanup}});
    }
    const track=kind=>kind==='course'?state.advanced.course:state.advanced;
    const round=kind=>track(kind).round;
    const bank=(kind,hard)=>kind==='course'?(hard?classCases:normalClasses):(hard?cases:normalCases);
    const truck=()=>lab.querySelector('.ax-truck')?.getAttribute('transform');
    const verifyMap=done=>{
      const label=lab.querySelector('.ax-map')?.getAttribute('aria-label')||'';
      check(!!truck()&&label.includes(' '+done+' de 12 '),'Missing map progress for '+done);
    };
    const input=()=>lab.querySelector('#ax-input');
    function assertQuestion(row){
      check(lab.textContent.includes(row[8]),'Missing source label');
      check(lab.textContent.includes(row[0]),'Wrong prompt for selected track and difficulty: '+row[0]);
      check(lab.textContent.includes(row[1]),'Missing context');
      const options=[find('say0'),find('say1'),find('say2')];
      check(options.every(Boolean)&&row.slice(2,5).every(s=>options.some(b=>b.textContent.endsWith(s))),'Missing answer or distractors');
      return options;
    }
    function answer(row,ok=true){
      const choices=assertQuestion(row);
      if(row[7]){
        const clue=lab.querySelector('.ax-clue');
        check(clue?.hidden,'The hint should be hidden initially');
        hit('hint');
        check(!clue.hidden&&clue.textContent===row[7],'Incorrect hint');
        hit('hint');check(clue.hidden,'The hint could not be closed');
        counts.hints++;
      }
      const chosen=choices.find(b=>b.textContent.endsWith(row[ok?2:3]));
      chosen.click();
      check(!input()&&!!find('next'),'A scored answer must not require writing');
      const note=lab.querySelector('.ax-note');
      check(note&&note.textContent.includes(row[5]),'Missing explanation');
    }
    function writing(row,kind,correct){
      const snapshot=JSON.stringify(round(kind));
      hit('write');
      check(!!input(),'Missing optional writing field');
      input().value=correct?row[6]:'unrelated words';
      if(correct){
        const enter=new KeyboardEvent('keydown',{key:'Enter',cancelable:true,bubbles:true});
        input().dispatchEvent(enter);
        check(enter.defaultPrevented,'Enter may activate Continue and skip the explanation');
      }else hit('check');
      check(!!find('next')&&!find('next').disabled,'Writing blocked progression');
      check(!!lab.querySelector('.ax-note.ax-miss')===!correct,'Wrong writing feedback');
      check(JSON.stringify(round(kind))===snapshot,'Writing changed the score or progress');
      counts.writing++;
    }
    function interrupt(profile,kind){
      const before=JSON.stringify(round(kind)),hard=!!state.advanced.hard;
      hit('back');
      hit(kind==='course'?'work':'course');
      hit(kind);
      load(profile);
      check(!!state.advanced.hard===hard,'Difficulty changed after reopening');
      check(JSON.stringify(round(kind))===before,'The saved round changed on re-entry');
      hit('resume');
      counts.interruptions++;
    }
    function standalone(hard){
      const before=JSON.stringify(round('course'));
      for(let k=0;k<48;k++){
        const select=lab.querySelector('#ax-lesson');
        check(select&&select.options.length===48,'Missing class selector or integrative lessons');
        select.value=String(k);hit('one');
        answer(bank('course',hard)[k],k%3!==0);
        hit('next');
        check(JSON.stringify(round('course'))===before,'Standalone practice changed round progress');
        counts.standalone++;
      }
    }
    const sourceLessons=new Set([3,4,5,...Array.from({length:16},(_,i)=>i+29)]);
    const sourceNumber=s=>Number(s.split(' ').at(-1));
    check(normalClasses.every(r=>sourceLessons.has(sourceNumber(r[8])))&&new Set(normalClasses.map(r=>r[8])).size===19,'Missing a source lesson');
    check(topics.every(t=>t.words.every(w=>sourceLessons.has(sourceNumber(w[6])))&&t.prompts.every(p=>sourceLessons.has(sourceNumber(p.source)))),'Missing vocabulary source');
    check(!buildAdvanced({id:'av',sessions:group.sessions.filter(s=>s.n!==42)}),'A missing source must prevent play');
    advancedPractice({lab,buildAdvanced,group:{id:'av',sessions:[]},onRelease:empty});
    check(find('retry')&&find('exit'),'Learner must be able to recover when source is unavailable');
    check(topics.length===16&&topics.every(t=>t.words.length===18),'Expected 16 topics of 18 expressions');
    for(const rows of [cases,classCases,normalCases,normalClasses]){
      check(rows.length===48,'Wrong case count');
      for(const row of rows){
        check(row.length>=7&&new Set(row.slice(2,5)).size===3,'Invalid answer set');
        check(sourceLessons.has(sourceNumber(row[8])),'Invalid source lesson');
        check(row[6]&&row[2].split(row[6]).length===2,'Writing target must occur exactly once');
        if(rows===normalCases||rows===normalClasses)check(!!row[7]?.trim(),'Missing Spanish hint');
      }
    }
    // Use a fresh profile for the default level and a guest for the harder level.
    for(const hard of [false,true]){
      const profile=!hard;
      load(profile);
      check(!state.advanced.hard&&!!find('one'),'New learners should see the regular classroom track');
      if(hard)hit('expert');
      check(!!state.advanced.hard===hard,'Home difficulty switch failed');
      for(const kind of ['course','work']){
        if(kind==='work')hit('work');
        const other=kind==='work'?'course':'work';
        const untouched=JSON.stringify(round(other));
        const rows=bank(kind,hard),seen=new Set();
        hit('mixed');
        for(let n=0;n<4;n++){
          if(n)hit('again');
          const t=round(kind);
          check(t&&t.ids.length===12&&new Set(t.ids).size===12&&t.done===0,'Expected a fresh 12-question round');
          const ids=[...t.ids];
          check(new Set(ids.map(k=>Math.floor(k/6))).size===8,'Missing a topic in this round');
          for(const k of ids){
            check(Number.isInteger(k)&&k>=0&&k<48&&!seen.has(k),'Repeated or invalid case across four rounds');
            seen.add(k);
          }
          const wrong=[];
          for(let i=0;i<12;i++){
            const k=ids[i],row=rows[k];
            if(n===0&&i===1){
              hit('expert');
              check(!!state.advanced.hard!==hard&&round(kind).done===i,'In-question difficulty switch failed');
              assertQuestion(bank(kind,!hard)[k]);
              hit('expert');
              check(!!state.advanced.hard===hard,'Failed to restore level');
            }
            if(n===0&&i===2&&kind==='course'){
              hit('back');standalone(hard);hit('resume');
            }
            if(i===5)interrupt(profile,kind);
            verifyMap(i);
            const before=truck();
            const correct=n===1||i%4!==0;
            if(!correct)wrong.push(k);
            answer(row,correct);
            check(round(kind).done===i+1&&round(kind).ids.join()===ids.join(),'Unexpected requeue or skipped question');
            check(round(kind).errors.join()===wrong.join(),'Wrong score or error IDs');
            verifyMap(i+1);
            check(truck()!==before,'Truck did not advance');
            if(i===3||i===7)writing(row,kind,i===3);
            hit('next');counts.questions++;
          }
          check(!!find('again'),'No results after 12 replies');
          check(track(kind).best12===(n===0?9:12),'Best score not preserved');
          hit('back');hit('results');
          check(!!find('again')&&track(kind).best12===(n===0?9:12),'Last result not accessible');
          const final=JSON.stringify(round(kind));
          check(lab.querySelectorAll('[data-ax^="redo"]').length===wrong.length,'Incorrect review list');
          check(lab.querySelector('.ax-side').textContent.includes((12-wrong.length)+' / 12'),'Wrong final score');
          for(const k of wrong){
            hit('redo'+k);answer(rows[k]);hit('next');
            check(!!find('again')&&JSON.stringify(round(kind))===final,'Optional review affected final score');
            counts.reviewed++;
          }
          counts.rounds++;
        }
        check(seen.size===48,'Four rounds did not cover every lesson');
        check(JSON.stringify(round(other))===untouched,'Work and course tracks shared progress');
        hit('back');
      }
    }
    // Migrate without discarding prior records, and finish even if every response is wrong.
    const legacy={queue:Array.from({length:41},(_,i)=>i+7),errors:[2],expert:true};
    saved={advanced:{words:{'food.1':2,'home.0':-1},selected:'work',trip:structuredClone(legacy),best:38}};
    load(true);
    hit('mixed');
    const ids=round('work').ids;
    check(state.advanced.previousWords['food.1']===2&&!state.advanced.words['food.1'],'Old vocabulary was dropped or incorrectly reassigned');
    check(!state.advanced.hard&&ids[1]!==6&&ids[2]!==6,'Legacy progress or difficulty migration failed');
    for(const [i,k] of ids.entries()){
      if(i===5)hit('expert');
      answer(bank('work',i>=5)[k],false);
      if(i===11){hit('back');load(true);hit('results')}
      else hit('next');
    }
    check(round('work').done===12&&round('work').errors.length===12&&track('work').best12===0,'All mistakes must still finish the round');
    check(JSON.stringify(saved.advanced.trip)===JSON.stringify(legacy)&&saved.advanced.best===38,'Historical results lost');
    hit('redo'+ids[1]);answer(normalCases[ids[1]]);hit('next');
    hit('redo'+ids[7]);answer(cases[ids[7]]);hit('next');
    hit('life');hit('topic0');
    check(lab.textContent.includes(topics[0].words[6][6]),'Missing vocabulary attribution');
    hit('talk');check(lab.textContent.includes(topics[0].prompts[1].source),'Missing conversation attribution');
    hit('model');check(lab.textContent.includes(topics[0].prompts[1].model),'Missing model');hit('back');
    check(find('level1').getAttribute('aria-pressed')==='true','Unexpected initial vocabulary level');
    hit('write');
    for(let i=0;i<6;i++){hit('skip');hit('next')}
    check(find('review')&&lab.textContent.includes('0 de 6'),'Writing should finish after six prompts');
    hit('life');hit('mix');
    for(let i=0;i<12;i++){
      const line=lab.querySelector('h1').textContent;
      const items=topics.flatMap(topic=>topic.words).filter(row=>row[2].replace('___','______')===line);
      check(items.length>0,'Missing word when grading mixed vocabulary');
      const choice=[0,1,2].find(n=>items.every(row=>find('pick'+n).querySelector('span').textContent!==row[0]));
      hit('pick'+choice);hit('next');
    }
    check(find('review')&&lab.textContent.includes('0 de 12'),'Mixed vocabulary must stop at twelve even after mistakes');
    hit('review');
    check(!!find('pick0'),'Optional review did not start');

    const guest=localStorage.getItem('nf.av.practice.1');
    load({cloud:true});
    check(lab.querySelector('.ax-foot').textContent.includes('cuenta de NorthFront'),'Cloud destination missing');
    hit('course');hit('mixed');
    const recorded=JSON.stringify(saved.advanced.course.round);
    load({cloud:true});
    check(!!find('resume')&&recorded===JSON.stringify(round('course')),'Course round missing from cloud snapshot');
    check(guest===localStorage.getItem('nf.av.practice.1'),'Cloud round changed local guest progress');
    load(true);
    check(lab.querySelector('.ax-foot').textContent.includes('perfil local'),'Local destination missing');

    release();
    return counts;
  },group);
  assert.deepEqual(errors,[]);
  console.log(report);
}finally{await browser.close()}
