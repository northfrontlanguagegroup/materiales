// Use the same SDK and database dependencies as cloud-auth.test.mjs and cloud-run.mjs.
// Set CHROMIUM_PATH if needed, then run from the repository root.
// NF_CAREER_FIXTURE and NF_PRACTICE_DIR point to private files outside this repository.
// PGLITE_DIR=/tmp/northfront-db SUPABASE_JS_DIR=/tmp/northfront-auth node tests/cloud-portal.test.mjs
// Real portal, game and migrated PostgreSQL. Only the classroom, identity provider and
// HTTP transport are simulated. This never contacts a live project or sends email.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {createTestDatabase} from './cloud-run.mjs';
const missing=['NF_CAREER_FIXTURE','NF_PRACTICE_DIR'].filter(name=>!process.env[name]);
if(missing.length){
  console.log('SKIP tests/cloud-portal.test.mjs (requires private '+missing.join(' and ')+')');
  process.exit(0);
}
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const sdkFile=join(dirname(require.resolve('@supabase/supabase-js',{paths:[process.env.SUPABASE_JS_DIR||process.cwd()]})),'umd/supabase.js');
const sdk=readFileSync(sdkFile),project='https://demo.supabase.co';
const origin='https://classroom.invalid';
const errors=[],rejections=[];
const head=readFileSync('aula.html','utf8').split('{%- capture links -%}')[1]
  .split('{%- endcapture -%}')[0].replaceAll('{{ site.github.build_revision }}','test');
assert.ok(head.includes('./portal/estudio.js'),'The classroom must load the current client');
const group={id:'g3',nombre:'Grupo de prueba',nivel:'Inicial',
  grabaciones:[2,1].map(n=>({n,t:'Session '+n,f:n+' enero 2026',u:'https://drive.google.com/file/d/mock'+n+'/view'}))};
const practice=JSON.parse(readFileSync(join(process.env.NF_PRACTICE_DIR,'g3.json'),'utf8'));
const fixture=`<!doctype html><html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{background-image:url("data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")}</style>
${head}<body><script>
window.activo=-1;
window.cablearExamen=function(){return "https://wa.me/00000000000?text="};
window.GRUPOS=[${JSON.stringify({...group,clave:'demo classroom'})}];
window.LIBROS={};window.EXAMENES={};
</script></body></html>`;
const assets=new Map();
for(const dir of ['portal','portal/cloud','portal/advanced','portal/career','portal/study']){
  for(const file of readdirSync(dir)){
    if(dir==='portal'&&file.endsWith('.js')&&!['estudio.js','exam-status.js'].includes(file))continue;
    const contentType=({css:'text/css',js:'text/javascript',woff:'font/woff'})[file.split('.').at(-1)];
    if(contentType)assets.set('/'+dir+'/'+file,{contentType,body:readFileSync(dir+'/'+file)});
  }
}
assets.set('/portal/cloud/config.js',{contentType:'text/javascript',body:
  "export const config={url:'https://demo.supabase.co',publishableKey:'sb_publishable_synthetic',live:true};"});
