// Run with PGLITE_DIR and, if needed, CHROMIUM_PATH as in cloud-run.mjs / career.test.mjs.
// Two isolated mobile browser contexts, real PostgreSQL migrations, synthetic auth
// sessions. No Supabase project, real mailbox, physical device or public site.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {createTestDatabase} from './cloud-run.mjs';
const {chromium}=createRequire(import.meta.url)('playwright');
const classroom=readFileSync('portal/aula.js','utf8');
const section=(start,end)=>{
  const i=classroom.indexOf(start),j=classroom.indexOf(end,i);
  assert(i>=0&&j>i,start);
  return classroom.slice(i,j);
};
const curriculum=[section('const missions=','const training='),section('const roads=','function routeKey('),
  section('function g3Sign(','function g3Trip(')].join('\n');
const db=await createTestDatabase();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const errors=[], calls=[];
let dropShopResponse=false;

async function phone(width){
  const {id:session,user_id}=(await db.query('insert into auth.sessions(user_id) select id from auth.users returning id,user_id')).rows[0];
  const open=async (query,args=[])=>db.transaction(async tx=>{
    await tx.query("select set_config('request.jwt.claims',json_build_object('session_id',$1::uuid,'sub',id,'role','authenticated')::text,true) from auth.users",[session]);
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
  await page.addScriptTag({content:curriculum});
  await page.evaluate(async userID=>{
    const {openAccount}=await import('/account.js');
    const profile=await openAccount({rpc:window.rpc},{id:userID,user_metadata:{display_name:'Ruta17'}},
      true,'g3',()=>({}),()=>{throw Error('Unexpected session expiry')});
    const {startCareer}=await import('/game.js');
    const state=window.student=profile.data;
    const empty=()=>'';
    startCareer({lab:document.querySelector('#lab'),group:{id:'g3'},profile,state,
      record:()=>{throw Error('Unexpected notebook write')},speaker:empty,stopVoice:empty,
      icon:empty,esc:String,toast:empty,progress:empty,shuffle:x=>[...x],exitLab:empty,
      missions,newG4,roads,g3Cards,g3Reference,cityScene:empty,
      ...await import('/workshop.js'),...await import('/cities.js')});
    window.hit=id=>{
      const button=document.querySelector('[data-cr="'+id+'"]');
      if(!button||button.disabled)throw Error(id+' unavailable: '+document.body.innerText.slice(0,280));
      button.click();
    };
    window.solve=()=>{
      if(document.querySelector('[data-cr="say0"]'))return hit('say0');
      const card=g3Cards[+student.career.trip.queue[0].id.slice(3)];
      hit('intent0');
      const input=document.querySelector('#cr-word');
      if(input){
        const words=card[1].replaceAll('|',' ').split(' ');
        input.value=words.at(words.length<=3?-1:-2).toUpperCase();
        input.dispatchEvent(new Event('input'));
      }else card[1].split('|').forEach((_,i)=>hit('add'+i));
      hit('check');
    };
  },user_id);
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
  await db.exec("insert into auth.users(email,email_confirmed_at) values ('ruta17@example.com',now()); insert into private.nf_enrollments(email,group_code) values('ruta17@example.com','g3')");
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
  assert.deepEqual(errors,[]);
  console.log('PASS Dallas, stale device, resume, weekly replay, part mastery, purchase recovery across two mobile browser contexts');
}finally{
  await browser.close();
  await db.close();
}
