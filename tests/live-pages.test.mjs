// Local GitHub Pages integration. Run as for cloud-devices.test.mjs.
// No production data, emails or network access. Only identities, the code
// service and HTTP transport are fixtures. All classroom RPCs run in PostgreSQL.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {createTestDatabase} from './cloud-run.mjs';
import {classroomHandler} from '../supabase/functions/nf-classroom-access/handler.js';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const sdk=require.resolve('@supabase/supabase-js',{paths:[process.env.SUPABASE_JS_DIR||process.cwd()]});
const sdkBody=readFileSync(join(dirname(sdk),'umd/supabase.js'));
const origin='https://northfrontlanguagegroup.github.io', base=origin+'/materiales/', project='https://demo.supabase.co';
const key='sb_publishable_synthetic';
const head=readFileSync('aula.html','utf8').split('{%- capture links -%}')[1]
  .split('{%- endcapture -%}')[0].replaceAll('{{ site.github.build_revision }}','live-test');
assert.ok(head.includes('data-nf-live')&&head.includes('signup.css'),'Pages must load the live classroom');
const groups=['g3','g4','individual'].map(id=>({
  id,nombre:id==='individual'?'Individual':'Grupo '+id[1],nivel:'Inicial',clave:'demo-'+id,
  grabaciones:[2,1].map(n=>({n,t:'Session '+id+' '+n,f:n+' enero 2026',u:'https://drive.google.com/file/d/'+id+n+'/view'}))
}));
const html=`<!doctype html><html lang="es-MX"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>body{background:url(data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA)}</style>
  ${head}<body><script>
  window.activo=-1;
  window.cablearExamen=()=> 'https://wa.me/00000000000?text=';
  window.GRUPOS=${JSON.stringify(groups)};
  window.LIBROS={g32:'mockbook'};window.EXAMENES={};
</script></body></html>`;
const files=new Map([[base,{contentType:'text/html',body:html}]]);
for(const dir of ['portal','portal/cloud','portal/career','portal/advanced']){
  for(const file of readdirSync(dir)){
    const contentType=({js:'text/javascript',css:'text/css',woff:'font/woff'})[file.split('.').at(-1)];
    if(contentType)files.set(base+dir+'/'+file,{contentType,body:readFileSync(join(dir,file))});
  }
}
// Keep the actual origin/path checks, replacing only the target and public key.
const configJS=readFileSync('portal/cloud/config.js','utf8')
  .replace(/https:\/\/[a-z0-9-]+\.supabase\.co/,project)
  .replace(/sb_publishable_[A-Za-z0-9_-]+/,key);
