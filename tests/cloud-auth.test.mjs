// CHROMIUM_PATH=/tmp/chromium SUPABASE_JS_DIR=/tmp/northfront-auth node tests/cloud-auth.test.mjs
// Requires the exact @supabase/supabase-js@2.120.1 npm package. All HTTP calls,
// including the CDN, are served from local fixtures. No live account or mailbox.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {dirname,join} from 'node:path';
import {readFileSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const sdkFile=join(dirname(require.resolve('@supabase/supabase-js',{paths:[process.env.SUPABASE_JS_DIR||process.cwd()]})),'umd/supabase.js');
const sdk=readFileSync(sdkFile),origin='https://northfront.invalid',project='https://synthetic.supabase.co';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
const context=await browser.newContext({serviceWorkers:'block'});
const account={id:'70000000-0000-0000-0000-000000000017',email:'ruta17@example.invalid',user_metadata:{display_name:'Ruta17'}};
const session={access_token:'synthetic-access',refresh_token:'synthetic-refresh',token_type:'bearer',expires_in:3600,user:account};
const calls=[],errors=[];
let boots=0;
await context.route('**/*',async route=>{
  const r=route.request(),url=new URL(r.url());
  const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'*','access-control-allow-methods':'POST, GET, PUT, OPTIONS'};
  if(url.origin===origin){
    if(url.pathname==='/')return route.fulfill({contentType:'text/html',body:'<!DOCTYPE html><title>NorthFront</title>'});
    if(['/config.js','/auth.js'].includes(url.pathname))return route.fulfill({contentType:'text/javascript',body:readFileSync('portal/cloud'+url.pathname)});
  }
  if(url.href==='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js'){
    boots++;return route.fulfill({headers,contentType:'text/javascript',body:sdk});
  }
  if(url.origin===project){
    if(r.method()==='OPTIONS')return route.fulfill({status:204,headers});
    const body=r.postData()?r.postDataJSON():null;
    calls.push({path:url.pathname,query:Object.fromEntries(url.searchParams),body,method:r.method()});
    const reply=json=>route.fulfill({headers,json});
    switch(url.pathname){
      case '/auth/v1/token':return reply(session);
      case '/auth/v1/signup':return reply(account);
      case '/auth/v1/recover':return reply({});
      case '/auth/v1/user':return reply(account);
      case '/auth/v1/logout':return route.fulfill({status:204,headers});
      case '/rest/v1/rpc/nf_open':return reply({name:'Ruta17'});
    }
  }
  errors.push(url.pathname);return route.abort();
});
async function visit(path='/'){
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+path);
  await page.evaluate(async()=>{
    const {createCloudAuth}=await import('/auth.js');
    window.auth=await createCloudAuth({url:'https://synthetic.supabase.co',publishableKey:'sb_publishable_synthetic'});
    window.closedByAuth=false;
    auth.onLogout(()=>{window.closedByAuth=true});
  });
  return page;
}
const start=p=>p.evaluate(()=>auth.resume());
const login=(p,remember)=>p.evaluate(r=>auth.signIn('ruta17@example.invalid','synthetic-only',r),remember);
const hasSession=p=>p.evaluate(()=>JSON.stringify(localStorage).includes('synthetic-refresh'));
const last=()=>calls.at(-1);
try{
  const inactive=await context.newPage();
  await inactive.goto(origin);
  assert.equal(await inactive.evaluate(async()=>{
    const {createCloudAuth}=await import('/auth.js');
    return await createCloudAuth(null);
  }),null);
  await assert.rejects(inactive.evaluate(async()=>{
    const {createCloudAuth}=await import('/auth.js');
    await createCloudAuth({url:'https://synthetic.supabase.co',publishableKey:'sb_secret_invalid'});
  }),/configuración/);
  assert.equal(boots,0);
  await inactive.close();

  const one=await visit();
  assert.equal(await start(one),null);
  assert.equal((await login(one,false)).id,account.id);
  assert.equal(await hasSession(one),false);
  assert.deepEqual(await one.evaluate(()=>auth.rpc('nf_open',{p_group:'g3'})),{name:'Ruta17'});
  await one.evaluate(()=>auth.signOut());
  assert.equal(last().query.scope,'local');
  await assert.rejects(one.evaluate(()=>auth.rpc('nf_open')),/sesión/);
  await login(one,true);
  assert.equal(await hasSession(one),true);
  const two=await visit();
  assert.deepEqual(await start(two),{user:account,remember:true,recovery:false});
  await two.evaluate(()=>auth.signOut());
  await one.waitForFunction(()=>window.closedByAuth,null,{timeout:3000});
  assert.equal(await hasSession(one),false);
  await one.evaluate(()=>auth.signUp('ruta17@example.invalid','synthetic-only','Ruta17'));
  assert.equal(last().body.data.display_name,'Ruta17');
  assert.equal(last().body.code_challenge_method,'s256');
  assert.equal(last().query.redirect_to,origin+'/?nf_auth=confirm');
  const confirmation=await visit('/?nf_auth=confirm&code=signup');
  assert.deepEqual(await start(confirmation),{user:account,remember:false,recovery:false});
  assert.equal(confirmation.url(),origin+'/');
  assert.equal(await hasSession(confirmation),false);
  await confirmation.evaluate(()=>auth.signOut());
  await one.evaluate(()=>auth.requestReset('ruta17@example.invalid'));
  assert.equal(last().query.redirect_to,origin+'/?nf_auth=recovery');
  const recovery=await visit('/?nf_auth=recovery&code=reset');
  assert.deepEqual(await start(recovery),{user:account,remember:false,recovery:true});
  assert.equal(recovery.url(),origin+'/');
  await assert.rejects(recovery.evaluate(()=>auth.rpc('nf_open')),/sesión/);
  await recovery.evaluate(()=>auth.changePassword('synthetic-new-password'));
  assert.ok(calls.some(c=>c.method==='PUT'&&c.path==='/auth/v1/user'&&c.body.password==='synthetic-new-password'));
  assert.equal(await start(recovery),null);
  const stale=await visit('/?nf_auth=recovery&code=reset');
  await assert.rejects(start(stale),/mismo navegador/);
  assert.equal(stale.url(),origin+'/');
  await login(one,true);
  const later=await visit();
  await later.evaluate(()=>{const now=Date.now();Date.now=()=>now+31*86400000});
  assert.equal(await start(later),null);
  assert.equal(await hasSession(later),false);
  assert.deepEqual(errors,[]);
  console.log('Cloud auth OK: pinned browser SDK, opt-in persistence, logout across tabs, PKCE, reset, 30-day limit');
}finally{await browser.close()}
