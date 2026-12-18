// Run with PGLITE_DIR and, if needed, CHROMIUM_PATH as in cloud-run.mjs / career.test.mjs.
// NF_CAREER_FIXTURE and NF_PRACTICE_DIR point to private files outside this repository.
// Two isolated mobile browser contexts, real PostgreSQL migrations, synthetic auth
// sessions. No Supabase project, real mailbox, physical device or public site.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import assert from 'node:assert/strict';
import {createTestDatabase} from './cloud-run.mjs';
import {lessonCards,setExamples} from '../portal/career/curriculum.js?v=20261217career2';
const missing=['NF_CAREER_FIXTURE','NF_PRACTICE_DIR'].filter(name=>!process.env[name]);
if(missing.length){
  console.log('SKIP tests/cloud-game.test.mjs (requires private '+missing.join(' and ')+')');
  process.exit(0);
}
const {chromium}=createRequire(import.meta.url)('playwright');
const groups=['g2','g3','g4','av','individual'];
const practices=new Map();
for(const group of groups){
  const {examples,g3Cards=[]}=JSON.parse(readFileSync(join(process.env.NF_PRACTICE_DIR,group+'.json'),'utf8'));
  setExamples(group,examples);
  practices.set(group,{examples,g3Cards});
}
const db=await createTestDatabase();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const errors=[], calls=[];
let dropShopResponse=false;

async function phone(width,group='g3'){
  const {id:session,user_id}=(await db.query('insert into auth.sessions(user_id) select id from auth.users where email=$1 returning id,user_id',[group+'@example.invalid'])).rows[0];
  const open=async (query,args=[])=>db.transaction(async tx=>{
    await tx.query("select set_config('request.jwt.claims',json_build_object('session_id',$1::uuid,'sub',$2::uuid,'role','authenticated')::text,true)",[session,user_id]);
    await tx.exec('set local role authenticated');
    return (await tx.query(query,args)).rows[0].result;
  });
  const page=await browser.newPage({viewport:{width,height:830},isMobile:true,hasTouch:true});
  page.on('pageerror',e=>errors.push(e.message));
  await page.exposeFunction('rpc',async (name,args)=>{
    if(name==='nf_open')return open('select public.nf_open($1,$2,$3) as result',[args.p_alias,args.p_group,args.p_remember]);
    assert.equal(name,'career_step');
    const {p_revision:revision,p_action:action}=args;
    calls.push(action.type);
    const response=await open('select public.career_step($1,$2::jsonb) as result',[revision,JSON.stringify(action)]);
    if(dropShopResponse&&action.type==='shop'){
      dropShopResponse=false;
      throw Error('Simulated connection loss after purchase');
    }
    return response;
  });
  await page.route('**/*',route=>{
    const {origin,pathname}=new URL(route.request().url());
    if(origin!=='https://northfront.invalid')return route.abort();
    if(pathname==='/')return route.fulfill({contentType:'text/html',body:'<!doctype html><main id="lab"></main>'});
    if(pathname==='/account.js')return route.fulfill({contentType:'text/javascript',body:readFileSync('portal/cloud/account.js','utf8')});
    if(!/^\/[a-z]+\.js$/.test(pathname))return route.abort();
    return route.fulfill({contentType:'text/javascript',body:readFileSync('portal/career'+pathname,'utf8')});
  });
  await page.goto('https://northfront.invalid/');
  await page.evaluate(async ({userID,group,practice})=>{
    const {lessonCards,setExamples}=await import('/curriculum.js?v=20261217career2');
    const {examples,g3Cards}=practice;
    setExamples(group,examples);
    const {openAccount}=await import('/account.js');
    const profile=await openAccount({rpc:window.rpc},{id:userID,user_metadata:{display_name:'Ruta17'}},
      true,group,()=>({}),()=>{throw Error('Unexpected session expiry')});
    const {startCareer}=await import('/game.js');
    const state=window.student=profile.data;
    const empty=()=>'';
    startCareer({lab:document.querySelector('#lab'),group:{id:group,practice},profile,state,
      record:()=>{throw Error('Unexpected notebook write')},speaker:empty,stopVoice:empty,
      icon:empty,esc:String,toast:empty,progress:empty,shuffle:x=>[...x],exitLab:empty,
      missions:{[group]:[]},roads:{[group]:[]},g3Cards,g3Reference:empty,cityScene:empty,
      ...await import('/workshop.js'),...await import('/cities.js')});
    window.hit=id=>{
      const button=document.querySelector('[data-cr="'+id+'"]');
      if(!button||button.disabled)throw Error(id+' unavailable');
      button.click();
    };
    const cards=lessonCards(group);
    window.solve=()=>{
      if(document.querySelector('[data-cr="say0"]'))return hit('say0');
      const id=student.career.trip.queue[0].id;
      let line;
      if(group==='g3'){
        line=g3Cards[+id.slice(3)][1].replaceAll('|',' ');
        hit('intent0');
      }else{
        line=cards[id].line;
      }
      const input=document.querySelector('#cr-word');
      if(input){
        const words=line.split(' ');
        input.value=words.at(words.length<=3?-1:-2).toUpperCase();
        input.dispatchEvent(new Event('input'));
      }else{
        // These fixtures keep the original order with a possible extra tile at the end.
        for(const tile of document.querySelectorAll('.cr-pool [data-cr^="add"]')){
          if(!line)break;
          if(!line.startsWith(tile.textContent))throw Error('Unexpected tiles in '+group);
          line=line.slice(tile.textContent.length).trimStart();
          hit(tile.dataset.cr);
        }
      }
      hit('check');
    };
  },{userID:user_id,group,practice:practices.get(group)});
  const run=async (...ids)=>{
    for(const id of ids){
      await page.evaluate(id=>{
        if(id==='solve')return window.solve();
        if(id==='double'){
          const b=document.querySelector('[data-cr="route-0"]');
          b.click();b.click();return;
        }
        window.hit(id);
      },id);
      await page.waitForFunction(()=>!document.querySelector('[aria-busy=true]'),null,{timeout:5000});
    }
  };
  return {run,read:()=>page.evaluate(()=>student.career),text:()=>page.locator('body').innerText()};
}