assert.ok(configJS.includes(project)&&configJS.includes(key));
const db=await createTestDatabase();
const one=async(sql,params=[])=>(await db.query(sql,params)).rows[0];
const student=email=>one('select id,email,email_confirmed_at,raw_user_meta_data as user_metadata from auth.users where email=$1',[email]);
const email='driver@example.invalid', teacher='teacher@example.invalid', pass='sample-account-32', changed='sample-account-44';
const alias='Operador 32',secretNote='Práctica privada de ejemplo';
const passwords=new Map(), mailbox=new Map(), sessions=new Map(), errors=[], rejections=[];
const rpc={
  nf_activity:['p_action','p_input'],
  nf_admin:['p_action','p_input'], nf_classroom:[], nf_profile:['p_action','p_revision','p_alias','p_badge'],
  nf_open:['p_alias','p_group','p_remember'], nf_close:[], career_step:['p_revision','p_action'], nf_save:['p_revision','p_data']
};
async function makeUser(email,password,name){
  await db.query('insert into auth.users(email,email_confirmed_at,raw_user_meta_data) values($1,now(),$2)',[email,JSON.stringify({display_name:name})]);
  passwords.set(email,password);
}
const registration=(action,payload)=>db.transaction(async tx=>{
  await tx.exec('set local role service_role');
  return (await tx.query('select public.nf_registration($1,$2) as response',[action,JSON.stringify(payload)])).rows[0].response;
});
// Use the deployed handler with its actual database API. Only the mailbox
// and the Auth administration methods are substituted on the server side.
const userById=id=>one('select id,email,email_confirmed_at from auth.users where id=$1',[id]);
const edge=classroomHandler({
  db:registration, projectKey:key,
  async mail({action,email,purpose,binding,code}){
    assert.match(binding,/^[a-f0-9]{32}$/);
    if(action==='send'){
      mailbox.set(email,{binding,purpose});
      return {ok:true};
    }
    assert.equal(action,'verify');
    const sent=mailbox.get(email);
    if(sent?.binding!==binding||sent.purpose!==purpose||code!=='501234')return {ok:false,error:'invalid'};
    mailbox.delete(email);
    return {ok:true,key:'a'.repeat(32)};
  },
  accounts:{
    async createUser({email,password,email_confirm,user_metadata}){
      assert.equal(email_confirm,true);
      assert.equal(user_metadata.display_name,alias);
      await makeUser(email,password,user_metadata.display_name);
      return {data:{user:await student(email)}};
    },
    async getUserById(id){
      return {data:{user:await userById(id)}};
    },
    async updateUserById(id,{password}){
      const user=await userById(id);
      passwords.set(user.email,password);
      return {data:{user}};
    }
  }
});
async function handle(route,live){
  const req=route.request(), url=new URL(req.url());
  const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'*',
    'access-control-allow-methods':'GET, POST, OPTIONS'};
  const reply=(json,status=200)=>route.fulfill({headers,json,status});
  const empty=()=>route.fulfill({headers,status:204});
  if(url.origin===origin){
    if(!live&&origin+url.pathname===base)return route.fulfill({contentType:'text/html',body:html.replace('data-nf-live','')});
    if(url.pathname==='/materiales/portal/cloud/config.js')return route.fulfill({contentType:'text/javascript',
      body:live?configJS:'export const config=null;'});
    const file=files.get(origin+url.pathname);
    assert.ok(file,'Missing local resource '+url.pathname);
    return route.fulfill(file);
  }
  if(url.href==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js')
    return route.fulfill({headers,contentType:'text/javascript',body:sdkBody});
  assert.equal(url.origin,project,'Unexpected external request');
  if(url.pathname==='/functions/v1/nf-classroom-access'){
    if(req.method()==='POST'){
      const body=req.postDataJSON();
      assert.equal(req.headers().apikey,key);
      if(body.action==='start'){
        assert.equal(body.email,email);
        assert.ok(!('password' in body)&&!('code' in body));
        if(body.purpose==='signup')assert.equal(body.group,'g3');
        else assert.ok(!body.groupProof);
      }
    }
    const response=await edge(new Request(req.url(),{
      method:req.method(),headers:req.headers(),body:req.postData()
    }));
    assert.equal(response.headers.get('access-control-allow-origin'),origin);
    const payload=await response.text();
    assert.ok(!payload.includes('binding')&&!payload.includes('password'));
    return route.fulfill({headers:Object.fromEntries(response.headers),status:response.status,body:payload});
  }
  if(req.method()==='OPTIONS')return empty();
  const body=req.postData()?req.postDataJSON():{};
  if(url.pathname==='/auth/v1/token'){
    assert.equal(url.searchParams.get('grant_type'),'password');
    const user=await student(body.email);
    if(!user||passwords.get(user.email)!==body.password)return reply({message:'Invalid login credentials'},400);
    const {id}=await one('insert into auth.sessions(user_id) values ($1) returning id',[user.id]);
    const token='fixture-'+id;
    sessions.set('Bearer '+token,{role:'authenticated',sub:user.id,session_id:id,email:user.email});
    return reply({user,access_token:token,refresh_token:'mock-refresh',token_type:'bearer',expires_in:3600});
  }
  const bearer=req.headers().authorization,claims=sessions.get(bearer);
  assert.ok(claims,'Missing fixture session');
  if(url.pathname==='/auth/v1/user')return reply(await student(claims.email));
  if(url.pathname==='/auth/v1/logout'){
    sessions.delete(bearer);
    await db.query('delete from auth.sessions where id=$1',[claims.session_id]);
    return empty();
  }
  const name=url.pathname.replace('/rest/v1/rpc/','');
  assert.ok(Object.hasOwn(rpc,name),'Unexpected RPC');
  const keys=rpc[name];
  assert.deepEqual(Object.keys(body).sort(),[...keys].sort());
  const args=keys.map((k,i)=>k+'=> $'+(i+1)).join(',');
  const values=keys.map(k=>k==='p_input'||k==='p_data'||(name==='career_step'&&k==='p_action')?JSON.stringify(body[k]):body[k]);
  try{
    const result=await db.transaction(async tx=>{
      if(name==='nf_classroom')await tx.exec('set transaction read only');
      await tx.exec('set local role authenticated');
      await tx.query("select set_config('request.jwt.claims',$1,true)",[JSON.stringify(claims)]);
      return (await tx.query('select public.'+name+'('+args+') as value',values)).rows[0].value;
    });
    if(name==='nf_admin'||name==='nf_activity')assert.ok(!JSON.stringify(result).includes(secretNote),'Private notes in a teacher report');
    return name==='nf_close'?empty():reply(result);
  }catch(e){
    if(!e.message.startsWith('NF_'))throw e;
    rejections.push(e.message);
    return reply({message:e.message,code:e.code},400);
  }
}

