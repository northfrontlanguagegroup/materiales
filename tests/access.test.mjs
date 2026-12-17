// node tests/access.test.mjs from the repository root, optional CHROMIUM_PATH.
// Real browser storage and Web Crypto in a fresh, isolated synthetic classroom.
// The classroom, people, exams and example credentials in this test are fictitious.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='https://access.invalid';
const credentials={group:'Group fixture 37',alias:'Synthetic Driver',personal:'Student fixture 52'};
const mime={js:'text/javascript',css:'text/css',woff:'font/woff'};
const assets=new Map();
for(const dir of ['portal','portal/career','portal/advanced']){
  for(const name of readdirSync(dir)){
    const contentType=mime[name.split('.').at(-1)];
    if(contentType)assets.set('/'+dir+'/'+name,{contentType,body:readFileSync(dir+'/'+name)});
  }
}
const source=readFileSync('aula.html','utf8');
const head=source.split('{%- capture links -%}')[1].split('{%- endcapture -%}')[0]
  .replaceAll('{{ site.github.build_revision }}','test');
let sessions=[2,1];
const fixture=()=>`<!doctype html><html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{background-image:url("data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")}</style>
${head}<body><script>
window.activo=-1;
window.cablearExamen=function(){return "https://wa.me/00000000000?text="};
window.GRUPOS=[{id:'g2',clave:${JSON.stringify(credentials.group)},nombre:'Grupo de prueba',nivel:'Inicio',
  grabaciones:${JSON.stringify(sessions)}.map(n=>({n,t:'Session '+n,f:n+' enero 2026',u:'https://drive.google.com/file/d/mock'+n+'/view'}))}];
window.LIBROS={};
window.EXAMENES={mock2:Array.from({length:15},(_,i)=>['Question '+(i+1),'Correct','Wrong','Another','Fourth'])};
</script></body></html>`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    serviceWorkers:'block',reducedMotion:'reduce'});
  page.setDefaultTimeout(6000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin)return route.abort();
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:fixture()});
    const file=assets.get(url.pathname);
    return file?route.fulfill(file):route.abort();
  });
  const visible=selector=>page.locator(selector).first().waitFor({state:'visible'});
  const hit=selector=>page.locator(selector).first().click();
  const profile='header [data-act=profile]';
  const remember='#rememberProfile';
  const row='#list [data-act=session][data-value="2"]';
  const saved=()=>page.waitForFunction(()=>document.querySelector('#savedStatus')?.textContent.includes('Guardado'));
  async function loginScreen(){
    await visible('#access #groupKey');
    assert.equal(await page.locator('#list').count(),0,'An opted-out profile opened without consent');
  }
  async function enter(){
    await loginScreen();
    await page.fill('#groupKey',credentials.group);
    await hit('#access button[type=submit]');
    await visible(row);
  }
  async function home(){
    await visible(row);
    assert.ok((await page.innerText(profile)).includes(credentials.alias),'Expected the same signed-in student');
    assert.equal(await page.locator('#access').count(),0,'Group prompt remained after login');
    assert.equal(await page.locator('#modal[open]').count(),0,'Unexpected open dialog');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,'Mobile overflow');
  }
  async function openProfile(create,rememberMe){
    await hit(profile);
    if(create)await hit('[data-act=auth][data-value=create]');
    await visible('#profileForm');
    assert.equal(await page.isChecked(remember),false,'Remember profile must be opt-in');
    await page.fill('#alias',credentials.alias);
    await page.fill('#personal',credentials.personal);
    if(create)await page.fill('#again',credentials.personal);
    assert.equal(await page.getAttribute('#personal','type'),'password');
    if(create)assert.equal(await page.getAttribute('#again','type'),'password');
    for(const type of ['text','password']){
      await hit('#showPersonal');
      for(const field of create?['#personal','#again']:['#personal']){
        assert.equal(await page.getAttribute(field,'type'),type,'Personal password visibility mismatch');
        assert.ok((await page.inputValue(field))===credentials.personal,'Toggle cleared the value');
      }
    }
    if(rememberMe)await page.check(remember);
    await hit('#profileForm button[type=submit]');
    await page.waitForSelector('#profileForm',{state:'detached'});
    await home();
  }
  async function backTo(selector){
    await page.evaluate(()=>history.back());
    await visible(selector);
    assert.equal(new URL(page.url()).origin,origin,'Back left the classroom');
    assert.equal(await page.locator('#access').count(),0,'Back logged the student out');
  }
  async function closeModal(){
    await hit('#modal [data-act=close]');
    await page.waitForSelector('#modal[open]',{state:'detached'});
  }
  // Only return counts and a boolean for the synthetic store. Never print stored values.
  async function checkStorage(...privateValues){
    const result=await page.evaluate(async values=>{
      const read=req=>new Promise((resolve,reject)=>{
        req.onsuccess=()=>resolve(req.result);
        req.onerror=()=>reject(req.error);
      });
      let records=0,privateText=false;
      const inspect=value=>{
        const text=JSON.stringify(value).toLowerCase();
        if(values.some(v=>text.includes(v.toLowerCase()))||
          /"(?:results|best|attempts|points|answers|password|grades)"\s*:/.test(text))privateText=true;
      };
      inspect({...localStorage});
      for(const {name} of await indexedDB.databases()){
        const db=await read(indexedDB.open(name));
        try{
          for(const key of db.objectStoreNames){
            const store=db.transaction(key,'readonly').objectStore(key);
            const [keys,rows]=await Promise.all([read(store.getAllKeys()),read(store.getAll())]);
            inspect([name,key,keys,rows]);records+=rows.length;
          }
        }finally{db.close()}
      }
      return {records,privateText};
    },[...Object.values(credentials),...privateValues]);
    assert.ok(result.records>0,'No opt-in record in IndexedDB');
    assert.equal(result.privateText,false,'Personal data exposed in remembered profile');
  }
  async function checkProgress(){
    await home();
    if(await page.getAttribute('[data-act=view][data-value=lessons]','aria-pressed')!=='true'){
      await hit('[data-act=view][data-value=lessons]');
    }
    assert.equal(await page.getAttribute('#list [data-act=star][data-value="2"]','aria-pressed'),'true','Bookmark missing');
    assert.ok((await page.innerText(row)).includes('87/100'),'Submitted exam missing');
    assert.ok((await page.innerText(row)).toLowerCase().includes('estudiada'),'Study mark missing');
  }
  async function resetWith(code,newPassword){
    await page.fill('#alias',credentials.alias);
    await page.fill('#rescue',code);
    await page.fill('#personal',newPassword);
    await page.fill('#again',newPassword);
    await hit('#recoveryForm button[type=submit]');
  }
  async function rejected(form,reason){
    await visible(form+' .error:not(:empty)');
    assert.ok((await page.innerText(form+' .error')).includes(reason),'Expected rejection message missing');
    assert.ok(!(await page.innerText(row)).includes('/100'),'A rejected login disclosed a grade');
  }

  await page.goto(origin);
  await loginScreen();
  await hit('#showPassword');assert.equal(await page.getAttribute('#groupKey','type'),'text');
  await hit('#showPassword');assert.equal(await page.getAttribute('#groupKey','type'),'password');
  await enter();await openProfile(true,true);
  await hit('#list [data-act=star][data-value="2"]');
  await hit('[data-act=view][data-value=exams]');
  await hit(row);await hit('[data-act=done]');await hit('[data-act=start]');
  await page.evaluate(()=>{
    const act=(id,value)=>document.querySelector('[data-act="'+id+'"]'+(value==null?'':'[data-value="'+value+'"]')).click();
    for(let i=0;i<15;i++){act('answer',i<13?0:1);act('advance')}
    act('submitQuiz');
  });
  await visible('.score');await saved();
  await backTo(row);await checkProgress();
  await hit('button[data-act=route]');await visible('#lab');
  await backTo(row);await checkProgress();
  // Back from home stays in the app until the student explicitly exits.
  for(let pass=0;pass<2;pass++){
    await backTo('#modal[open] [data-act=close]');
    await closeModal();await checkProgress();
  }
  await checkStorage();
  assert.equal(await page.locator('.nf-news').count(),0,'Existing sessions should not be flagged');
  sessions=[3,...sessions];
  await page.reload();await checkProgress();
  await visible('.nf-news [data-act=session][data-value="3"]');
  await hit('[data-act=seenUpdates]');
  await page.waitForSelector('.nf-news',{state:'detached'});
  await page.reload();await checkProgress();
  assert.equal(await page.locator('.nf-news').count(),0,'Dismissed update resurfaced');
  await hit(profile);assert.equal(await page.isChecked(remember),true);
  await hit('[data-act=signout]');
  await page.waitForFunction(()=>document.querySelector('header [data-act=profile]')?.textContent.includes('Mi perfil'));
  assert.ok(!(await page.innerText(row)).includes('/100'),'Guest can see a profile score');
  await page.reload();await enter();
  await openProfile(false,false);await checkProgress();
  await page.reload();await loginScreen();
  await enter();await openProfile(false,true);await checkProgress();
  await page.reload();await checkProgress();
  await hit(profile);
  assert.equal(await page.isChecked(remember),true);
  await page.uncheck(remember);
  await page.waitForSelector('#rememberProfile:enabled');await closeModal();
  await page.reload();await enter();
  await openProfile(false,false);
  await hit(profile);assert.equal(await page.isChecked(remember),false);
  await page.check(remember);
  await page.waitForSelector('#rememberProfile:enabled');await closeModal();
  await checkStorage();await page.reload();await checkProgress();
  // Generate an optional one-use code, then recover the same profile as a guest.
  const newPassword=credentials.personal+'-changed';
  await hit(profile);await hit('[data-act=getRecovery]');
  await page.fill('#personal',newPassword);
  await hit('#recoveryForm button[type=submit]');
  await visible('#recoveryForm .error:not(:empty)');
  assert.equal(await page.locator('#myRecovery').count(),0,'Unconfirmed password generated a code');
  await page.fill('#personal',credentials.personal);
  await hit('#recoveryForm button[type=submit]');
  await visible('#myRecovery');
  const code=await page.innerText('#myRecovery');
  assert.ok(/^[0-9A-F]{4}(-[0-9A-F]{4}){7}$/.test(code),'Unexpected recovery code format');
  await checkStorage(code,code.replaceAll('-',''));
  await closeModal();await hit(profile);await hit('[data-act=signout]');
  await page.waitForSelector('#modal[open]',{state:'detached'});
  await page.reload();await enter();
  await hit(profile);await hit('[data-act=recover]');
  await resetWith((code[0]==='A'?'B':'A')+code.slice(1),newPassword);
  await rejected('#recoveryForm','alias y el código');
  await resetWith(code.toLowerCase().replaceAll('-',' '),newPassword);
  await page.waitForSelector('#recoveryForm',{state:'detached'});
  await checkProgress();
  await page.reload();await enter();
  await hit(profile);
  await page.fill('#alias',credentials.alias);
  await page.fill('#personal',credentials.personal);
  await hit('#profileForm button[type=submit]');
  await rejected('#profileForm','contraseña personal');
  await hit('[data-act=recover]');
  await resetWith(code,credentials.personal);
  await rejected('#recoveryForm','alias y el código');
  await closeModal();
  const previous=credentials.personal;
  credentials.personal=newPassword;
  await openProfile(false,true);await checkProgress();
  await checkStorage(previous,code);
  await page.reload();await checkProgress();
  await hit('header [data-act=exit]');await loginScreen();
  await page.reload();await loginScreen();
  assert.deepEqual(errors,[]);
  console.log('Mobile Back, opt-in profile, private storage, updates, single-use recovery, progress, signout and exit passed.');
}finally{await browser.close()}