try{
  const expected=[];
  for(const group of groups){
    for(const [id,card] of Object.entries(lessonCards(group))){
      expected.push(['guide:'+group,id,card.line]);
    }
  }
  const {rows}=await db.query("select deck,card,answer from private.nf_cards where deck like 'guide:%'");
  assert.ok(isDeepStrictEqual(rows.map(r=>[r.deck,r.card,r.answer]).sort(),expected.sort()),'Client and server answer keys differ');
  for(const group of ['g2','g3','g4','av']){
    await db.query('insert into private.nf_enrollments(email,group_code) values ($1,$2)',[group+'@example.invalid',group]);
    await db.query('insert into auth.users(email,email_confirmed_at) values ($1,now())',[group+'@example.invalid']);
  }
  const a=await phone(390),b=await phone(412);
  await a.run('double','solve');
  assert.equal(calls.filter(v=>v==='start').length,1);
  assert.equal((await a.read()).trip.done,1);
  await b.run('route-0'); // Stale revision cannot overwrite A's first stop.
  assert.match(await b.text(),/Confirma tu avance/);
  await b.run('refresh','resume');
  assert.equal((await b.read()).trip.done,1);
  for(let i=1;i<5;i++)await b.run('solve','next');
  await a.run('back','refresh');
  const paid=await a.read();
  assert.deepEqual([paid.trip,paid.trips,paid.coins,paid.xp],[null,1,50,50]);
  await a.run('atlas','see0','route-0');
  for(let i=0;i<5;i++)await a.run('solve','next');
  assert.match(await a.text(),/Destino ya cobrado/);
  assert.equal((await a.read()).coins,50);
  await a.run('back','partsLab','pt-quick','pt-answer0','pt-next','pt-answer0','pt-next','back');
  assert.equal((await a.read()).coins,55);
  dropShopResponse=true;
  await a.run('garage','tab1','opt1','equip');
  assert.match(await a.text(),/Confirma tu avance/);
  await a.run('refresh');
  await b.run('back','refresh');
  for(const student of [await a.read(),await b.read()]){
    assert.deepEqual([student.xp,student.coins,student.parts.Rines,student.unlocked.Rines],[55,25,1,[1]]);
  }
  assert.equal(calls.filter(v=>v==='shop').length,1);
  for(const group of ['g2','g4','av']){
    const current=await phone(375,group);
    await current.run('route-0');
    for(let i=0;i<5;i++)await current.run('solve','next');
    const result=await current.read();
    assert.deepEqual([result.trip,result.trips,result.xp,result.coins],[null,1,50,50],group);
    assert.deepEqual(result.ability.map(a=>a.hits),[1,1,3],group);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS Dallas in four groups, stale device, resume, weekly replay, part mastery, purchase recovery across mobile browser contexts');
}finally{
  await browser.close();
  await db.close();
}
