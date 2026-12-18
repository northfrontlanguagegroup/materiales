// node tests/mail-access.test.mjs from the repository root, optional CHROMIUM_PATH.
// Real browser storage and Web Crypto in a fresh, isolated synthetic classroom.
// The classroom, people, exams and example credentials in this test are fictitious.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='https://mail-access.invalid';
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
// Inject the test endpoint into the intercepted classroom asset only.
const endpoint='https://script.google.com/macros/s/TEST'+'A'.repeat(60)+'/exec';
const aula=assets.get('/portal/estudio.js');
const declaration=/const mailEndpoint\s*=\s*'[^']*';/;
assert.ok(declaration.test(aula.body.toString()),'Missing email configuration');
aula.body=aula.body.toString().replace(declaration,"const mailEndpoint='"+endpoint+"';");
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    serviceWorkers:'block',reducedMotion:'reduce'});
  page.setDefaultTimeout(6000);
  const address='synthetic@example.test',replacement='updated@example.test';
  const oldPass=credentials.personal,newPass=oldPass+'-updated';
  const errors=[],calls=[],keys=[];
  let active=null,offline=false;
  page.on('pageerror',e=>errors.push(e.name));
  // The app must send only the random binding, purpose, address and, on
  // verification, the entered code. Do not print credentials in failures.
  function service(req){
    assert.equal(req.method(),'POST');
    assert.match(req.headers()['content-type'],/^text\/plain\b/i);
    assert.ok(!req.headers().authorization&&!req.headers().cookie);
    const body=JSON.parse(req.postData());
    const {email,action,purpose,binding,code}=body;
    assert.ok([address,replacement].includes(email));
    assert.ok(['link','recover'].includes(purpose)&&['send','verify'].includes(action));
    assert.ok(typeof binding==='string'&&/^[a-f0-9]{32}$/.test(binding));
    const fields=['email','action','purpose','binding'];
    if(action==='verify')fields.push('code');
    assert.deepEqual(Object.keys(body).sort(),fields.sort());
    assert.ok(![...Object.values(credentials),newPass].some(v=>req.postData().includes(v)));
    calls.push({action,purpose,binding});
    if(offline)return {ok:false,error:'unavailable'};
    if(action==='send'){
      active={email,purpose,binding,pin:'0'+String(34000+calls.length)};
      return {ok:true};
    }
    if(!active||active.email!==email||active.purpose!==purpose||active.binding!==binding)
      return {ok:false,error:'expired'};
    if(code!==active.pin)return {ok:false,error:'invalid'};
    active=null;
    const key=createHash('sha256').update(email+'|'+binding).digest('hex').slice(0,32);
    keys.push(key);
    return {ok:true,key};
  }
  await page.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url());
    if(req.url()===endpoint){
      try{
        const result=service(req);
        return route.fulfill({status:200,headers:{'Access-Control-Allow-Origin':'*'},
          contentType:'application/json',body:JSON.stringify(result)});
      }catch{errors.push('Unexpected submission to the mail service');return route.abort()}
    }
    if(url.origin!==origin){errors.push('Unexpected external request');return route.abort()}
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:fixture()});
    const file=assets.get(url.pathname);
    return file?route.fulfill(file):route.abort();
  });
  const visible=s=>page.locator(s).first().waitFor({state:'visible'});
  const click=s=>page.locator(s).first().click();
  const act=a=>click('[data-act="'+a+'"]');
  const submit=id=>click('#'+id+' button[type=submit]');
  const profile='header [data-act=profile]',modal='#modal[open]';
  const bookmark='#list [data-act=star][data-value="2"]';
  async function enter(){
    await page.fill('#groupKey',credentials.group);
    await submit('access');
    await visible(bookmark);
  }
  async function signedIn(){
    await page.waitForFunction(alias=>document.querySelector('header .user')?.textContent.includes(alias),credentials.alias);
    await page.locator(modal).waitFor({state:'detached'});
  }
  async function signout(){
    await act('signout');
    await page.waitForFunction(()=>document.querySelector('header .user')?.textContent.includes('Mi perfil'));
  }
  async function login(pass){
    await page.fill('#alias',credentials.alias);
    await page.fill('#personal',pass);
    await submit('profileForm');
  }
  async function linked(expected){
    await visible('#modal [data-act=mailLink]');
    assert.ok((await page.innerText('#modal')).toLowerCase().includes('correo verificado')===expected);
    assert.equal(await page.locator('#modal [data-act=mailUnlink]').count(),expected?1:0);
    assert.ok(await page.evaluate(()=>document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth+1));
  }
  async function noLeaks(){
    const exposed=await page.evaluate(values=>{
      const text=JSON.stringify([{...localStorage},{...sessionStorage}]).toLowerCase();
      return values.some(v=>text.includes(v.toLowerCase()));
    },[address,replacement,...Object.values(credentials),newPass,...keys]);
    assert.equal(exposed,false,'Plaintext private data or wrapping key in browser storage');
  }
  async function otp(code,pass){
    await page.fill('#mailCode',code);
    if(pass){
      await page.fill('#mailVerify #personal',pass);
      await page.fill('#mailVerify #again',pass);
    }
    await submit('mailVerify');
  }
  async function checkError(id){
    await visible('#'+id+' .error:not(:empty)');
    assert.equal(await page.locator('#modal [data-act=mailUnlink]').count(),0);
    assert.ok(!(await page.innerText('#modal')).toLowerCase().includes('✓ correo verificado'));
  }
  async function linkForm(value,pass){
    await page.fill('#mailForm #mailAddress',value);
    await page.fill('#mailForm #personal',pass);
    await submit('mailForm');
  }

  await page.goto(origin);await enter();
  await click(profile);await click('[data-act=auth][data-value=create]');
  await page.fill('#profileForm #mailAddress',address);
  await page.fill('#again',oldPass);await login(oldPass);
  await visible('#mailVerify button[type=submit]:enabled');
  assert.equal(calls.length,1);
  assert.equal(calls[0].purpose,'link');
  await otp('999999');await checkError('mailVerify');
  await otp(active.pin);await linked(true);
  await noLeaks();
  await click('#modal [data-act=close]');
  await click(bookmark);
  await click(profile);await linked(true);
  await signout();await page.reload();await enter();
  await click(profile);await act('mailRecover');
  await page.fill('#mailForm #alias',credentials.alias);
  await page.fill('#mailForm #mailAddress',address);
  await submit('mailForm');await visible('#mailVerify button[type=submit]:enabled');
  assert.equal(calls.at(-1).purpose,'recover');
  assert.ok(calls.at(-1).binding===calls[0].binding);
  await otp('999999',newPass);await checkError('mailVerify');
  await otp(active.pin,newPass);await signedIn();
  assert.equal(await page.getAttribute(bookmark,'aria-pressed'),'true','Recovery lost progress');
  await noLeaks();
  await page.reload();await enter();
  await click(profile);await login(oldPass);
  await visible('#profileForm .error:not(:empty)');
  await login(newPass);await signedIn();
  assert.equal(await page.getAttribute(bookmark,'aria-pressed'),'true');
  await click(profile);await linked(true);
  // Verify that a failed change does not discard the verified address.
  await act('mailLink');
  const before=calls.length;
  await linkForm(replacement,oldPass);await checkError('mailForm');
  assert.equal(calls.length,before,'Invalid password sent an email');
  offline=true;
  await linkForm(replacement,newPass);await checkError('mailVerify');
  assert.equal(await page.isDisabled('#mailVerify [type=submit]'),true);
  assert.equal(calls.length,before+1);
  await click('#modal [data-act=close]');await click(profile);await linked(true);
  offline=false;
  await act('mailLink');await linkForm(replacement,newPass);
  await visible('#mailVerify button[type=submit]:enabled');await otp(active.pin);
  await linked(true);await noLeaks();
  assert.ok(calls.at(-1).binding!==calls[0].binding,'New binding expected on relink');
  const linkedCalls=calls.length;
  await act('mailUnlink');
  await page.fill('#mailForm #personal',newPass);await submit('mailForm');
  await linked(false);
  await signout();await page.reload();await enter();
  await click(profile);await act('mailRecover');
  await page.fill('#mailForm #alias',credentials.alias);
  await page.fill('#mailForm #mailAddress',replacement);
  await submit('mailForm');await checkError('mailForm');
  assert.equal(calls.length,linkedCalls,'Disconnected address requested a code');
  await click('#modal [data-act=close]');
  await click(profile);await login(newPass);await signedIn();
  await click(profile);await linked(false);await noLeaks();
  const saved=await page.evaluate(()=>JSON.stringify({...localStorage}));
  const prior=calls.length;
  await page.goto(origin+'/?prueba=correo');
  await visible('#deliveryCheck');
  assert.equal(calls.length,prior,'Loading the delivery check sent a message');
  await page.fill('#deliveryCheck #mailAddress',address);
  await submit('deliveryCheck');
  await visible('#mailVerify button[type=submit]:enabled');
  await otp('999999');await checkError('mailVerify');
  await otp(active.pin);
  await visible('.gateBox a.btn');
  assert.match(await page.innerText('.gateBox h1'),/Código correcto/);
  assert.ok((await page.evaluate(()=>JSON.stringify({...localStorage})))===saved,'Test changed profile data');
  assert.equal(calls.length,prior+3);
  assert.deepEqual(errors,[]);
  console.log('Profile mail simulation passed. Delivery failures, verification, recovery after reload, password rotation, relinking and private fields checked.');
}finally{await browser.close()}
