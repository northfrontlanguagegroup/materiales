// Offline Pages reader test. Run from the repository root with Playwright and
// CHROMIUM_PATH. Set NF_STUDY_DIR for a complete set of prepublication JSON files.
// Strip the raw Muse catalog before rendering the classic template. Every credential,
// recording, URL identifier, previous exam and guest name in the browser is fake.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {join} from 'node:path';
import {makeBook} from '../portal/study/pdf.js';
const {chromium}=createRequire(import.meta.url)('playwright');
const read=file=>readFileSync(file,'utf8');
const source=process.env.NF_STUDY_DIR;
const origin='https://northfrontlanguagegroup.github.io',base=origin+'/materiales/';
const api='https://reader.invalid',rpc=api+'/rest/v1/rpc/nf_shared_lessons';
const publishableKey='sb_publishable_synthetic';
const digest=(obj,format)=>createHash('sha256').update(JSON.stringify(obj)).digest(format);
const catalog=(...args)=>JSON.parse(execFileSync(process.execPath,['tests/cloud-classroom.mjs','index.html',...args],{maxBuffer:8e6}));
const inventory=catalog('list');
const books={},oldExams={},byCourse={};
const makeFixture=(id,n)=>({
  title:'Edición '+id+' · '+n,goal:'Da tu destino en inglés.',scene:'Entregas una caja en Dallas.',
  challenge:'Confirma la ciudad de entrega.',model:"I'm delivering in Dallas.",
  cards:Array.from({length:5},(_,k)=>['La entrega '+(k+1),'Where are you delivering?','¿Dónde vas a entregar?',
    "I'm delivering in Dallas.",'Voy a entregar en Dallas.','Usa in antes de la ciudad.',
    '¿Qué palabra introduce la ciudad?','in','under','for','In indica la ubicación.']),
  exam:Array.from({length:20},(_,i)=>['Pregunta de práctica '+id+'-'+n+'-'+(i+1),
    'Correcta '+i,'Alternativa A '+i,'Alternativa B '+i,'Alternativa C '+i,'Explicación de prueba '+i])
});
const groups=inventory.map(({id,nombre,nivel,count})=>{
  const archive=catalog('catalog',id).group.grabacionesGrupo1?.length||0;
  const data=source?JSON.parse(read(join(source,id+'.json'))):null;
  if(data)assert.equal(Object.keys(data).length,count,id+' incomplete catalog');
  const editions=byCourse[id]={};
  const rows=Array.from({length:count},(_,i)=>{
    const n=count-i,key='northfront_fixture_recording_'+id+'_'+n;
    const b=data?data[n]:makeFixture(id,n);
    assert.ok(b?.cards?.length>=5,id+'-'+n+' missing cards');
    assert.equal(b.exam.length,20,id+'-'+n+' incomplete exam');
    for(const [j,row] of b.exam.entries()){
      assert.equal(row.length,6);
      assert.ok(row.every(t=>typeof t==='string'&&t.trim()),id+'-'+n+' blank exam field '+j);
      assert.equal(new Set(row.slice(1,5).map(t=>t.trim())).size,4,id+'-'+n+' repeated choice '+j);
    }
    editions[n]={...b,ref:digest(key,'base64')};
    if(i<=1)books[key]='old_'+key;
    if(i===0){
      oldExams[key]=Array.from({length:15},(_,k)=>['Old item '+k,'Old A','Old B','Old C','Old D']);
    }
    return {n,t:'Synthetic session '+n,f:'1 ene 2026',u:'https://drive.google.com/file/d/'+key+'/view'};
  });
  return {id,nombre,nivel,clave:'demo-'+id,grabaciones:rows.slice(0,count-archive),
    grabacionesGrupo1:archive?rows.slice(-archive):undefined};
});
const head=read('aula.html').split('{%- capture links -%}')[1].split('{%- endcapture -%}')[0]
  .replaceAll('{{ site.github.build_revision }}','study-test');
const html=`<!doctype html><html lang="es-MX"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>body{background:url(data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA)}</style>
${head}<body><script>
  window.activo=-1;
  window.cablearExamen=()=> 'https://wa.me/00000000000?text=';
  window.GRUPOS=${JSON.stringify(groups)};
  window.LIBROS=${JSON.stringify(books)};
  window.EXAMENES=${JSON.stringify(oldExams)};
</script></body></html>`;

