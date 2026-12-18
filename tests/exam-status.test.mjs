// Run at the repository root with Playwright and Node installed.
// node tests/exam-status.test.mjs  (optionally set CHROMIUM_PATH).
// No calls leave this isolated browser context. Only synthetic classroom data is used.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const {chromium}=createRequire(import.meta.url)('playwright');
const origin='https://classroom.invalid';
const assets=new Map(['estudio.js','aula.css','exam-status.js','DMSans_400Regular.woff',
  'DMSans_700Bold.woff','BarlowCondensed_700Bold.woff'].map(file=>[
  '/portal/'+file,readFileSync('portal/'+file)
]));
const mime={js:'text/javascript',css:'text/css',woff:'font/woff'};
const fixture=`<!doctype html><html lang="es"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{background-image:url("data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA")}</style>
<link rel="stylesheet" id="nf-style" href="/portal/aula.css?v=test" media="print">
<script defer src="/portal/estudio.js?v=test"></script>
<script defer src="/portal/exam-status.js?v=test"></script></head>
<body><script>
window.activo=-1;
window.cablearExamen=function(){return "https://wa.me/00000000000?text="};
const titles=['Orientation','Weather','Delivery times and appointments'];
window.GRUPOS=[{id:'g2',clave:'fixture',nombre:'Grupo de prueba',nivel:'Prueba',
 grabaciones:[3,2,1].map(n=>({n,t:titles[n-1],f:n+' enero 2026',u:'https://drive.google.com/file/d/mock'+n+'/view'}))}];
window.LIBROS={};
const quiz=()=>Array.from({length:15},(_,i)=>['Question '+(i+1),'Correct','Wrong','Other','Fourth']);
window.EXAMENES={mock2:quiz(),mock3:quiz()};
</script></body></html>`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  for(const width of [320,390,768,1280]){
    const page=await browser.newPage({
      viewport:{width,height:850},colorScheme:width===768?'dark':'light',
      serviceWorkers:'block',reducedMotion:'reduce'
    });
    page.setDefaultTimeout(5000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.origin!==origin)return route.abort();
      if(url.pathname==='/')return route.fulfill({body:fixture,contentType:'text/html'});
      const asset=assets.get(url.pathname);
      return asset?route.fulfill({body:asset,contentType:mime[url.pathname.split('.').at(-1)]}):route.abort();
    });
    await page.goto(origin);
    const enter=async()=>{
      await page.fill('#groupKey','fixture');
      await page.click('#access button[type=submit]');
      await page.waitForSelector('#list .row');
    };
    const localProfile=async create=>{
      await page.click('header [data-act=profile]');
      if(create)await page.click('[data-act=auth][data-value=create]');
      await page.fill('#alias','Practice Student');
      await page.fill('#personal','Synthetic profile only');
      if(create)await page.fill('#again','Synthetic profile only');
      await page.click('#profileForm button[type=submit]');
      await page.waitForSelector('#profileForm',{state:'detached'});
    };
    await enter();
    const profile=width===1280;
    if(profile)await localProfile(true);
    const summary=await page.evaluate(async()=>{
      await document.fonts.ready;
      const tick=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const one=selector=>document.querySelector(selector);
      const find=(act,value)=>one('button[data-act="'+act+'"]'+(value===undefined?'':'[data-value="'+value+'"]'));
      let checks=0;
      function check(ok,msg){
        if(!ok)throw Error(innerWidth+'px '+msg+'\n'+document.body.innerText.slice(-700));
        checks++;
      }
      function click(act,value){
        const button=find(act,value);
        check(button&&!button.disabled,'Missing or disabled '+act+' '+(value??''));
        button.click();
      }
      const view=id=>click('view',id);
      const search=value=>{
        const box=one('#search');
        box.value=value;box.dispatchEvent(new Event('input',{bubbles:true}));
      };
      async function checkRows(ids,marked=[],score=null){
        await tick();
        const rows=[...document.querySelectorAll('#list button.row[data-act=session]')];
        check(rows.map(row=>Number(row.dataset.value)).join()===ids.join(),'Unexpected rows');
        check(document.documentElement.scrollWidth<=innerWidth+1,'Horizontal page overflow');
        check(document.querySelectorAll('#list .nf-exam-done').length===marked.length,'Wrong number of completed exams');
        for(const row of rows){
          const id=Number(row.dataset.value),expected=marked.includes(id);
          const badges=row.querySelectorAll('.nf-exam-done');
          check(badges.length===Number(expected),'Marker attached to wrong session '+id);
          if(!expected)continue;
          const badge=badges[0],bounds=badge.getBoundingClientRect(),parent=row.getBoundingClientRect();
          const lessons=find('view','lessons').getAttribute('aria-pressed')==='true';
          check(lessons?badge.textContent.trim()==='Examen entregado':/^(Examen entregado|Entregado)$/.test(badge.textContent.trim()),'Missing completion label');
          check(bounds.width>0&&bounds.height>0&&getComputedStyle(badge).visibility!=='hidden','Invisible completion marker');
          check(bounds.left>=parent.left-1&&bounds.right<=parent.right+1,'Completion marker spills outside the row');
          if(score!==null)check(row.textContent.includes(score+'/100'),'Score lost during rendering');
        }
      }
      function respond(correct){
        const answers=[...document.querySelectorAll('[data-act=answer]')];
        const button=answers.find(b=>b.querySelector('.grow').textContent===(correct?'Correct':'Wrong'));
        check(button&&!button.disabled,'Answer missing');
        button.click();click('advance');
      }
      function examSession(){
        click('session',3);
        if(one('#examName'))one('#examName').value='Mock Student';
        click('start');
      }
      function review(){
        for(let i=0;i<15;i++)respond(false);
        check(one('#modal').open&&document.querySelectorAll('[data-act=jump]').length===15,'Missing 15-question review');
      }
      await checkRows([3,2,1]);
      view('exams');await checkRows([3,2]);
      click('session',2);click('practice');
      for(let i=0;i<5;i++){respond(true);click('advance')}
      check(one('.results h2').textContent.includes('Práctica'),'Practice was not completed');
      click('done');click('home');
      await checkRows([3,2]);
      view('lessons');await checkRows([3,2,1]);
      check(find('session',2).textContent.includes('Estudiada'),'Study marker lost');
      view('exams');examSession();
      respond(false);click('pause');click('home');
      await checkRows([3,2]);
      check(find('session',3).textContent.includes('En curso'),'Paused attempt not shown');
      view('lessons');await checkRows([3,2,1]);
      view('exams');examSession();
      for(let i=1;i<15;i++)respond(false);
      check(one('#modal').open,'Review did not open after resuming');
      click('close');click('pause');click('home');
      await checkRows([3,2]); // All answers selected, but no submission yet.
      examSession();click('advance');click('submitQuiz');
      check(one('.score b').textContent==='0','Expected submitted zero');
      click('home');await checkRows([3,2],[3],0);
      view('lessons');await checkRows([3,2,1],[3],0);
      search('weather');await checkRows([2]);
      search('delivery');await checkRows([3],[3],0);
      search('');click('star',3);click('filter');await checkRows([3],[3],0);
      click('filter');await checkRows([3,2,1],[3],0);
      view('exams');search('#3');await checkRows([3],[3],0);
      search('');examSession();click('pause');click('home');
      await checkRows([3,2],[3],0); // A new draft must not hide a previous result.
      check(find('session',3).textContent.includes('Nuevo intento en curso'),'A retake looks like an unfinished first attempt');
      examSession();review();click('submitQuiz');
      click('home');await checkRows([3,2],[3],0);
      examSession();
      for(let i=0;i<15;i++)respond(true);
      click('submitQuiz');
      check(one('.score b').textContent==='100','Expected perfect score');
      click('home');await checkRows([3,2],[3],100);
      view('lessons');await checkRows([3,2,1],[3],100);
      return {checks,viewport:innerWidth};
    });
    if(profile){
      // Force the profile open in the same tick as a save. Its status must
      // settle even when the write finishes after the modal is rendered.
      await page.evaluate(()=>{
        document.querySelector('button[data-act=star][data-value="3"]').click();
        document.querySelector('header [data-act=profile]').click();
        if(!document.querySelector('#profileSaveStatus')?.textContent.includes('Guardando'))throw Error('Missing pending indicator');
      });
      await page.waitForFunction(()=>document.querySelector('#profileSaveStatus')?.textContent.includes('este navegador'));
      await page.click('[data-act=signout]');
      await page.waitForSelector('.nf-exam-done',{state:'detached'});
      await localProfile(false);
      await page.waitForSelector('button.row[data-value="3"] .nf-exam-done');
      assert.equal(await page.locator('.nf-exam-done').count(),1);
    }
    assert.deepEqual(errors,[]);
    console.log(summary);
    await page.close();
  }
}finally{await browser.close()}
