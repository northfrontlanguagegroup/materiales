// From the repository root with Node.js and Playwright installed:
// node tests/career.test.mjs  (optionally set CHROMIUM_PATH)
// The browser intercepts every request; this never signs into an account or changes a student's data.
import {readFileSync, readdirSync, statSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const read=path=>readFileSync('portal/'+path,'utf8');
const classroom=read('aula.js');
function extract(from,to){
  const first=classroom.indexOf(from), last=classroom.indexOf(to,first);
  assert(first>=0 && last>first,'Missing classroom fixture '+from);
  return classroom.slice(first,last);
}
const lessonData=[
  extract('const voiceIDs=', 'let channel='),
  extract('const missions=', 'const training='),
  extract('const roads=', 'function routeKey('),
  extract('function g3Sign(', 'function g3Trip(')
].join('\n');
const recordings=readdirSync('portal/audio').filter(f=>f.endsWith('.mp3')&&statSync('portal/audio/'+f).size>100);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror', e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const path=new URL(route.request().url()).pathname;
    if(path==='/')return route.fulfill({contentType:'text/html',body:'<!DOCTYPE html><div id="lab"></div>'});
    if(['/game.js','/cities.js'].includes(path))return route.fulfill({contentType:'text/javascript',body:read('career'+path)});
    return route.abort();
  });
  await page.goto('https://career.invalid/');
  await page.addScriptTag({content:lessonData});
  const outcome=await page.evaluate(async recordings=>{
    // Freeze the page on a Wednesday, then advance one week for the rollover check.
    const Calendar=Date, initialDate=Calendar.UTC(2027,0,6,18);
    let clock=initialDate;
    window.Date=class extends Calendar{
      constructor(...args){super(...(args.length?args:[clock]))}
      static now(){return clock}
    };
    const {startCareer}=await import('/game.js');
    const {careerCities}=await import('/cities.js');
    const lab=document.getElementById('lab');
    let state,group,profileSave,checks=0,completed=0,legacy=0,weeklyTrips=0,misses=0,typed=0;
    const check=(ok,message)=>{
      if(!ok)throw Error(group?.id+' '+message+'\n'+lab.innerText.slice(0,400));
      checks++;
    };
    const find=id=>lab.querySelector('[data-cr="'+id+'"]');
    const hit=id=>{check(find(id)&&!find(id).disabled,'Missing '+id);find(id).click()};
    const empty=()=>'';
    const played=new Set();
    const audio=text=>{
      const clip=voiceIDs[text];
      check(clip&&recordings.includes(clip+'.mp3'),'Missing recording '+text);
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
      group={id};state={career:structuredClone(save)};
      startCareer({group,state,lab,profile,record:()=>profileSave=structuredClone(state.career),
        speaker:audio,stopVoice:empty,icon:empty,esc:s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;'),
        toast:msg=>check(false,msg),progress:empty,shuffle,exitLab:empty,
        missions,newG4,roads,g3Cards,g3Reference,careerCities,cityScene:empty,truckSVG:empty,modelName:empty});
    }
    function solve(wrong=false){
      const t=state.career.trip;
      const item=t.queue[0],before=t.done,errors=t.errors;
      if(find('say0')){
        const lesson=careerCities[t.route][item.id.startsWith('radio')?'radio':'dock'];
        const answer=(group.id==='av'?lesson.advanced:lesson).options[0];
        const option=options('say').find(b=>(b.querySelector('b').textContent===answer)!==wrong);
        check(!!option,'Correct choice missing');
        hit(option.dataset.cr);
      }else{
        const q=lab.querySelector('h1').innerText;
        hit('listen');hit('slow');
        if(find('intent0')){
          const intent=g3Cards[+item.id.slice(3)][3];
          hit(options('intent').find(b=>b.textContent===intent).dataset.cr);
        }
        const input=lab.querySelector('#cr-word');
        if(input){
          const sentence=lines.get(q);
          check(!!sentence,'Answer missing for '+q);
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
            check(matches.length>0,'Missing part for '+sentence);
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
      lines.clear();
      const add=(q,line)=>{lines.set(q,line);audio(q);audio(line)};
      if(id==='g3')g3Cards.forEach(([q,s])=>add(q,s.replaceAll('|',' ')));
      else{
        for(const [q,s] of [...roads[id].stops,...roads.g3.stops.slice(4),roads.g4.stops[1],roads.g4.stops[3]])add(q,s);
        if(id==='av')for(const [q,s] of [...roads.g3.stops.slice(0,4),...[1,2,4,5].map(i=>roads.individual.stops[i])])add(q,s);
        if(id==='g4')for(const [q,,s] of [...missions.g4[3],...newG4[3]])add(q,s.replaceAll('|',' '));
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
        if(id==='av')check(t.queue.filter(item=>/^r[0-5]$/.test(item.id)).length<=1,'Too many healthcare questions');
        check(lab.querySelector('h1').textContent===(id==='av'?route.radio.advanced:route.radio).message,'Wrong dispatch level');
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
  },recordings);
  assert.deepEqual(errors,[]);
  console.log(outcome);
}finally{await browser.close()}