const rpcArguments={
  nf_classroom:[], nf_activity:['p_action','p_input'],
  nf_open:['p_alias','p_group','p_remember'], nf_save:['p_revision','p_data'],
  nf_close:[], career_step:['p_revision','p_action']
};
const db=await createTestDatabase();
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const one=async (sql,params=[])=> (await db.query(sql,params)).rows[0];
async function device(){
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    reducedMotion:'reduce',serviceWorkers:'block'});
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.message));
  let claims,user;
  await page.route('**/*',async route=>{
    const request=route.request(),url=new URL(request.url());
    const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'*',
      'access-control-allow-methods':'POST, GET, OPTIONS'};
    const reply=(json,status=200)=>route.fulfill({headers,json,status});
    if(url.origin===origin){
      if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:fixture});
      const asset=assets.get(url.pathname);
      return asset?route.fulfill(asset):route.abort();
    }
    if(url.href==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js')
      return route.fulfill({headers,contentType:'text/javascript',body:sdk});
    if(url.origin!==project)return route.abort();
    if(request.method()==='OPTIONS')return route.fulfill({headers,status:204});
    const params=request.postData()?request.postDataJSON():{};
    if(url.pathname==='/auth/v1/token'){
      const {email,password}=params;
      assert.equal(password,'synthetic-only');
      user=await one('select id,email,email_confirmed_at,raw_user_meta_data as user_metadata from auth.users where email=$1',[email]);
      assert.ok(user,'Use a synthetic student');
      const {id}=await one('insert into auth.sessions(user_id) values ($1) returning id',[user.id]);
      claims={role:'authenticated',sub:user.id,session_id:id,email};
      return reply({user,token_type:'bearer',expires_in:3600,access_token:'test-'+id,refresh_token:'mock-refresh'});
    }
    if(!claims||request.headers().authorization!=='Bearer test-'+claims.session_id)
      return reply({message:'Fixture session required'},401);
    if(url.pathname==='/auth/v1/user')return reply(user);
    if(url.pathname==='/auth/v1/logout'){
      await db.query('delete from auth.sessions where id=$1',[claims.session_id]);
      claims=user=null;
      return route.fulfill({headers,status:204});
    }
    const name=url.pathname.replace('/rest/v1/rpc/','');
    assert.ok(Object.hasOwn(rpcArguments,name),'Unexpected RPC');
    const keys=rpcArguments[name];
    assert.deepEqual(Object.keys(params).sort(),[...keys].sort());
    const args=keys.map((key,i)=>key+'=> $'+(i+1)).join(',');
    const values=keys.map(k=>['p_data','p_input'].includes(k)||(name==='career_step'&&k==='p_action')?JSON.stringify(params[k]):params[k]);
    try{
      const result=await db.transaction(async tx=>{
        if(name==='nf_classroom')await tx.exec('set transaction read only');
        await tx.exec('set local role authenticated');
        await tx.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify(claims)]);
        return (await tx.query('select public.'+name+'('+args+') as result',values)).rows[0].result;
      });
      if(name==='nf_close')return route.fulfill({headers,status:204});
      return reply(result);
    }catch(e){
      rejections.push({name,reason:e.message});
      return reply({message:e.message,code:e.code,details:null,hint:null},400);
    }
  });
  await page.goto(origin);
  return page;
}
const star='#list [data-act=star][data-value="2"]';
const row='#list [data-act=session][data-value="2"]';
const hit=(page,selector)=>page.locator(selector).first().click();
const career=(page,id)=>hit(page,'[data-cr="'+id+'"]');
const visible=(page,selector)=>page.locator(selector).first().waitFor({state:'visible'});
const saved=page=>page.waitForFunction(()=>document.querySelector('#savedStatus')?.textContent.includes('Guardado'));
async function login(page,alias,remember=false){
  await hit(page,'#cloudEntry');
  await page.fill('#cloudEmail',alias.toLowerCase()+'@example.com');
  await page.fill('#cloudPassword','synthetic-only');
  assert.equal(await page.isChecked('#cloudRemember'),false);
  if(remember)await page.check('#cloudRemember');
  await hit(page,'#cloudForm button[type=submit]');
  await visible(page,row);
  assert.ok((await page.innerText('header [data-act=profile]')).includes(alias));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Mobile overflow');
}
async function verifyNote(page,expected,replacement){
  await hit(page,row);
  await hit(page,'[data-act=notes]');
  assert.equal(await page.inputValue('#notes'),expected);
  if(replacement){
    await page.fill('#notes',replacement);
    await hit(page,'[data-act=saveNotes]');
  }else await hit(page,'#modal [data-act=close]');
  await saved(page);
  await hit(page,'header [data-act=home]');
}
// Supply the fixture answer through the same shuffled controls used by a student.
async function classStop(page,student){
  await visible(page,'[data-cr=check]');
  const card=await one(`select answer,intent from private.nf_cards
    where deck='g3' and card=(select data#>>'{trip,queue,0,id}' from private.nf_career where student=$1)`,[student]);
  await page.getByText(card.intent,{exact:true}).filter({visible:true}).first().click();
  await page.evaluate(sentence=>{
    while(sentence){
      const pieces=[...document.querySelectorAll('[data-cr^="add"]:enabled')];
      const part=pieces.filter(b=>sentence===b.textContent||sentence.startsWith(b.textContent+' '))
        .sort((a,b)=>b.textContent.length-a.textContent.length)[0];
      if(!part)throw Error('No matching word in the current classroom exercise');
      part.click();
      sentence=sentence.slice(part.textContent.length).trim();
    }
  },card.answer);
  await career(page,'check');
  await career(page,'next');
}
try{
  const materials={group,practice,books:{},exams:{}};
  await db.query("insert into private.nf_classrooms(group_code,materials) values('g3',$1)",[JSON.stringify(materials)]);
  const guideAnswer=async card=>(await one("select answer from private.nf_cards where deck='guide:g3' and card=$1",[card])).answer;
  for(const display_name of ['Ruta17','Ruta28']){
    const email=display_name.toLowerCase()+'@example.com';
    await db.query("insert into private.nf_enrollments(email,group_code) values ($1,'g3')",[email]);
    await db.query('insert into auth.users(email,email_confirmed_at,raw_user_meta_data) values ($1,now(),$2)',
      [email,JSON.stringify({display_name})]);
  }
  const {id}=await one("select id from auth.users where email='ruta17@example.com'");
  const a=await device(),b=await device();
  assert.notEqual(a.context(),b.context());
  await login(a,'Ruta17',true);
  await hit(a,star);
  await verifyNote(a,'','A → B');
  await hit(a,'[data-act=career]');
  await career(a,'route-0');
  await a.getByText(await guideAnswer('radio0'),{exact:true}).click();
  await visible(a,'[data-cr=next]');
  await career(a,'back');
  await career(a,'back');
  await a.reload();
  await visible(a,row);
  assert.equal(await a.getAttribute(star,'aria-pressed'),'true');
  const duration=await one(`select expires_at-created_at=interval '720 hours' as valid
    from private.nf_sessions t join auth.sessions s on t.sid=s.id where t.student=$1`,[id]);
  assert.equal(duration.valid,true,'Opt-in session must expire after thirty days');
  await login(b,'Ruta17');
  assert.equal(await b.getAttribute(star,'aria-pressed'),'true');
  await verifyNote(b,'A → B','B → A');
  await hit(b,'[data-act=career]');
  await visible(b,'[data-cr=resume]');
  assert.match(await b.innerText('#lab'),/1 de 5 paradas/);
  await career(b,'resume');
  for(let n=0;n<3;n++)await classStop(b,id);
  await b.getByText(await guideAnswer('dock0'),{exact:true}).click();
  await career(b,'next');
  await b.getByText(/\+50 XP .*\+50 monedas/).first().waitFor();
  assert.deepEqual(rejections,[]);

  // A cannot silently replace the newer lesson data written by B.
  await hit(a,star);
  await visible(a,'#saveError');
  assert.equal(rejections.length,1);
  assert.equal(rejections[0].name,'nf_save');
  assert.equal(rejections[0].reason,'NF_CONFLICT');
  await hit(a,'header [data-act=exit]');
  await hit(a,'[data-act=discard]');
  await login(a,'Ruta17');
  assert.equal(await a.getAttribute(star,'aria-pressed'),'true');
  await verifyNote(a,'B → A');
  await hit(a,'[data-act=career]');
  await visible(a,'.rc-xp');
  assert.match(await a.innerText('.rc-driver'),/50 XP/);
  assert.match(await a.innerText('.cr-balance'),/50 monedas/);
  assert.equal(await a.locator('[data-cr=resume]').count(),0);

  await hit(b,'header [data-act=exit]');
  await login(b,'Ruta28');
  assert.equal(await b.getAttribute(star,'aria-pressed'),'false');
  await verifyNote(b,'');
  await hit(b,'[data-act=career]');
  await visible(b,'[data-cr=route-0]');
  assert.match(await b.innerText('.rc-driver'),/\b0 XP/);
  assert.match(await b.innerText('.cr-balance'),/\b0 monedas/);
  await b.reload();
  await visible(b,'#cloudEntry');
  assert.equal(await b.locator(row).count(),0,'A non-remembered login must end on reload');
  assert.equal(rejections.length,1);

  // The app session can expire while the provider still has a usable login.
  // Show the login form, allow re-entry without refreshing, keep saved data.
  await career(a,'back');
  await db.query('update private.nf_sessions set expires_at=now() where student=$1',[id]);
  await hit(a,star);
  await login(a,'Ruta17');
  assert.equal(await a.getAttribute(star,'aria-pressed'),'true');
  assert.equal(rejections.length,2);
  assert.deepEqual(rejections[1],{name:'nf_save',reason:'NF_SESSION'});
  assert.deepEqual(errors,[]);
  console.log('PASS two mobile contexts, bidirectional notes, stale write, Dallas, rewards, student isolation and re-entry after expiry (local SQL, simulated auth).');
}catch(error){
  console.error({errors,rejections});
  throw error;
}finally{
  await browser.close();
  await db.close();
}