const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const submit='#cloudForm [type=submit]', profile='header [data-act=profile]';
const star='#list [data-act=star][data-value="2"]', row='#list [data-act=session][data-value="2"]';
const saved=page=>page.waitForFunction(()=>document.querySelector('#savedStatus')?.textContent.includes('Guardado'));
async function device(width,suffix='',mode={live:true}){
  const page=await browser.newPage({viewport:{width,height:850},isMobile:width<600,hasTouch:width<600,
    serviceWorkers:'block',reducedMotion:'reduce'});
  page.setDefaultTimeout(7000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{
    if(m.type()==='error'&&!m.text().startsWith('Failed to load resource:'))errors.push(m.text());
  });
  await page.context().route('**/*',async route=>{
    try{await handle(route,mode.live)}catch(e){errors.push(e.message);await route.abort().catch(()=>{})}
  });
  await page.goto(base+suffix);
  await page.locator(mode.live?'#cloudEntry':'#groupKey').waitFor();
  return page;
}
async function fits(p,label){
  await p.evaluate(()=>document.fonts.ready);
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
    [...document.querySelectorAll('dialog[open],#cloudForm,#nf-admin .ad-sheet,#nf-activity,#nf-activity .ad-board')].every(n=>n.scrollWidth<=n.clientWidth+1)),
    'Overflow in '+label);
  if(process.env.NF_QA_DIR)await p.screenshot({path:join(process.env.NF_QA_DIR,'live-'+label+'.png')});
}
async function enter(p,course='g3'){
  await p.fill('#groupKey','demo-'+course);
  await p.click('#access button[type=submit]');
  await p.locator(row).waitFor();
}
async function fields(p,password,signup=true){
  if(signup)await p.fill('#cloudAlias',alias);
  await p.fill('#cloudEmail',email);
  await p.fill('#cloudPassword',password);
  await p.fill('#cloudRepeat',password);
  await p.click(submit);
  await p.locator('#cloudCode').waitFor();
}
async function code(p,value='501234'){
  await p.fill('#cloudCode',value);
  await p.click(submit);
}
async function login(p,address,password){
  await p.click('#cloudEntry');
  await p.fill('#cloudEmail',address);
  await p.fill('#cloudPassword',password);
  await p.click(submit);
}
async function logout(p){
  await p.click('header [data-act=exit]');
  await p.locator('#cloudEntry').waitFor();
  assert.equal(await p.locator('#list,#nf-admin').count(),0);
}
async function activityReport(p){
  const wait=()=>p.waitForSelector('#av-report:not([hidden])');
  await p.click('[data-ad=activity]');
  await wait();
  assert.equal(new URL(p.url()).hash,'#actividad');
  assert.equal(await p.inputValue('#av-student'),email);
  const timeline=p.locator('#av-events');
  assert.match(await timeline.innerText(),/Entró al aula/);
  assert.match(await timeline.innerText(),/Abrió una sesión/);
  assert.match(await timeline.innerText(),/Sesión 2/);
  assert.ok(await timeline.locator('time[datetime]').count()>0);
  await p.click('[data-ad=list]');
  await p.click('[data-ad=activity]');
  await wait();
  assert.equal(await p.inputValue('#av-student'),'');
  await fits(p,'activity');
  await p.click('[data-av=groups]');
  await p.click('[data-av=group][data-key=g3]');
  await wait();
  assert.equal(await p.inputValue('#av-group'),'g3');
  await p.selectOption('#av-rank','seconds');
  await p.click('[data-av=alerts]');
  await p.selectOption('#av-days','3');
  assert.equal(await p.locator('#av-count').textContent(),'0');
  await p.click('[data-av=students]');
  await p.selectOption('#av-period','custom');
  await p.fill('#av-from','2020-01-01');
  await p.fill('#av-to','2020-04-02');
  await p.click('#av-apply');
  assert.match(await p.locator('#av-validation').innerText(),/92 días/);
  await p.selectOption('#av-period','today');
  await wait();
  assert.equal(await p.inputValue('#av-rank'),'seconds');
  await p.setViewportSize({width:320,height:850});
  await fits(p,'activity-mobile');
  await p.click('[data-av=student]');
  await wait();
  assert.equal(await p.inputValue('#av-student'),email);
  await fits(p,'activity-student');
  await p.click('#av-live');
  await p.click('#av-refresh');
  await p.waitForSelector('#nf-activity:not([aria-busy])');
  assert.match(await p.locator('#av-status').innerText(),/pausa/);
  await p.click('#av-profile');
  await p.waitForSelector('[data-ad=suspend]');
  assert.equal(new URL(p.url()).hash,'#alumnos');
  await p.setViewportSize({width:1366,height:850});
}
async function oldProfile(){
  // A browser used before the change can still open the same local profile.
  const mode={live:false},p=await device(375,'',mode);
  await enter(p);
  await p.click(profile);
  await p.click('[data-act=auth][data-value=create]');
  await p.fill('#alias','Local 17');
  await p.fill('#personal',pass);
  await p.fill('#again',pass);
  await p.click('#profileForm button[type=submit]');
  await p.locator('#profileForm').waitFor({state:'detached'});
  await p.click(star);
  await p.click(row);
  await saved(p);
  mode.live=true;
  await p.reload();
  await p.locator('#cloudEntry').waitFor();
  await enter(p);
  await p.click(profile);
  await p.click('#modal [data-act=openLocal]');
  await p.fill('#alias','Local 17');
  await p.fill('#personal',pass);
  await p.click('#profileForm button[type=submit]');
  await p.locator('#profileForm').waitFor({state:'detached'});
  assert.equal(await p.getAttribute(star,'aria-pressed'),'true');
  await p.click(profile);
  await p.locator('[data-act=linkCloud]').waitFor();
  await p.context().close();
  assert.equal(passwords.size,1,'A local profile should not create a cloud account');
}
try{
  for(const {clave,...group} of groups.slice(0,2)){
    const materials={group,books:{},exams:{}};
    await db.query('insert into private.nf_classrooms(group_code,materials) values($1,$2)',[group.id,JSON.stringify(materials)]);
  }
  const proof=createHash('sha256').update(JSON.stringify(['northfront-course-v1','g3','demo-g3'])).digest('hex');
  await db.query("insert into private.nf_signup_groups(group_code,proof) values('g3',$1)",[proof]);
  await db.query("insert into private.nf_enrollments(email,group_code,is_admin) values($1,'g3',true)",[teacher]);
  await makeUser(teacher,pass,'Teacher');
  await oldProfile();
  const a=await device(320);
  await fits(a,'gate');
  await enter(a);
  await a.locator('main [data-act=onlineCreate]').waitFor();
  await fits(a,'group');
  await a.click(profile);
  await a.click('#modal [data-act=onlineCreate]');
  await a.locator('#cloudAlias').waitFor();
  await fits(a,'signup');
  await fields(a,pass);
  await fits(a,'code');
  assert.equal(mailbox.get(email)?.purpose,'link');
  assert.equal(await student(email),undefined);
  await code(a,'123456');
  await a.locator('#cloudForm .error').filter({hasText:/\S/}).waitFor();
  assert.equal(await student(email),undefined);
  await code(a);
  await a.locator(profile).filter({hasText:alias}).waitFor();
  assert.equal(await a.locator('[data-act=admin]').count(),0);
  await fits(a,'signed-in');
  const {id}=await student(email);
  assert.ok((await one("select 1 from public.student_profiles where user_id=$1 and group_code='g3'",[id])));
  await a.click(star);
  const lessonTracked=a.waitForResponse(r=>r.url().endsWith('/rpc/nf_activity')&&r.request().method()==='POST'&&
    r.request().postDataJSON().p_input?.items?.some(item=>item.kind==='lesson'));
  await a.click(row);
  await a.click('[data-act=tab][data-value=books]');
  await a.locator('#pane a[href$="/mockbook/view"]').waitFor();
  await a.click('[data-act=done]');
  await a.click('[data-act=notes]');
  await a.fill('#notes',secretNote);
  await a.click('[data-act=saveNotes]');
  await saved(a);
  assert.ok((await lessonTracked).ok());
  const snapshot=await one('select data from private.nf_notebooks where student=$1',[id]);
  assert.equal(snapshot.data.positions.g32.tab,'books');
  assert.equal(snapshot.data.notes.g32,secretNote);
  await logout(a);
  assert.ok(!await a.evaluate(password=>JSON.stringify(localStorage).includes(password),pass));
  await enter(a);
  await a.click('main [data-act=onlineCreate]');
  await fields(a,pass);
  await code(a);
  await a.locator('#cloudForm .error').filter({hasText:/\S/}).waitFor();
  assert.equal((await student(email)).id,id);
  await a.context().close();

  const b=await device(390);
  await b.click('#cloudEntry');
  await b.click('[data-act=cloudForgot]');
  await fields(b,changed,false);
  assert.equal(mailbox.get(email)?.purpose,'recover');
  await code(b);
  await b.locator('#cloudRemember').waitFor();
  assert.equal(passwords.get(email),changed);
  assert.equal(await b.inputValue('#cloudEmail'),email);
  await b.fill('#cloudPassword',changed);
  await b.click(submit);
  await b.locator(row).waitFor();
  assert.equal(await b.getAttribute(star,'aria-pressed'),'true');
  await b.click('[data-act=resume][data-value="2"]');
  await b.locator('#pane a[href$="/mockbook/view"]').waitFor();
  await b.click('[data-act=notes]');
  assert.equal(await b.inputValue('#notes'),secretNote);
  await b.click('#modal [data-act=close]');
  await saved(b);
  await b.click('header [data-act=home]');

  const admin=await device(1366,'#alumnos');
  await login(admin,teacher,pass);
  const action=k=>admin.locator('[data-ad="'+k+'"]');
  const confirm=async label=>{
    await admin.click('#ad-editor [type=submit]');
    await admin.locator('.ad-alert').filter({hasText:label}).waitFor();
  };
  await action('detail').filter({hasText:email}).click();
  await admin.getByText(alias,{exact:true}).first().waitFor();
  await admin.locator('.ad-lesson').filter({hasText:'Estudiada'}).waitFor();
  await fits(admin,'teacher');
  await activityReport(admin);
  await action('suspend').click();
  await confirm('Baja registrada');
  await b.click(star);
  await b.locator('#cloudEntry').waitFor();
  assert.ok(rejections.includes('NF_SESSION'),'Suspended session remained open');
  await action('restore').click();
  await confirm('Acceso reactivado');
  for(const dest of ['g4','g3']){
    await action('move').click();
    await admin.selectOption('#ad-dest',dest);
    await confirm('Cambio de grupo');
    await login(b,email,changed);
    await b.locator(row).filter({hasText:'Session '+dest+' 2'}).waitFor();
    assert.equal(await b.getAttribute(star,'aria-pressed'),String(dest==='g3'));
    await logout(b);
  }
  await admin.click('[data-act=adminHome]');
  await admin.locator('[data-act=admin]').waitFor();
  await logout(admin);
  const direct=await device(390,'#actividad');
  await login(direct,teacher,pass);
  await direct.waitForSelector('#av-report:not([hidden])');
  assert.equal(await direct.inputValue('#av-student'),'');
  await logout(direct);
  assert.equal(await direct.locator('#nf-activity').count(),0);
  await direct.context().close();
  await enter(b,'individual');
  await b.click(profile);
  await b.locator('#profileForm').waitFor();
  assert.equal(await b.locator('[data-act=onlineCreate]').count(),0);
  assert.equal(mailbox.size,0);
  assert.deepEqual(errors,[]);
  console.log('PASS Pages + Edge G3 signup, wrong code, duplicate, recovery, second device, book position, notes, teacher, suspension, group history, legacy and individual profiles (offline)');
}catch(e){
  console.error({errors,rejections});
  throw e;
}finally{await browser.close();await db.close()}
