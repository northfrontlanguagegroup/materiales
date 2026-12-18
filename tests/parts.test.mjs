// Run with Node and Playwright from the repository root. Optional CHROMIUM_PATH.
// Only synthetic state is used. All network requests stay in the test context.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright');
const base='https://workshop.invalid';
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
    const {setExamples}=await import('/curriculum.js?v=20261217career2');
    for(const [id,rows] of Object.entries(decks))setExamples(id,rows);

    const {startCareer}=await import('/game.js');
    const workshop=await import('/workshop.js');
    const {careerCities}=await import('/cities.js');
    const lab=document.querySelector('#lab');
    const group={id:'av',practice:{examples:decks.av},sessions:['a','b','c','d'].map(id=>({id,quiz:Array(15).fill(1)}))};
    const roads=Object.fromEntries(['av','g3','g4','individual'].map(id=>[id,{
      stops:Array.from({length:6},(_,i)=>['Prompt '+i,'Example answer '+i,'X','Y','Explanation'])
    }]));
    const empty=()=>'';
    let state,saved,seed=45,checks=0,rounds=0,questions=0,inspected=0;
    function check(ok,message){
      if(!ok)throw Error(message);
      checks++;
    }
    const get=s=>lab.querySelector(s);
    const all=s=>[...lab.querySelectorAll(s)];
    const button=id=>get('[data-cr="'+id+'"]');
    function hit(id){const b=button(id);check(b&&!b.disabled,'Missing action '+id);b.click()}
    function shuffle(input){
      const out=[...input];
      for(let n=out.length-1;n>0;n--){
        seed=seed*16807%2147483647;
        const j=seed%(n+1);
        [out[n],out[j]]=[out[j],out[n]];
      }
      return out;
    }
    function load(career={},results={},profile=true,freeDemo=false){
      state={career:structuredClone(career),results:structuredClone(results),
        done:['a','b','c','d'],drafts:{d:{pos:10}}};
      startCareer({lab,group,state,profile,freeDemo,record:()=>{saved=structuredClone(state.career)},
        speaker:empty,stopVoice:empty,icon:empty,esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;'),
        toast:empty,progress:empty,shuffle,exitLab:empty,missions:{av:[0,'','',[]]},
        newG4:[],roads,g3Cards:[],g3Reference:empty,careerCities,cityScene:empty,...workshop});
    }
    const position=b=>[b.style.left,b.style.top].join('/');
    // Learn the rendered diagram from its accessible labels; no answer key or
    // coordinates are copied from the illustrated truck into the test.
    function explore(view){
      hit('pt-view'+view);
      const points=all('.pt-pin'),locations=new Map();
      check(points.length>=8&&!!get('.pt-art svg'),'Incomplete view '+view);
      for(const [i,pin] of points.entries()){
        const english=pin.getAttribute('aria-label').split(' · ').at(-1);
        check(english&&!locations.has(position(pin)),'Missing or duplicate hotspot');
        locations.set(position(pin),english);
        hit('pt-point'+i);
        check(get('.pt-word h2').textContent===english&&pin.getAttribute('aria-pressed')==='true','Wrong part selected');
        check(!!get('.pt-model b').textContent&&!!get('.pt-model p').textContent,'Missing bilingual example');
        inspected++;
      }
      return locations;
    }
    function round(locations,level,mistakes=[]){
      const before=structuredClone(state.career);
      const flags={...before.partSkills},prompts=new Map(),names=new Set(),located=new Set();
      let rewards=0;
      hit('pt-level'+level);hit('pt-go');
      for(let i=0;i<6;i++){
        const name=i<3,clue=get('.pt-question h2').textContent;
        const answers=all(name?'.pt-choice':'.pt-art .pt-pin');
        check(answers.length===(level?4:3),'Unexpected number of choices');
        const term=name?locations.get(position(get('.pt-target'))):level===2?
          prompts.get(clue):[...locations.values()].find(s=>clue.toLowerCase()==='find the '+s.toLowerCase()+'.');
        check(!!term,'Unknown prompt '+clue);
        if(name){prompts.set(clue,term);names.add(term)}
        else located.add(term);
        const terms=answers.map(b=>name?b.querySelector('span').textContent:locations.get(position(b)));
        check(terms.every(Boolean)&&new Set(terms).size===terms.length&&terms.includes(term),'Incorrect answer set '+term);
        const wrong=mistakes.includes(i);
        const answer=answers[terms.findIndex(t=>(t===term)!==wrong)];
        if(!name&&i===5)get('.pt-letters [data-cr="'+answer.dataset.cr+'"]').click();
        else answer.click();
        check(!!get('.pt-verdict.pt-mistake')===wrong&&get('.pt-verdict strong').textContent===term,'Feedback mismatch');
        if(!wrong){
          const prev=flags[term]||0;
          flags[term]=prev|(name?1:2);
          if(prev!==3&&flags[term]===3)rewards+=5;
        }
        const c=state.career;
        check((c.partSkills?.[term]||0)===(flags[term]||0),'Wrong mastery flags for '+term);
        const bonus=before.weekly<100&&before.weekly+rewards>=100?25:0;
        check(c.coins===before.coins+rewards+bonus&&c.xp===before.xp+rewards,'Repeated or missing mastery payment');
        hit('pt-next');questions++;
      }
      check(names.size===3&&located.size===3&&[...located].every(t=>names.has(t)),'Directions tested different parts');
      check(get('.pt-complete h1').textContent.includes((6-mistakes.length)+' de 6'),'Missing six-question result');
      if(rewards){
        const receipt=get('.pt-complete p').textContent;
        const coins=state.career.coins-before.coins;
        check(receipt.includes('+'+coins+' monedas y +'+rewards+' XP.'),'Receipt differs from credited balance');
        check(receipt.includes('bono semanal')===(coins>rewards),'Incorrect weekly prize label');
      }
      rounds++;
    }
    const badges=()=>Object.values(state.career.partSkills||{}).filter(v=>v===3).length;
    load();hit('partsLab');
    const front=explore(0),side=explore(1),rear=explore(2);
    check(new Set([...front.values(),...side.values(),...rear.values()]).size===29,'The full truck lab must retain its 29 parts');
    check(!badges()&&state.career.coins===0&&state.career.xp===0,'Exploring alone awarded credit');
    for(const [view,words] of [front,side,rear].entries()){
      hit('pt-view'+view);
      for(const level of [0,1,2]){
        round(words,level);hit('pt-home');
      }
    }
    check(badges()>=18&&state.career.coins===badges()*5+(badges()>=20?25:0),'Distinct mastery count or payment incorrect');
    hit('back');
    check(!!button('partsLab'),'Training exit missed the dashboard');
    // Train the whole front, change difficulty, and miss an entire replay.
    // A shared part such as Side mirror must not be paid twice.
    const terms=[...front.values()];
    // The short path practices exactly the selected part. An error doesn't
    // erase a correct answer, even when the next visit is a different level.
    load();hit('partsLab');hit('pt-point3');hit('pt-quick');
    function shortRound(missName,missPin){
      check(position(get('.pt-target'))===[...front.keys()][3],'Wrong part for quick practice');
      const correct=b=>b.querySelector('span').textContent===terms[3];
      all('.pt-choice').find(b=>correct(b)!==missName).click();
      hit('pt-next');
      all('.pt-art .pt-pin').find(b=>(front.get(position(b))===terms[3])!==missPin).click();
      hit('pt-next');
      check(get('.pt-complete h1').textContent.includes('de 2 aciertos'),'Quick drill did not finish');
    }
    shortRound(false,true);
    check(saved.partSkills[terms[3]]===1&&saved.coins===0,'First step paid early');
    load(saved);hit('partsLab');hit('pt-point3');hit('pt-level1');hit('pt-quick');
    shortRound(true,false);
    check(saved.partSkills[terms[3]]===3&&saved.coins===5,'Short practice lost a saved answer');
    hit('pt-go');check(position(get('.pt-target'))!==[...front.keys()][3],'Next part repeated');
    hit('pt-home');hit('pt-point3');hit('pt-quick');shortRound(false,false);
    check(saved.coins===5,'Quick replay paid twice');
    const skills=n=>Object.fromEntries(terms.slice(0,n).map(word=>[word,3]));
    load({partSkills:skills(terms.length)});hit('partsLab');hit('pt-view0');
    round(front,1);hit('pt-home');round(front,2,[0,1,2,3,4,5]);hit('pt-return');
    check(state.career.coins===0&&badges()===terms.length,'Replay paid twice or erased mastery');
    load();hit('partsLab');hit('pt-view0');
    round(front,0,[0,1,2]);
    check(Object.values(state.career.partSkills).every(bit=>bit===2)&&badges()===0,'Location alone granted mastery');
    load(saved);hit('partsLab');hit('pt-view0');round(front,0,[3,4,5]);
    check(badges()===3&&state.career.coins===15,'Failed to combine saved skills across rounds');
    // Side-view anchors change with the truck model and installed accessories.
    for(let model=1;model<8;model++){
      load({parts:{Modelo:model,Escapes:model%3,Accesorios:model%4}});
      hit('partsLab');const current=explore(1);round(current,model%3);hit('pt-return');
    }
    const oneExam={a:{attempts:3,best:100}};
    const submitted={b:{attempts:1,best:0}};
    const twoExams={...oneExam,...submitted};
    // Discover prices through the same controls a learner sees. Check every
    // paid item and every free choice, including the color swatches.
    const stock=[],paidCategories=new Set();
    load({coins:500});hit('garage');
    for(const tab of [0,1,2]){
      hit('tab'+tab);
      const keys=all('.wk-tabs button').map(b=>b.dataset.cr.slice(4));
      for(const key of keys){
        hit('part'+key);
        for(const opt of all('.wk-options button')){
          const price=Number(opt.querySelector('small').textContent.match(/(\d+) monedas/)?.[1]||0);
          const index=Number(opt.dataset.cr.slice(3));
          check(opt.classList.contains('wk-locked')===(price>0),'Wrong initial lock '+key+' '+index);
          if(price>0)paidCategories.add(key);
          if(index)stock.push({tab,key,index,price});
        }
      }
    }
    for(const key of ['Modelo','Pintura','Diseño','Rines','Accesorios','Escapes','Adorno','Luces','Caja','Vinil']){
      check(paidCategories.has(key),'No paid option tested for '+key);
    }
    for(const {tab,key,index,price} of stock){
      const pieces=price>=100?4:price>=40?2:price?1:0;
      const exams=price>=100?2:price?1:0;
      const cases=price?[[pieces-1,exams-1,false],[pieces,0,true],[0,exams,true]]:[[0,0,true]];
      for(const [mastered,taken,allowed] of cases){
        load({coins:500,partSkills:skills(mastered)},[{},oneExam,twoExams][taken]);
        hit('garage');hit('tab'+tab);hit('part'+key);hit('opt'+index);
        const item=key+' '+index+' at '+price+' coins, '+mastered+' parts, '+taken+' exams';
        check(button('equip').disabled===!allowed,'Incorrect eligibility '+item);
        if(!allowed){
          const meters=all('.wk-goal progress');
          check(meters.length===2&&meters[0].max===pieces&&meters[1].max===exams,'Wrong goals '+item);
          // The purchase handler itself must recheck eligibility.
          button('equip').disabled=false;hit('equip');
          check(state.career.coins===500&&!state.career.parts?.[key],'Locked order changed the account '+item);
        }else{
          hit('equip');
          check(state.career.coins===500-price&&state.career.parts[key]===index,'Wrong purchase '+item);
        }
      }
    }
    // A basket of inexpensive items stays accessible even when its total
    // crosses the next threshold. Free demo skips learning, not the price.
    load({coins:55,partSkills:skills(1)});hit('garage');hit('tab1');hit('opt1');hit('partLuces');hit('opt1');hit('equip');
    check(state.career.coins===0&&state.career.parts.Rines===1&&state.career.parts.Luces===1,'Basket raised the learning threshold');
    load({coins:135},{},true,true);hit('garage');hit('opt2');hit('equip');
    check(state.career.coins===0&&state.career.parts.Modelo===2,'Demo did not bypass learning');
    function gold(){hit('garage');hit('tab1');hit('opt2')}
    function locked(){
      check(button('equip').disabled,'Gold should be locked');
      const before=state.career.coins;
      button('equip').click();
      check(state.career.coins===before&&state.career.parts?.Rines!==2,'Disabled purchase charged or equipped');
    }
    // Study marks, unsubmitted drafts and out-of-group results do not qualify.
    load({coins:40,partSkills:skills(1)},{z:{attempts:1,best:100},d:{attempts:0}});gold();locked();
    load({coins:39,partSkills:skills(2)});gold();locked();
    load({coins:40},submitted);gold();hit('equip');
    check(state.career.coins===0&&state.career.parts.Rines===2,'Submitted exam should unlock gold at 40 coins');
    // Keep the pending cart while training. One complete round is sufficient.
    load({coins:25});gold();locked();hit('wk-train');
    hit('pt-view0');round(front,1);hit('pt-return');
    check(button('opt2').getAttribute('aria-pressed')==='true'&&state.career.coins===40,'Lost cart or charged before confirming');
    hit('equip');check(state.career.parts.Rines===2&&state.career.coins===0,'Training did not refresh eligibility');
    // The entry tier should be reachable through a single achievement.
    for(const [count,exams] of [[0,{}],[1,{}],[0,submitted]]){
      load({coins:500,partSkills:skills(count)},exams);hit('garage');hit('tab1');hit('opt1');
      if(!count&&!exams.b)locked();
      else{hit('equip');check(state.career.parts.Rines===1,'Entry tier requires more than one achievement')}
    }
    // A tier-three order accepts two separate exams, not repeated attempts.
    const elite=()=>{hit('garage');hit('opt2')};
    load({coins:500,partSkills:skills(3)},oneExam);elite();locked();
    load({coins:500},twoExams);elite();hit('equip');
    check(state.career.parts.Modelo===2,'Two distinct exams did not unlock the truck');
    load({coins:500,partSkills:skills(4)});elite();hit('equip');
    check(state.career.parts.Modelo===2,'Four parts did not unlock the truck');
    // Guest path, no exams. A locked line item must block the whole order
    // without charging or losing another selection.
    load({coins:500,partSkills:skills(2)},{},false);gold();
    check(!button('equip').disabled,'Practice-only path unavailable');
    hit('tab0');hit('opt2');locked();hit('wk-remove-Modelo');hit('equip');
    check(state.career.coins===460&&state.career.parts.Rines===2,'Cart line removal or guest payment failed');
    // Old saves may contain the equipped part but no unlock list.
    load({coins:0,parts:{Rines:2}});hit('garage');hit('tab1');hit('opt0');hit('equip');
    load(saved);gold();hit('equip');
    check(state.career.parts.Rines===2&&state.career.coins===0,'Legacy ownership lost');
    return {checks,rounds,questions,inspected,paidItems:stock.filter(item=>item.price>0).length,paidCategories:paidCategories.size};
  },decks);
  assert.deepEqual(errors,[]);
  console.log(summary);
}finally{await browser.close()}