function classicTemplate(){
  const source=read('index.html');
  const start=source.indexOf('var GRABACIONES_GRUPO_1 ='),end=source.indexOf('function asignarNumeros(');
  assert.ok(start>0&&end>start);
  const synthetic='var GRUPOS = '+JSON.stringify(groups)+';\nvar LIBROS = '+JSON.stringify(books)+
    ';\nvar EXAMENES = '+JSON.stringify(oldExams)+';\n';
  return (source.slice(0,start)+synthetic+source.slice(end))
    .replace(/<link rel="preconnect" href="https:\/\/fonts[.]googleapis[.]com">[\s\S]*?rel="stylesheet">/,'')
    .replace(/wa\.me\/\d+/g,'wa.me/00000000000').replace('</head>',head);
}

const errors=[],requests=[];
let mismatch=false,holdReply=null;
async function handle(route){
  const request=route.request(),url=new URL(request.url());
  if(url.origin==='https://drive.google.com'&&/^\/file\/d\/old_northfront_fixture_recording_\w+\/preview$/.test(url.pathname))
    return route.fulfill({contentType:'text/html',body:'<p>Previous book fixture</p>'});
  if(url.href===rpc){
    const headers={'access-control-allow-origin':origin,'access-control-allow-headers':'apikey,content-type',
      'access-control-allow-methods':'POST, OPTIONS'};
    if(request.method()==='OPTIONS')return route.fulfill({headers,status:204});
    assert.equal(request.method(),'POST');
    assert.equal(request.headers().apikey,publishableKey);
    const body=request.postDataJSON(),g=groups.find(g=>g.id===body.p_course);
    assert.ok(g);
    assert.deepEqual(body,{p_course:g.id,p_marker:digest(['northfront-course-v1',g.id,g.clave],'hex')});
    requests.push(g.id);
    const json={...byCourse[g.id]};
    const n=g.grabaciones[0].n;
    if(mismatch)json[n]={...json[n],ref:digest('another-recording','base64')};
    if(holdReply)await holdReply;
    return route.fulfill({headers,json});
  }
  assert.ok(url.href.startsWith(base),'Unexpected request outside the test fixture');
  const path=url.pathname.slice('/materiales/'.length);
  if(!path)return route.fulfill({contentType:'text/html',body:url.searchParams.has('clasico')?classicTemplate():html});
  const js=body=>route.fulfill({contentType:'text/javascript',body});
  if(path==='portal/cloud/config.js')return js('export const config='+JSON.stringify({url:api,publishableKey,live:true}));
  if(path==='portal/cloud/access.js')return js('export const connect=async()=>null;');
  assert.match(path,/^portal\/(cloud\/|study\/)?[\w.-]+\.(css|js|woff)$/);
  return route.fulfill({path});
}
async function lateClassicEditions(page){
  // Hold the POST until the old preview, name field or attempt is in use.
  const g=groups[0];
  for(const state of ['preview','entry','active']){
    const n=g.grabaciones[state==='preview'?1:0].n;
    let release,oldPrompt;
    holdReply=new Promise(resolve=>{release=resolve});
    try{
      await page.goto(base+'?clasico=1');
      await page.fill('#acceso-clave',g.clave);
      await page.click('#acceso-form button[type=submit]');
      await page.click('.idx-row[data-sesion="'+n+'"]');
      if(state==='preview'){
        await page.click('[data-stab=materiales]');
        assert.equal(await page.locator('[data-stab=examen],#nf-classic-pdf').count(),0);
        await page.locator('.book-frame iframe').evaluate(el=>el.dataset.retained='yes');
      }else{
        await page.click('[data-stab=examen]');
        await page.fill('#examen-nombre','Alumno de prueba');
        if(state==='active'){
          await page.click('#examen-empezar');
          oldPrompt=await page.textContent('.exam-q');
          assert.match(oldPrompt,/^Old item /);
        }
      }
    }finally{release();holdReply=null}
    await page.waitForFunction(()=>window.examenDe(window.sesionSel)?.length===20);
    if(state==='preview'){
      await page.waitForSelector('#nf-classic-pdf');
      assert.equal(await page.getAttribute('.book-frame iframe','data-retained'),'yes');
      await page.click('[data-stab=examen]');
      await page.waitForSelector('#examen-empezar');
    }else if(state==='entry'){
      assert.equal(await page.inputValue('#examen-nombre'),'Alumno de prueba');
      assert.equal(await page.evaluate(()=>document.activeElement.id),'examen-nombre');
      await page.click('#examen-empezar');
      const prompt=await page.textContent('.exam-q');
      assert.ok(byCourse[g.id][n].exam.some(q=>q[0]===prompt),'Late edition did not reach the next attempt');
    }else{
      assert.equal(await page.textContent('.exam-q'),oldPrompt);
      await page.locator('.exam-opt').first().click();
      assert.match(await page.textContent('.exam-q'),/^Old item /);
    }
  }
}
async function classicReader(page){
  await page.goto(base+'?clasico=1');
  await page.waitForSelector('#acceso-clave');
  assert.equal(await page.locator('#root').count(),0);
  for(const g of groups){
    await page.fill('#acceso-clave',g.clave);
    await page.click('#acceso-form button[type=submit]');
    await page.waitForFunction(()=>window.activo>=0&&window.examenDe(window.GRUPOS[window.activo].grabaciones[0])?.length===20);
    assert.equal(requests.at(-1),g.id);
    const editions=byCourse[g.id];
    const checked=await page.evaluate(editions=>{
      const group=window.GRUPOS[window.activo];
      const rows=[...group.grabaciones,...(group.grabacionesGrupo1||[])];
      const one=s=>document.querySelector(s);
      for(const row of rows){
        const expected=editions[row.n].exam.map(q=>q.slice(0,5));
        if(JSON.stringify(window.examenDe(row))!==JSON.stringify(expected))throw Error('Classic bank '+row.n);
        one('.idx-row[data-sesion="'+row.n+'"]').click();
        one('[data-stab=materiales]').click();
        if(!one('#nf-classic-pdf')||one('.mat-notice'))throw Error('Classic PDF '+row.n);
        if(!one('[data-stab=examen]'))throw Error('Classic exam '+row.n);
        one('#volver-indice').click();
      }
      return rows.length;
    },editions);
    assert.equal(checked,Object.keys(editions).length);
    if(g===groups[0]){
      // Session 1 has no original resources. Both controls must originate in
      // the new edition, and the download must match the modern reader.
      await page.click('.idx-row[data-sesion="1"]');
      await page.click('[data-stab=materiales]');
      const downloaded=page.waitForEvent('download');
      await page.click('#nf-classic-pdf');
      const file=await downloaded;
      const expected=await makeBook(editions[1],g.nombre,1);
      assert.ok(readFileSync(await file.path()).equals(Buffer.from(await expected.arrayBuffer())));
      await page.click('[data-stab=examen]');
      await page.fill('#examen-nombre','Alumno de prueba');
      await page.click('#examen-empezar');
      await page.evaluate(bank=>{
        for(let i=0;i<15;i++){
          const prompt=document.querySelector('.exam-q').textContent;
          const correct=bank.find(q=>q[0]===prompt)[1];
          Array.from(document.querySelectorAll('.exam-opt')).find(b=>b.textContent===correct).click();
        }
      },editions[1].exam);
      assert.equal(await page.textContent('.exam-score'),'100');
    }
    await page.click('#grupos-btn');
  }
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce',acceptDownloads:true,
    viewport:{width:390,height:820}});
  page.setDefaultTimeout(8000);
  page.on('pageerror',e=>errors.push(e.message));
  await page.context().route('**/*',async route=>{
    try{await handle(route)}catch(e){errors.push(e.message);await route.abort().catch(()=>{})}
  });
  const enter=async g=>{
    await page.fill('#groupKey',g.clave);
    await page.click('#access button[type=submit]');
    await page.waitForSelector('#list .row');
    assert.equal(requests.at(-1),g.id);
  };
  const sizes=async label=>{
    for(const width of [1366,390,320]){
      await page.setViewportSize({width,height:850});
      await page.evaluate(()=>document.fonts.ready);
      const fits=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&
        Array.from(document.querySelectorAll('.nf-edition,.nf68choices,.nf-ed-final,.question')).every(e=>e.scrollWidth<=e.clientWidth+1));
      assert.ok(fits,label+' overflow '+width);
      if(process.env.NF_QA_DIR)await page.screenshot({path:join(process.env.NF_QA_DIR,'study-'+label+'-'+width+'.png'),fullPage:true});
    }
  };
  await page.goto(base);
  const total={books:0,cards:0,exams:0,answered:0,practice:0};
  for(const g of groups){
    await enter(g);
    const editions=byCourse[g.id];
    const top=g.grabaciones[0].n;
    if(g===groups[0]){
      const current=editions[top];
      await page.click('#list [data-act=session][data-value="'+top+'"]');
      await page.click('.tabs [data-value=books]');
      await page.waitForSelector('.nf-edition');
      await sizes('reader');
      await page.click('[data-act=hideEdition]');
      assert.ok(await page.locator('.nf68copy').first().isHidden());
      await page.click('[data-act=hideEdition]');
      assert.ok(await page.locator('.nf68copy').first().isVisible());
      await page.click('[data-act=studyCheck][data-value="8"]');
      assert.equal(await page.locator('.nf68wrong').count(),1);
      await page.click('[data-act=studyCheck][data-value="7"]');
      assert.equal(await page.locator('.nf68right').count(),1);
      assert.ok((await page.innerText('.nf68why')).includes(current.cards[0][10]));
      const downloaded=page.waitForEvent('download');
      await page.click('[data-act=studyPDF]');
      const file=await downloaded;
      assert.match(file.suggestedFilename(),/\.pdf$/);
      const expected=await makeBook(current,g.nombre,top);
      assert.ok(readFileSync(await file.path()).equals(Buffer.from(await expected.arrayBuffer())),'Reader returned a PDF for another session');
      await page.click('.nf68foot [data-act=slide][data-value="1"]');
      await page.click('.nf68tools summary');
      await page.click('.nf68index [data-value="'+current.cards.length+'"]');
      await page.click('.nf-ed-final details:first-of-type summary');
      await page.click('.nf-ed-final details:last-of-type summary');
      assert.equal(await page.locator('.nf-ed-key').count(),current.cards.length);
      assert.equal(await page.innerText('.nf-ed-final [lang=en]'),current.model);
      await sizes('challenge');
      await page.click('.nf68foot [data-act=practice]');
      await sizes('practice');
      for(let i=0;i<5;i++){
        await page.click('[data-act=answer][data-value="'+(i?0:1)+'"]');
        await page.click('[data-act=advance]');
        const prompt=await page.textContent('#questionTitle');
        assert.equal(await page.textContent('.feedbackBox p'),current.exam.find(q=>q[0]===prompt)[5]);
        await page.click('[data-act=advance]');
      }
      assert.equal(await page.innerText('.results .score b'),'80');
      await page.click('[data-act=pause]');
      assert.match(await page.innerText('.stats'),/0\/3/);
      await page.click('header [data-act=home]');
      await page.setViewportSize({width:390,height:850});
    }
    // Exercise the rendered controls, including the group archive, without
    // relying on application globals or adding hooks to the production reader.
    const counts=await page.evaluate(({id,editions,top})=>{
      const out={books:0,cards:0,exams:0,answered:0,practice:0};
      const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
      let n=top;
      const check=(ok,message)=>{if(!ok)throw Error(id+'-'+n+' '+message)};
      const click=(act,value='',scope='')=>{
        const b=one(scope+' button[data-act="'+act+'"][data-value="'+value+'"]');
        check(b&&!b.disabled,'Missing '+act+' '+value);
        b.click();
      };
      function question(bank){
        const prompt=one('#questionTitle')?.textContent;
        const opts=all('.question .option .grow').map(e=>e.textContent);
        const row=bank.find(row=>row[0]===prompt&&row.slice(1,5).every(s=>opts.includes(s)));
        check(row&&opts.length===4,'Unexpected exam item');
        return row;
      }
      function choose(value){
        const answer=all('.question .option').find(e=>e.querySelector('.grow').textContent===value);
        check(answer,'Missing answer');
        answer.click();
      }
      // Keep the scored attempt fully random. For the unscored practice only,
      // drive the 19 Fisher-Yates swaps so the other five prompts appear first.
      // Option order and all subsequent randomness remain untouched.
      function practiceRemaining(bank,seen){
        const order=bank.filter(row=>!seen.has(row)).concat([...seen]);
        const pool=bank.slice(),swaps=[];
        for(let i=pool.length-1;i>0;i--){
          const j=pool.indexOf(order[i]);
          swaps.push((j+.5)/(i+1));
          [pool[i],pool[j]]=[pool[j],pool[i]];
        }
        const random=Math.random;
        Math.random=()=>swaps.length?swaps.shift():random();
        try{click('practice')}finally{Math.random=random}
        for(let i=0;i<5;i++){
          const item=question(bank);
          check(!seen.has(item),'Expected a previously unseen practice item');
          seen.add(item);
          choose(item[2]);click('advance');
          check(one('.correct .grow')?.textContent===item[1],'Wrong practice solution');
          check(one('.feedbackBox p')?.textContent===item[5],'Wrong practice explanation');
          click('advance');out.practice++;
        }
        check(seen.size===bank.length&&one('.results .score b')?.textContent==='0','Practice coverage');
      }
      for(const view of ['books','exams','lessons']){
        click('view',view);
        check(all('#list .row').length===top,'Incomplete index '+view);
      }
      click('session',top,'#list');
      for(;n>0;n--){
        const b=editions[n],count=b.cards.length;
        click('tab','books','.tabs');
        check(one('.nf-ed-top h2')?.textContent===b.title,'Wrong edition');
        check(all('.nf68index [data-act=slide]').length===count+1,'Index length');
        for(let i=0;i<count;i++){
          click('slide',i,'.nf68index');
          const c=b.cards[i];
          check(one('.nf68head h2')?.textContent===c[0],'Card title '+i);
          check(one('.nf68art svg')&&one('[data-act=studyPDF]'),'Art and PDF '+i);
          check(all('.nf68copy strong').map(el=>el.textContent).join('|')===[c[1],c[3]].join('|'),'Examples '+i);
          check(all('.nf68copy p').map(el=>el.textContent).join('|')===[c[2],c[4]].join('|'),'Translations '+i);
          check(one('.nf68test h3').textContent===c[6]&&all('.nf68pick').length===3,'Exercise '+i);
          click('studyCheck',7);
          check(one('.nf68right')?.textContent.endsWith(c[7])&&one('.nf68why')?.textContent.includes(c[10]),'Answer '+i);
          out.cards++;
        }
        click('slide',count,'.nf68index');
        check(one('.nf-ed-final p')?.textContent===b.challenge&&one('.nf-ed-final [lang=en]')?.textContent===b.model,'Oral challenge');
        check(all('.nf-ed-key').every((e,i)=>e.querySelector('strong').textContent===b.cards[i][7]),'Answer sheet');
        out.books++;
        click('tab','exam','.nf-ed-final');
        check(one('#pane').textContent.includes('15 de 20 preguntas'),'Exam bank missing');
        if(one('#examName'))one('#examName').value='Alumno de prueba';
        click('start');
        const seen=new Set();
        for(let q=0;q<15;q++){
          const row=question(b.exam);
          check(!seen.has(row),'Repeated exam item '+q);
          seen.add(row);
          choose(row[1]);
          if(!q&&n===top){
            click('pause');click('start');
            check(one('.selected .grow')?.textContent===row[1],'Draft answer not retained');
          }
          click('advance');
          out.answered++;
        }
        check(all('.reviewGrid .ok').length===15,'Incomplete submission');
        click('submitQuiz');
        check(one('.results .score b')?.textContent==='100','Incorrect grade');
        click('pause');
        practiceRemaining(b.exam,seen);
        click('pause');
        check(one('.stats')?.textContent.includes('1/3'),'Practice changed attempt count');
        out.exams++;
        if(n>1)click('sessionNext',n-1);
      }
      click('home');
      return out;
    },{id:g.id,editions,top});
    for(const k of Object.keys(total))total[k]+=counts[k];
    await page.click('header [data-act=exit]');
    await page.waitForSelector('#groupKey');
  }
  assert.deepEqual(requests,groups.map(g=>g.id));
  assert.equal(total.books,inventory.reduce((a,b)=>a+b.count,0));
  assert.equal(total.exams,total.books);
  assert.equal(total.answered,total.exams*15);
  assert.equal(total.practice,total.exams*5);
  // A stale recording reference must preserve the prior material, not
  // attach an unrelated study edition or silently remove the old exam.
  mismatch=true;
  const g=groups[0],n=g.grabaciones[0].n;
  await enter(g);
  await page.click('#list [data-act=session][data-value="'+n+'"]');
  await page.click('.tabs [data-value=books]');
  assert.equal(await page.locator('.nf-edition').count(),0);
  await page.waitForSelector('#pane a[href*="/old_northfront_fixture_recording_"]');
  await page.click('.tabs [data-value=exam]');
  assert.match(await page.innerText('#pane'),/15 preguntas al azar/);
  mismatch=false;
  await lateClassicEditions(page);
  await classicReader(page);
  assert.deepEqual(errors,[]);
  console.log('PASS offline Pages and classic Muse readers, PDF, practice, grades, fallback and group isolation',total);
}finally{await browser.close()}
