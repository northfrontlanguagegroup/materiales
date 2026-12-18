// Run with Node and Playwright from the repository root. Optional CHROMIUM_PATH.
// Only synthetic state is used. All network requests stay in the test context.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright');
const base='https://convoy.invalid';
const assets=new Map(['game','curriculum','workshop','parts','convoy','cities','arcade','scenes'].map(name=>[
  '/'+name+'.js',readFileSync('portal/career/'+name+'.js','utf8')
]));
// Supply classroom examples in memory only. With no private fixture, exercise
// the same controls and scoring using unique sample text, never published answers.
const privateDir=process.env.NF_PRACTICE_DIR;
const courses=['g2','g3','g4','av','individual'];
const decks=Object.fromEntries(courses.map(id=>{
  const rows=privateDir?JSON.parse(readFileSync(join(privateDir,id+'.json'),'utf8')).examples:
    Array.from({length:24},(_,i)=>[i+1,`Sample ${id} ${i} [term${i}]`,`Ejemplo ${id} ${i}`,`texto${i}`]);
  assert.equal(rows.length,24,'Incomplete practice deck for '+id);
  return [id,rows];
}));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({reducedMotion:'reduce',serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==base)return route.abort();
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><main id="lab"></main>'});
    const body=assets.get(url.pathname);
    if(body)return route.fulfill({contentType:'text/javascript',body});
    return route.abort();
  });
  await page.goto(base);
  const summary=await page.evaluate(async decks=>{
    const {setExamples,lessonExamples}=await import('/curriculum.js?v=20261217career2');
    for(const [id,rows] of Object.entries(decks))setExamples(id,rows);

    const {startCareer}=await import('/game.js');
    const workshop=await import('/workshop.js');
    const {careerCities}=await import('/cities.js');
    const {weeklyQuestions}=await import('/convoy.js');
    const lab=document.querySelector('#lab');
    const Clock=Date;
    let now=Clock.UTC(2027,0,6,18);
    window.Date=class extends Clock{
      constructor(...args){super(...(args.length?args:[now]))}
      static now(){return now}
    };
    const roads=Object.fromEntries(['av','g3','g4','g2','individual'].map(id=>[id,{
      stops:Array.from({length:6},(_,n)=>['Prompt '+n,'Reply '+n,'x','y','hint'])
    }]));
    const empty=()=>'';
    const secret=['PrivateAlias','HiddenCarrier','XZX999','PrivateGrade'];
    const get=s=>lab.querySelector(s);
    const all=s=>[...lab.querySelectorAll(s)];
    const btn=id=>get('[data-cr="'+id+'"]');
    const fixtures=[
      {coins:489,xp:145,parts:{Modelo:2,Rines:2},company:secret[1],unit:secret[2]},
      {coins:50,xp:56,parts:{Modelo:0,Rines:0}},
      {coins:350,xp:381,parts:{Modelo:6,Rines:4}}
    ];
    let state,student,checks=0;
    const club=()=>state.career.convoy;
    function check(ok,msg){
      if(!ok)throw Error(msg);
      checks++;
    }
    function hit(id){
      const button=btn(id);
      check(button&&!button.disabled,'Missing action '+id);
      button.click();
    }
    function load(n,id='av',demo=false){
      student=n;
      const group={id,practice:{examples:decks[id]},sessions:[{id:'a',quiz:Array(15).fill(1)}]};
      state={name:secret[0],results:{a:{student:secret[3],attempts:1,best:87}},career:structuredClone(fixtures[n])};
      startCareer({lab,group,state,profile:true,previewMode:demo,
        record:()=>{fixtures[student]=structuredClone(state.career)},
        speaker:empty,stopVoice:empty,icon:empty,esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;'),
        toast:empty,progress:empty,shuffle:items=>[...items],exitLab:empty,missions:{av:[0,'','',[]],g2:[0,'','',[]]},
        newG4:[],roads,g3Cards:[],g3Reference:empty,careerCities,cityScene:empty,...workshop});
      hit('convoy');
    }
    const balances=()=>{
      const {convoy,...career}=state.career;
      return JSON.stringify([career,state.results]);
    };
    function share(){
      hit('cv-share');
      const field=get('#cv-code'),code=field.value;
      check(field.readOnly&&/^NF1-[A-Za-z0-9_-]{32}$/.test(code),'Missing portable code');
      const body=atob(code.slice(4).replaceAll('-','+').replaceAll('_','/'));
      check(secret.every(value=>!lab.innerHTML.includes(value)&&!body.includes(value)),'Private data in card');
      hit('cv-home');
      return code;
    }
    function paste(code,accept=false){
      const before=balances(),cards=JSON.stringify(club().cards);
      hit('cv-add');
      const field=get('#cv-input');
      field.value=code;field.dispatchEvent(new Event('input'));hit('cv-preview');
      check(JSON.stringify(club().cards)===cards,'Preview silently added a classmate');
      if(accept){
        check(!!get('.cv-check .cv-card')&&!!btn('cv-accept'),'Preview unavailable '+get('.cv-notice').textContent);
        // Editing a preview must invalidate the outstanding confirmation.
        field.value='';field.dispatchEvent(new Event('input'));
        check(!btn('cv-accept'),'Obsolete preview still actionable');
        field.value=code;field.dispatchEvent(new Event('input'));hit('cv-preview');hit('cv-accept');
      }else{
        check(!btn('cv-accept')&&!!get('.cv-notice').textContent,'Invalid import approved');
        hit('cv-home');
      }
      check(balances()===before,'Import changed private progress or rewards');
    }
    const answers=new Map();
    for(const group of ['av','g2','g3','g4','individual']){
      const examples=lessonExamples(group),unique=new Set();
      for(let week=0;week<15;week++){
        const cases=weeklyQuestions(group,week);
        check(cases.length===5&&new Set(cases.map(c=>c.prompt)).size===5,'Repeated item in a challenge');
        check(JSON.stringify(cases)===JSON.stringify(weeklyQuestions(group,week)),'Unstable schedule');
        for(const row of cases){
          const example=examples.find(e=>[e.en,e.es,e.prompt].includes(row.prompt));
          check(example&&example.source===row.source&&row.tip.includes(example.gloss),'Wrong course source');
          const expected=row.prompt===example.en?example.es:row.prompt===example.es?example.en:example.gap;
          check(row.choices[0]===expected&&new Set(row.choices).size===3,'Wrong or duplicate answer');
          unique.add(row.prompt);
        }
      }
      check(unique.size===72,'Incomplete weekly rotation in '+group);
    }
    function compete(reload=false){
      const before=balances(),n=student;
      hit('cv-go');
      let hits=0;
      for(let i=0;i<5;i++){
        const prompt=get('h1').textContent,choices=all('.cv-answers button span');
        check(get('.cv-solo .eyebrow').textContent.includes('Avanzado · Sesión'),'Source missing from contest');
        check(choices.length===3&&club().entry.picks.length===i,'Contest length or duplicate guess');
        if(!answers.has(prompt))answers.set(prompt,choices[i%3].textContent);
        const j=choices.findIndex(el=>el.textContent===answers.get(prompt));
        check(j>=0,'Different contest options for classmates');hit('cv-pick'+j);
        check(club().entry.picks.length===i+1&&!btn('cv-pick0')&&!!get('.pt-verdict p').textContent,'Attempt or explanation lost');
        if(!get('.pt-mistake'))hits++;
        if(reload&&i===1){
          load(n);
          check(club().entry.picks.length===2&&btn('cv-go').textContent.includes('3 de 5'),'Reload lost weekly result');
          hit('cv-go');
        }else hit('cv-next');
      }
      check(get('h1').textContent.includes(hits+' de 5')&&all('details').length===5,'Final score or review mismatch');
      hit('cv-home');
      check(!!btn('cv-results')&&!btn('cv-go')&&balances()===before,'Contest paid rewards or allowed second score');
      return hits;
    }
    load(0);
    const a=club().id,old=share(),before=balances();
    paste(old);
    const score=compete(true),first=share();
    check(old!==first&&balances()===before,'Contest did not update snapshot or paid rewards');
    load(0);check(club().id===a&&share()===first&&!btn('cv-go'),'Reload lost identity or weekly result');
    // Changing private labels, exam grade and wallet cannot alter the code.
    fixtures[0].company='DifferentCarrier';fixtures[0].unit='Y000';fixtures[0].coins=2;
    load(0);state.results.a.best=0;state.name='OtherAlias';
    check(share()===first,'Private attributes affected the exported code');
    load(2,'g2');const other=share();
    load(2,'av',true);const demo=share();
    load(1);
    const b=club().id;
    check(a!==b&&!club().cards.length,'Shared profile state');
    for(const invalid of [share(),other,demo,'NF1-',first.slice(0,-1),first+'X',first.slice(0,-1)+(first.endsWith('A')?'B':'A')])paste(invalid);
    check(!club().cards.length,'Invalid card persisted');
    paste('Mi camión en NorthFront\n'+old+'\nModo carrera',true);
    const rival='cv-see'+a;
    check(btn(rival).querySelector('.cv-score').textContent==='Sin marca','Incomplete challenge counted');
    paste(first,true);paste(first,true);paste(old);
    check(club().cards.length===1&&btn(rival).querySelector('.cv-score').textContent===score+' / 5','Duplicate or stale update');
    check(compete()===score&&answers.size===5,'Classmates got different questions');
    check(all('.cv-rank').length===2&&all('.cv-rank').every(r=>r.textContent==='#1'),'Equal scores did not tie');
    const second=share();
    load(0);paste(second,true);
    check(!!btn('cv-see'+b),'Reciprocal import failed');
    fixtures[0].parts.Rines=3;
    load(0);const changed=share();
    load(1);hit(rival);
    check(all('.cv-compare .cv-card').length===2&&get('.cv-compare').textContent.includes('Dorados'),'Missing rival equipment');
    hit('cv-view');
    check(all('.cv-compare .cv-truck svg').length>=2&&secret.every(v=>!lab.innerHTML.includes(v)),'Truck comparison leaked private fields');
    hit('cv-home');paste(changed,true);
    check(club().cards.length===1&&btn(rival).textContent.includes('cromo'),'Equipment failed to update');
    now+=7*86400000;
    load(1);check(!!btn('cv-go')&&club().entry.picks.length===0&&btn(rival).textContent.includes('Otra semana'),'Rollover did not reset standings');
    check(all('.cv-gold').length===0,'Prior scores ranked this week');
    load(0);compete();const renewed=share();
    load(1);paste(renewed,true);paste(first);
    check(club().cards.length===1&&club().cards[0]===renewed,'Stale week replaced a newer card');
    hit(rival);get('details').open=true;hit('cv-delete');
    load(1);check(!btn(rival)&&club().cards.length===0,'Deleted rival came back');
    load(0);check(!!btn('cv-see'+b),'Local removal modified the other profile');
    // Weekly points from a challenge before this content update still count,
    // without crediting the learner with answers to unfamiliar questions.
    const currentScore=share();
    delete fixtures[0].convoy.entry.previous;
    load(0);
    check(share()===currentScore,'Guide migration changed the weekly score or card');
    hit('cv-results');
    check(all('details').length===5&&all('details').every(el=>el.textContent.includes('Reto anterior')),
      'A previous answer was attributed to a new question');
    return {checks,profiles:fixtures.length,questions:answers.size};
  },decks);
  assert.deepEqual(errors,[]);
  console.log(summary);
}finally{await browser.close()}
