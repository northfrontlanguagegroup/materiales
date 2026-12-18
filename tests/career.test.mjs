// From the repository root with Node.js and Playwright installed:
// node tests/career.test.mjs  (optionally set CHROMIUM_PATH)
// The browser intercepts every request; this never signs into an account or changes a student's data.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const read=path=>readFileSync('portal/'+path,'utf8');
// NF_PRACTICE_DIR is optional. Only exercise data needed by this test enters the
// isolated browser. No serialized exercises or answers belong in the repository.
const privateDir=process.env.NF_PRACTICE_DIR;
const courses=['g2','g3','g4','av','individual'];
const decks=Object.fromEntries(courses.map(id=>{
  const {guest,mission,road,voiceIDs,g3Cards,newG4,examples}=privateDir?
    JSON.parse(readFileSync(join(privateDir,id+'.json'),'utf8')):
    {mission:[0,'','',[]],road:{stops:[]},voiceIDs:{},
      examples:Array.from({length:24},(_,i)=>[i+1,`Sample ${id} ${i} [term${i}]`,`Ejemplo ${id} ${i}`,`texto${i}`]),
      g3Cards:Array.from({length:15},(_,i)=>[`Prompt ${i}`,`Sample|response|${i}`,'x',`Item ${i}`,'y','z','Hint',['log','right','bay'][i%3],i+1]),
      newG4:[]};
  assert.equal(examples.length,24,'Incomplete practice deck for '+id);
  if(id==='g3')assert.equal(g3Cards.length,15,'Incomplete G3 deck');
  return [id,{guest,mission,road,voiceIDs,g3Cards,newG4,examples}];
}));
if(!privateDir)console.log('Synthetic career fixtures. Class text and recorded audio checks require NF_PRACTICE_DIR.');
const recordings=readdirSync('portal/audio').filter(f=>f.endsWith('.mp3')&&statSync('portal/audio/'+f).size>100);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const path=new URL(route.request().url()).pathname;
    if(path==='/')return route.fulfill({contentType:'text/html',body:'<!DOCTYPE html><div id="lab"></div>'});
    if(['/game.js','/cities.js','/curriculum.js','/arcade.js'].includes(path))return route.fulfill({contentType:'text/javascript',body:read('career'+path)});
    return route.abort();
  });
  await page.goto('https://career.invalid/');
  const outcome=await page.evaluate(async({recordings,decks,real})=>{
    // Freeze the page on a Wednesday, then advance one week for the rollover check.
    const Calendar=Date, initialDate=Calendar.UTC(2027,0,6,18);
    let clock=initialDate;
    window.Date=class extends Calendar{
      constructor(...args){super(...(args.length?args:[clock]))}
      static now(){return clock}
    };
    const {startCareer}=await import('/game.js');
    const {careerCities}=await import('/cities.js');
    const {careerArcade}=await import('/arcade.js');
    const {setExamples,lessonCards,lessonExamples}=await import('/curriculum.js?v=20261217career2');
    const missions={},roads={};
    for(const [id,s] of Object.entries(decks)){
      setExamples(id,s.examples);
      missions[id]=s.mission;
      roads[id]=s.road;
    }
    const {g3Cards}=decks.g3,{newG4}=decks.g4;
    const g3Reference=()=>'<div class="g3ref"></div>';
    let voiceIDs;
    const lab=document.getElementById('lab');
    let state,group,profileSave,checks=0,completed=0,legacy=0,weeklyTrips=0,misses=0,typed=0;
    const check=(ok,message)=>{
      if(!ok)throw Error(group?.id+' '+message);
      checks++;
    };
    const find=id=>lab.querySelector('[data-cr="'+id+'"]');
    const hit=id=>{check(find(id)&&!find(id).disabled,'Missing '+id);find(id).click()};
    const empty=()=>'';
    const played=new Set(),models=new Set();
    let guides;
    const audio=text=>{
      if(!real||models.has(text)){played.add(text);return}
      const clip=voiceIDs[text];
      check(clip&&recordings.includes(clip+'.mp3'),'Missing classroom audio');
      played.add(clip);
    };
    const lines=new Map();
    let seed=13579,unordered=false;
    const shuffle=arr=>{
      const copy=[...arr];
      if(unordered){
        for(let i=copy.length-1;i>0;i--){
          seed=(seed*16807)%2147483647;
          const j=seed%(i+1);[copy[i],copy[j]]=[copy[j],copy[i]];
        }
      }
      return copy;
    };
    const options=prefix=>[...lab.querySelectorAll('[data-cr^="'+prefix+'"]')];
    function load(id,save,profile=true){
      group={id,practice:{guest:decks[id].guest,examples:decks[id].examples}};state={career:structuredClone(save)};
      startCareer({group,state,lab,profile,record:()=>profileSave=structuredClone(state.career),
        speaker:audio,stopVoice:empty,icon:empty,esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;'),
        toast:msg=>check(false,msg),progress:empty,shuffle,exitLab:empty,
        missions,newG4,roads,g3Cards,g3Reference,careerCities,careerArcade,cityScene:empty,truckSVG:empty,modelName:empty});
    }
    function solve(wrong=false){
      const t=state.career.trip;
      const item=t.queue[0],before=t.done,errors=t.errors;
      if(find('say0')){
        const lesson=guides[item.id];
        const answer=lesson.line;
        check(lab.innerText.includes(lesson.source),'Missing route source');
        const option=options('say').find(b=>(b.querySelector('b').textContent===answer)!==wrong);
        check(!!option,'Correct choice missing');
        hit(option.dataset.cr);
      }else{
        const q=lab.querySelector('h1').innerText;
        check(lab.innerText.includes('Sesión'),'Missing class source');
        hit('listen');hit('slow');
        if(find('intent0')){
          const intent=g3Cards[+item.id.slice(3)][3];
          hit(options('intent').find(b=>b.textContent===intent).dataset.cr);
        }
        const input=lab.querySelector('#cr-word');
        if(input){
          const sentence=lines.get(q);
          check(!!sentence,'Missing exercise answer');
          const words=sentence.split(' ');
          input.value=wrong?'incorrect':words[words.length-(words.length<=3?1:2)];
          input.dispatchEvent(new Event('input'));typed++;
        }else{
          let sentence=lines.get(q);
          const tokens=[];
          const pool=options('add');
          while(sentence){
            const matches=pool.filter(b=>!tokens.includes(b)&&
              (sentence===b.textContent||sentence.startsWith(b.textContent+' ')));
            check(matches.length>0,'Missing exercise tile');
            const part=matches.sort((a,b)=>b.textContent.length-a.textContent.length)[0];
            tokens.push(part);
            sentence=sentence.slice(part.textContent.length).trimStart();
          }
          if(wrong)tokens.reverse();
          for(const b of tokens)hit(b.dataset.cr);
        }
        hit('check');hit('model');
      }
      check(t.done===before+Number(!wrong||group.id==='av'),'Incorrect completed count '+item.id);
      check(t.errors===errors+Number(wrong&&!item.retry),'Mistake charged twice');
      check(t.done+t.queue.length===t.count,'Queue inconsistent');
      check(!!find('next'),'Missing feedback');if(wrong)misses++;
    }
    const receipt=(fee,xp,trips,route)=>{
      const c=state.career;
      check(c.trip===null&&c.trips===trips,'Duplicate or missing payment');
      check(c.coins===fee&&c.xp===xp,'Balance incorrect '+[c.coins,c.xp,fee,xp]);
      check(c.visits[route]===1,'Stamp missing');
      load(group.id,profileSave);
      check(!find('resume')&&state.career.coins===fee,'Repeat collection after restart');
    };
    check(careerCities.length===12,'Expected 12 routes');
    for(const id of ['g2','g3','g4','av','individual']){
      voiceIDs=decks[id].voiceIDs;
      lines.clear();
      guides=lessonCards(id);
      models.clear();
      for(const sentence of lessonExamples(id))models.add(sentence.en);
      if(id==='g3')g3Cards.forEach(([q,s])=>{lines.set(q,s.replaceAll('|',' '));audio(q);audio(lines.get(q))});
      else for(const card of Object.values(guides))if(!card.scenario)lines.set(card.q,card.line);
      const examples=lessonExamples(id);
      load(id,{});hit('hub');unordered=true;
      for(const game of [0,1,2]){
        hit('game'+game);
        for(let turn=0;turn<4;turn++){
          if(game===1){
            const tile=find('ca-en'+turn);
            const row=examples.find(r=>r.term===tile.querySelector('[lang=en]').textContent);
            check(row&&tile.textContent.includes(row.source),'Missing matching-game source');
            hit('ca-en'+turn);
            hit(options('ca-es').find(b=>b.textContent===row.gloss).dataset.cr);
          }else{
            if(!game){hit('ca-play');hit('ca-slow')}
            const prompt=lab.querySelector(game?'.ca-order [lang=en]':'.ca-script p').textContent;
            const row=examples.find(r=>(game?r.prompt:r.en)===prompt);
            check(row&&lab.textContent.includes(row.source),'Missing arcade class source');
            const choice=options('ca-option').find(b=>game?b.textContent.endsWith(', '+row.gap):
              b.querySelector('[lang=es]').textContent===row.es);
            check(!!choice,'Arcade translation or keyword missing');
            hit(choice.dataset.cr);
            if(turn<3)hit('ca-next');
          }
        }
        check(!!find('ca-again')&&state.career.arcade[game]===4,'Arcade did not award four matches');
        hit('ca-hub');
      }
      load(id,{});hit('atlas');hit('see11');
      check(find('route-11')?.disabled,'Locked route available');
      unordered=true;
      for(const [i,route] of careerCities.entries()){
        load(id,{trips:9,skills:{r0:1,dot0:1}});
        hit('atlas');hit('see'+i);hit('route-'+i);
        const t=state.career.trip;
        check(t?.queue[0].id==='radio'+i&&t.queue.at(-1).id==='dock'+i,'Wrong dispatch or receiving');
        check(t.queue.slice(1,-1).every(x=>!(/^(radio|dock)\d/.test(x.id))),'Unrelated city in queue');
        check(t.count===5+(route.need>=1)+(route.need>=4),'Stop count');
        if(id!=='g3')check(new Set(t.queue.map(item=>guides[item.id].model)).size===t.count,'Repeated phrase');
        check(lab.querySelector('h1').textContent===guides['radio'+i].q,'Wrong dispatch level');
        solve();hit('back');load(id,profileSave);hit('resume');
        check(state.career.trip.done===1,'Could not resume a partial trip');
        while(state.career.trip.queue.length){
          solve();
          if(state.career.trip.queue.length)hit('next');
        }
        if(i%2){load(id,profileSave);hit('resume')}else hit('next');
        receipt(route.fee+10,t.count*10,10,i);completed++;
        if(i<6){
          const count=[3,3,4,4,5,5][i];
          const current=id==='g3'?'dot0':'cdl';
          const save={coins:121,xp:64,trips:7,parts:{Modelo:1},unlocked:{Modelo:[1]},trip:{route:i,count,done:count-1,errors:0,queue:[{id:current}]}};
          load(id,save);hit('resume');solve();hit('next');
          receipt(route.fee+126,64+count*10,8,i);
          check(state.career.unlocked.Modelo[0]===1&&state.career.parts.Modelo===1,'Lost legacy garage');
          legacy++;
        }
      }
      unordered=false;
      load(id,{});hit('route-0');
      solve(true);hit('next');solve(true);hit('next');
      for(let k=0;k<3;k++){solve();hit('next')}
      if(id!=='av'){solve(true);hit('next');solve();hit('next');solve();hit('next')}
      receipt(careerCities[0].fee-5,40,1,0);
      check(state.career.skills.radio0<0,'Unreviewed mistake forgotten');
      hit('study');hit('ans0');hit('next');hit('ans0');hit('next');
      check(!Object.values(state.career.skills).some(s=>s<0),'Review did not clear errors');
      clock=initialDate;
      const rewards=()=>{
        const {coins,xp,weekly,trips,streak,best,visits,unlocked}=state.career;
        return JSON.stringify({coins,xp,weekly,trips,streak,best,visits,unlocked});
      };
      const startCity=i=>{hit('atlas');hit('see'+i);hit('route-'+i)};
      const finishCity=(missesAt=[])=>{
        const t=state.career.trip;
        let step=0;
        while(t.queue.length){
          check(step<2*t.count,'Unbounded correction queue');
          solve(missesAt.includes(step++));hit('next');
        }
        check(state.career.trip===null,'Trip was not settled');
      };
      // Two of five first tries, even after corrections, must leave Dallas payable.
      load(id,{});startCity(0);finishCity([0,1,4]);
      check(state.career.coins===0&&state.career.visits[0]===0&&state.career.trips===0,'Low score awarded coins or progress');
      load(id,profileSave);
      startCity(0);finishCity();
      check(state.career.trips===1&&state.career.visits[0]===1&&state.career.coins===50,'Low score consumed city eligibility');

      // Half rounded up means 3/6 and 4/7. One fewer is practice only.
      for(const [city,count] of [[2,6],[4,7]]){
        load(id,{trips:9});startCity(city);
        const minimum=Math.ceil(count/2);
        finishCity([0,1,2,count-1]);
        check(state.career.trips===9&&!state.career.coins&&!state.career.xp&&!state.career.visits[city],
          'A score below '+minimum+'/'+count+' earned a reward');
        hit('route-'+city);finishCity([0,1,count-1]);
        check(state.career.trips===10&&state.career.visits[city]===1&&state.career.xp===10*count-15&&
          state.career.coins===careerCities[city].fee-10,'Threshold '+minimum+'/'+count+' rejected or paid incorrectly');
      }

      // The first qualifying delivery includes the event and streak. Replays do not
      // build badges, streaks, weekly XP or additional route unlocks, even after reload.
      load(id,{});
      for(let delivery=1;delivery<=3;delivery++){
        const before=rewards();
        startCity(0);
        if(delivery===2){solve();load(id,profileSave);hit('resume')}
        finishCity();weeklyTrips++;
        const c=state.career;
        check(c.coins===50&&c.xp===50&&c.weekly===50,'Dallas weekly reward paid incorrectly');
        check(c.streak===1&&c.trips===1&&c.visits[0]===1,'Replay changed first-visit credit');
        if(delivery>1)check(before===rewards(),'Replay changed reward state');
        hit('back');load(id,profileSave);
        hit('atlas');hit('see3');
        check(find('route-3')?.disabled,'Replays unlocked a destination');
        load(id,profileSave);
      }
      // Preserve the original weekly bonus and streak checks using fresh cities.
      startCity(1);finishCity();hit('back');
      check(state.career.weekly===100&&state.career.streak===2&&state.career.coins===135,'Weekly reward or second city bonus missing');
      startCity(6);finishCity();hit('back');
      check(state.career.weekly===150&&state.career.streak===3&&state.career.coins===195,'Weekly bonus repeated or third streak missing');
      const earned=rewards();
      startCity(1);finishCity();
      check(rewards()===earned,'Revisiting a different paid city changed rewards');
      clock+=7*86400000;
      load(id,profileSave);
      check(state.career.weekly===0,'New week did not reset weekly XP');
      startCity(0);finishCity();
      check(state.career.weekly===50&&state.career.xp===200&&state.career.visits[0]===2&&
        state.career.trips===4&&state.career.coins>195,'Dallas did not become payable again');
      const renewed=rewards();
      load(id,profileSave);startCity(0);finishCity();
      check(renewed===rewards(),'New week allowed duplicate payout');

      // Shared guest storage must also persist a started trip and its settled reward.
      const guestKey='nf.carrera.1.'+id;
      localStorage.removeItem(guestKey);
      load(id,null,false);hit('route-0');solve();load(id,null,false);
      check(state.career.trip?.done===1,'Guest resume failed');
      const valid=structuredClone(state.career);
      hit('resume');finishCity();
      check(state.career.coins===50&&state.career.trips===1,'Guest payout missing');
      const guestPaid=rewards();
      load(id,null,false);startCity(0);finishCity();
      load(id,null,false);
      check(guestPaid===rewards()&&!find('resume'),'Guest replay paid again or re-opened the trip');
      load(id,{...valid,trip:{route:100,count:1,done:1,errors:0,queue:[]}});
      check(!state.career.trip&&!!find('route-0'),'Unknown route must not prevent dashboard access');
    }
    return {checks,completed,legacy,weeklyTrips,misses,typed,recordings:played.size};
  },{recordings,decks,real:!!privateDir&&!decks.g3.guest});
  assert.deepEqual(errors,[]);
  console.log(outcome);
}finally{await browser.close()}
