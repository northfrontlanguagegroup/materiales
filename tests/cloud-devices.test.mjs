// Run as for tests/cloud-portal.test.mjs. No external requests, mail, API keys
// or live accounts. Chromium runs the app and SDK. Postgres runs the migrations.
// Only the school catalogue, HTTP transport, mailbox and identity service are fake.
// With private NF_PRACTICE_DIR and NF_CAREER_FIXTURE, also grade the first stop.
import assert from 'node:assert/strict';
import {createHash, randomUUID} from 'node:crypto';
import {readFileSync, readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {createTestDatabase} from './cloud-run.mjs';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const sdk=require.resolve('@supabase/supabase-js',{paths:[process.env.SUPABASE_JS_DIR||process.cwd()]});
const sdkBody=readFileSync(join(dirname(sdk),'umd/supabase.js'));
const origin='https://school.invalid', base=origin+'/aula/', project='https://demo.supabase.co';
const head=readFileSync('aula.html','utf8').split('{%- capture links -%}')[1]
  .split('{%- endcapture -%}')[0].replaceAll('{{ site.github.build_revision }}','devices');
const fixture=`<!doctype html><html lang="es" data-nf-pilot><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body{background:url(data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA)}</style>
  ${head}<body><script>
  window.activo=-1;
  window.cablearExamen=()=> 'https://wa.me/00000000000?text=';
  window.GRUPOS=[];
  window.LIBROS={};window.EXAMENES={};
</script></body></html>`;
// Optionally exercise the actual deployment bundle, including its local SDK.
// Keep the test project URL and all identity/network fixtures in both modes.
const bundle=process.env.NF_PILOT_DIST||'';
const html=bundle?readFileSync(join(bundle,'index.html'),'utf8'):fixture;
assert.ok(html.includes('./portal/estudio.js'),'The classroom must load the current client');
if(bundle){
  assert.ok(html.includes('data-nf-pilot')&&!/drive[.]google|clave:|wa[.]me/.test(html));
  assert.ok(!readFileSync(join(bundle,'portal/estudio.js'),'utf8').includes('script.google.com/macros/s/'));
  assert.ok(readFileSync(join(bundle,'portal/cloud/supabase.js')).equals(sdkBody));
}
const files=new Map([[base,{contentType:'text/html',body:html}]]);
for(const dir of ['portal','portal/cloud','portal/career','portal/advanced','portal/study']){
  for(const file of readdirSync(join(bundle,dir))){
    if(dir==='portal'&&file.endsWith('.js')&&!['estudio.js','exam-status.js'].includes(file))continue;
    const contentType=({js:'text/javascript',css:'text/css',woff:'font/woff'})[file.split('.').at(-1)];
    if(contentType)files.set(base+dir+'/'+file,{contentType,body:readFileSync(join(bundle,dir,file))});
  }
}
files.set(base+'portal/cloud/config.js',{contentType:'text/javascript',
  body:`export const config={url:'${project}',publishableKey:'sb_publishable_synthetic'};`});
const db=await createTestDatabase();
const practice=process.env.NF_PRACTICE_DIR?
  JSON.parse(readFileSync(join(process.env.NF_PRACTICE_DIR,'g3.json'),'utf8')):undefined;
const grade=!!(practice&&process.env.NF_CAREER_FIXTURE);
const one=async(sql,params=[])=>(await db.query(sql,params)).rows[0];
const fetchStudent=email=>one('select id,email,email_confirmed_at,raw_user_meta_data as user_metadata from auth.users where email=$1',[email]);
const passwords=new Map(), links=new Map(), sessions=new Map(), errors=[];
const calls=[];
const rpc={
  nf_admin:['p_action','p_input'],
  nf_classroom:[],nf_profile:['p_action','p_revision','p_alias','p_badge'],
  nf_open:['p_alias','p_group','p_remember'], nf_close:[],
  career_step:['p_revision','p_action'], nf_save:['p_revision','p_data']
};
async function handle(route){
  const request=route.request(),url=new URL(request.url());
  const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'*',
    'access-control-allow-methods':'GET, POST, PUT, OPTIONS'};
  const reply=(json,status=200)=>route.fulfill({headers,json,status});
  const empty=()=>route.fulfill({headers,status:204});
  if(url.origin===origin){
    const file=files.get(origin+url.pathname);
    return file?route.fulfill(file):route.abort();
  }
  if(!bundle&&url.href==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js')
    return route.fulfill({headers,contentType:'text/javascript',body:sdkBody});
  if(url.origin!==project)return route.abort();
  if(request.method()==='OPTIONS')return empty();
  const body=request.postData()?request.postDataJSON():{};
  if(['/auth/v1/signup','/auth/v1/recover'].includes(url.pathname)){
    const signup=url.pathname.endsWith('signup');
    const redirect=url.searchParams.get('redirect_to');
    assert.equal(redirect,base+'?nf_auth='+(signup?'confirm':'recovery'));
    assert.equal(body.code_challenge_method,'s256');
    if(signup){
      await db.query('insert into auth.users(email,raw_user_meta_data) values ($1,$2)',[body.email,JSON.stringify(body.data)]);
      passwords.set(body.email,body.password);
    }
    const code=randomUUID();
    links.set(body.email,{code,href:redirect+'&code='+code,signup,challenge:body.code_challenge});
    return reply(signup?await fetchStudent(body.email):{});
  }
  if(url.pathname==='/auth/v1/token'){
    let email=body.email;
    if(url.searchParams.get('grant_type')==='pkce'){
      const [to,link]=[...links].find(([,v])=>v.code===body.auth_code)||[];
      if(!link||!body.code_verifier||createHash('sha256').update(body.code_verifier).digest('base64url')!==link.challenge)
        return reply({message:'Invalid verification link'},400);
      email=to;
      links.delete(email);
      if(link.signup)await db.query('update auth.users set email_confirmed_at=now() where email=$1',[email]);
    }else if(!passwords.has(email)||passwords.get(email)!==body.password){
      return reply({message:'Invalid login credentials'},400);
    }
    const user=await fetchStudent(email);
    if(!user?.email_confirmed_at)return reply({message:'Email not confirmed'},400);
    const {id}=await one('insert into auth.sessions(user_id) values ($1) returning id',[user.id]);
    const token='fixture-'+id;
    sessions.set('Bearer '+token,{role:'authenticated',sub:user.id,session_id:id,email});
    return reply({user,access_token:token,refresh_token:'fixture-refresh',token_type:'bearer',expires_in:3600});
  }
  const bearer=request.headers().authorization,claims=sessions.get(bearer);
  if(!claims)return reply({message:'No active session'},401);
  if(url.pathname==='/auth/v1/user'){
    if(request.method()==='PUT')passwords.set(claims.email,body.password);
    return reply(await fetchStudent(claims.email));
  }
  if(url.pathname==='/auth/v1/logout'){
    sessions.delete(bearer);
    await db.query('delete from auth.sessions where id=$1',[claims.session_id]);
    return empty();
  }
  const name=url.pathname.replace('/rest/v1/rpc/','');
  assert.ok(Object.hasOwn(rpc,name),'Unexpected request '+url.pathname);
  calls.push(name);
  const keys=rpc[name];
  assert.deepEqual(Object.keys(body).sort(),[...keys].sort());
  const args=keys.map((k,i)=>k+'=> $'+(i+1)).join(',');
  const values=keys.map(k=>(k==='p_input'||k==='p_data'||(name==='career_step'&&k==='p_action'))?JSON.stringify(body[k]):body[k]);
  let result;
  try{
    result=await db.transaction(async tx=>{
    if(name==='nf_classroom')await tx.exec('set transaction read only');
    await tx.exec('set local role authenticated');
    await tx.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify(claims)]);
    return (await tx.query('select public.'+name+'('+args+') as value',values)).rows[0].value;
  });
  }catch(e){
    if(!String(e.message).startsWith('NF_'))throw e;
    return reply({message:e.message,code:e.code},400);
  }
  return name==='nf_close'?empty():reply(result);
}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
async function device(width){
  const page=await browser.newPage({viewport:{width,height:840},isMobile:true,hasTouch:true,
    serviceWorkers:'block',reducedMotion:'reduce'});
  page.setDefaultTimeout(6000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
    try{await handle(route)}catch(error){errors.push(error.message);await route.abort()}
  });
  await page.goto(base);
  await page.locator('#cloudEntry').waitFor();
  return page;
}
const entry='#cloudEntry', submit='#cloudForm [type=submit]', star='#list [data-act=star][data-value="2"]';
const open=page=>page.locator(star).waitFor({state:'visible'});
const leaveUnavailableGame=page=>page.click('#nf-practice-retry [data-act=labExit]');
const email='ruta17@example.invalid', peer='ruta28@example.invalid';
const original='pretend-only-17', updated='pretend-new-17';
async function register(page,address){
  assert.equal(await page.locator('#groupKey').count(),0);
  await page.click('[data-act=pilotNew]');
  await page.fill('#cloudAlias','Ruta17'); // Both students intentionally share a nickname.
  await page.fill('#cloudEmail',address);
  await page.fill('#cloudPassword',original);
  await page.fill('#cloudRepeat',original);
  await page.click(submit);
  await page.getByText('Revisa tu correo',{exact:true}).waitFor();
  assert.equal((await fetchStudent(address)).email_confirmed_at,null);
  assert.equal(await page.locator(star).count(),0);
  await page.goto(links.get(address).href);
  await open(page);
  assert.equal(page.url(),base);
}
async function logout(page){
  await page.click('header [data-act=exit]');
  await page.locator(entry).waitFor();
  assert.equal(await page.locator(star).count(),0);
  assert.equal(sessions.size,0);
}
try{
  const materials={practice,group:{id:'g3',nombre:'Prueba',nivel:'Inicial',grabaciones:[
    {n:2,t:'Routes',f:'2 enero 2026',u:'https://drive.google.com/file/d/demo2/view'}]},exams:{},books:{}};
  await db.query("insert into private.nf_classrooms(group_code,materials) values('g3',$1)",[JSON.stringify(materials)]);
  const {adminFlow}=await import('./cloud-admin-flow.mjs');
  const adminTools={db,device,register,logout,one,email,base,original};
  await adminFlow({...adminTools,empty:true});
  await db.query("insert into private.nf_enrollments(email,group_code) values ($1,'g3'),($2,'g3')",[email,peer]);
  const a=await device(390),b=await device(412);
  assert.notEqual(a.context(),b.context());
  await register(a,email);
  const {id}=await fetchStudent(email);
  assert.ok(calls.includes('nf_classroom'));
  assert.equal(await a.locator('[data-act=admin]').count(),0);
  await a.click('header [data-act=profile]');
  await a.click('[data-act=manageCloud]');
  await a.locator('#nf-nickname').waitFor();
  assert.equal(await a.inputValue('#nf-nickname'),'Ruta17');
  await a.fill('#nf-nickname','Operador 17');
  await a.getByRole('radio',{name:'Sierra'}).check();
  await a.click('#nf-settings button[type=submit]');
  await a.getByText('Perfil guardado en tu cuenta.',{exact:true}).waitFor();
  assert.ok(await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await a.click('[data-act=profileBack]');
  await a.click('#modal [data-act=close]');
  assert.match(await a.innerText('header [data-act=profile]'),/Operador 17/);
  const saved=a.waitForResponse(r=>r.url()===project+'/rest/v1/rpc/nf_save'&&r.ok()&&
    r.request().postDataJSON().p_data.stars.includes('demo2'));
  await a.click(star);
  await saved;
  await a.click('[data-act=career]');
  if(practice){
    await a.click('[data-cr=route-0]');
    if(grade){
      const {answer}=await one("select answer from private.nf_cards where deck='guide:g3' and card='radio0'");
      await a.getByText(answer,{exact:true}).click();
      await a.locator('[data-cr=next]').waitFor();
    }else{
      console.log('SKIP first stop grading in cloud-devices (requires private NF_CAREER_FIXTURE)');
      await a.locator('[data-cr=say0]').waitFor();
    }
    await a.click('[data-cr=back]');
    await a.click('[data-cr=back]');
  }else{
    console.log('SKIP trip in cloud-devices (requires private NF_PRACTICE_DIR)');
    await leaveUnavailableGame(a);
  }
  await logout(a);
  await a.context().close();

  // A new browser requests its own reset link. No storage or session is copied.
  await b.click(entry);
  await b.click('[data-act=cloudForgot]');
  await b.fill('#cloudEmail',email);
  await b.click(submit);
  await b.getByText('Revisa tu correo',{exact:true}).waitFor();
  const count=calls.length;
  await b.goto(links.get(email).href);
  await b.fill('#cloudPassword',updated);
  await b.fill('#cloudRepeat',updated);
  assert.equal(b.url(),base);
  assert.equal(await b.locator(star).count(),0);
  await b.click(submit);
  await b.getByText('Contraseña actualizada',{exact:true}).waitFor();
  assert.equal(calls.length,count,'Recovery must not open a profile or alter study data');
  assert.equal(sessions.size,0);
  await b.click('[data-act=cloudLogin]');
  await b.fill('#cloudEmail',email);
  await b.fill('#cloudPassword',updated);
  await b.click(submit);
  await open(b);
  assert.equal((await fetchStudent(email)).id,id);
  assert.match(await b.innerText('header [data-act=profile]'),/Operador 17/);
  assert.equal(await b.getAttribute('.avatar circle','fill'),'#7d402b');
  assert.equal(await b.getAttribute(star,'aria-pressed'),'true');
  await b.click('[data-act=career]');
  if(practice){
    await b.locator('[data-cr=resume]').waitFor();
    assert.match(await b.innerText('#lab'),grade?/1 de 5 paradas/:/0 de 5 paradas/);
    await b.click('[data-cr=back]');
  }else{
    await leaveUnavailableGame(b);
    // Keep the admin history checks running with a previously started trip.
    const queue=['radio0','dot0','dot5','dot4','dock0'].map(id=>({id}));
    const claims=[...sessions.values()].find(s=>s.sub===id);
    await db.transaction(async tx=>{
      await tx.exec('set local role authenticated');
      await tx.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify(claims)]);
      await tx.query('select public.career_step(0,$1::jsonb)',[JSON.stringify({type:'start',route:0,queue})]);
    });
  }
  await logout(b);

  // A class without practice must not reuse the previous student's material.
  await db.exec("update private.nf_classrooms set materials=materials-'practice' where group_code='g3'");
  await register(b,peer);
  assert.match(await b.innerText('header [data-act=profile]'),/Ruta17/);
  assert.notEqual((await fetchStudent(peer)).id,id);
  assert.equal(await b.getAttribute(star,'aria-pressed'),'false');
  await b.click('[data-act=career]');
  await b.locator('#nf-practice-retry').waitFor();
  assert.equal(await b.locator('[data-cr=resume]').count(),0);
  assert.equal(await b.locator('[data-cr=route-0]').count(),0);
  await leaveUnavailableGame(b);
  await logout(b);
  await adminFlow(adminTools);
  assert.deepEqual(errors,[]);
  console.log('PASS two devices, PKCE signup and reset, '+(practice?'Dallas and ':'')+'bookmark restored after sign-out, no stale practice, distinct accounts with the same nickname (local PostgreSQL, simulated email/Auth).');
}catch(error){
  console.error({errors,calls});
  throw error;
}finally{
  await browser.close();
  await db.close();
}
