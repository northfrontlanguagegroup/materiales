// Run locally at the repository root with Playwright and CHROMIUM_PATH.
// Exercise the Pages template and Muse's own numbering + fallback. The browser
// receives only synthetic group keys, recording links, titles and quiz data.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
const {chromium}=createRequire(import.meta.url)('playwright');
const read=path=>readFileSync(path,'utf8');
const source=read('index.html'), template=read('aula.html');
assert.match(read('_config.yml'),/^  - index\.html$/m);
assert.match(template,/^permalink: \/index\.html$/m);
assert.match(template,/include_relative index\.html/);
assert.match(read('verifica.html'),/^permalink: \/portal\/version\.txt$/m);
const capture=name=>template.split('{%- capture '+name+' -%}')[1].split('{%- endcapture -%}')[0];
const fonts=capture('fonts'),disabled=capture('disabled').replace('{{ fonts }}',fonts);
const links=capture('links').replaceAll('{{ site.github.build_revision }}','test');
assert.ok(source.includes(fonts)&&source.split('</head>').length===2);
const pageHTML=source.replace(fonts,disabled).replace('</head>',links);
assert.ok(pageHTML.replace(links,'</head>').replace(disabled,fonts)===source);

const catalog=(...args)=>JSON.parse(execFileSync(process.execPath,['tests/cloud-classroom.mjs','index.html',...args],{maxBuffer:8e6}));
const inventory=catalog('list');
const books={},exams={};
const groups=inventory.map(({id,count},index)=>{
  const data=catalog('catalog',id);
  const rows=[...data.group.grabaciones,...(data.group.grabacionesGrupo1||[])];
  assert.equal(rows.length,count);
  const keys=new Set(rows.map(r=>r.u.split('/')[5]));
  for(const key of [...Object.keys(data.books),...Object.keys(data.exams)])assert.ok(keys.has(key),'Resource has no main recording');
  const synthetic=rows.map(r=>{
    const key=r.u.split('/')[5],stub='fixture'+index+'_'+r.n;
    const url=part=>'https://drive.google.com/file/d/'+stub+part+'/view';
    if(data.books[key])books[stub]='book'+stub;
    if(data.exams[key]?.length)exams[stub]=Array.from({length:15},(_,i)=>['Item '+i,'A','B','C','D']);
    return {t:'Lesson '+r.n,f:'1 ene 2026',u:url(''),partes:r.partes?.map((_,i)=>({etiqueta:'Part '+(i+1),u:url('_'+i)}))};
  });
  const n=data.group.grabaciones.length;
  return {id,clave:'fixture'+index,nombre:'Curso '+index,nivel:'Prueba',grabaciones:synthetic.slice(0,n),
    grabacionesGrupo1:n<rows.length?synthetic.slice(n):undefined};
});
const start=pageHTML.indexOf('var GRABACIONES_GRUPO_1 =');
const end=pageHTML.indexOf('function asignarNumeros(');
assert.ok(start>0&&end>start);
const fixture=(pageHTML.slice(0,start)+'var GRUPOS = '+JSON.stringify(groups)+';\nvar LIBROS = '+
  JSON.stringify(books)+';\nvar EXAMENES = '+JSON.stringify(exams)+';\n'+pageHTML.slice(end))
  .replace(/wa\.me\/\d+/g,'wa.me/00000000000');
const base='https://classroom.invalid/materiales/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const page=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce',viewport:{width:360,height:810}});
  page.setDefaultTimeout(6500);
  let failures=0,remote=0;
  page.on('pageerror',()=>failures++);
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(!url.href.startsWith(base)){remote++;return route.abort()}
    const path=url.pathname.slice('/materiales/'.length);
    if(!path)return route.fulfill({body:fixture,contentType:'text/html'});
    if(!/^portal\/(cloud\/)?[\w.-]+\.(css|js|woff)$/.test(path))return route.abort();
    return route.fulfill({path});
  });
  await page.goto(base);
  await page.waitForSelector('#groupKey');
  assert.equal(await page.locator('#cloudEntry,[data-act=admin]').count(),0);
  const result={sessions:0,parts:0,books:0,exams:0};
  for(const group of groups){
    await page.fill('#groupKey',group.clave);
    await page.click('#access button[type=submit]');
    await page.waitForSelector('#list .row');
    const stats=await page.evaluate(id=>{
      const g=window.GRUPOS.find(x=>x.id===id);
      const sessions=[...g.grabaciones,...(g.grabacionesGrupo1||[])];
      const stats={sessions:sessions.length,parts:0,books:0,exams:0};
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      const one=s=>document.querySelector(s);
      const act=(name,value='')=>{
        const b=one('button[data-act="'+name+'"][data-value="'+value+'"]');
        check(b&&!b.disabled,'Missing '+name+' '+value);
        b.click();
      };
      check(document.querySelectorAll('#list .row').length===sessions.length,'Incorrect session count');
      check(!one('.bookmark.saved')&&!one('.tag.ok'),'Previous progress leaked across groups');
      act('star',sessions.length);act('filter');
      check(document.querySelectorAll('#list .row').length===1,'Bookmark filter');
      act('filter');act('session',sessions.length);
      for(const [i,s] of sessions.entries()){
        check(s.n===sessions.length-i,'Sequence or archive numbering');
        check(one('.heading h1').textContent===s.t,'Adjacent session');
        const parts=s.partes||[s];
        const anchors=[...document.querySelectorAll('#pane .actions a')];
        check(anchors.length===parts.length&&anchors.every((a,j)=>a.href===parts[j].u),'Recording links');
        stats.parts+=parts.length;
        const key=s.u.split('/')[5],book=window.LIBROS[key],exam=window.EXAMENES[key];
        check(!!one('.tabs [data-value="exam"]')===!!exam,'Exam availability');
        if(exam){stats.exams++;act('tab','exam');check(one('[data-act=start]'),'Exam start')}
        act('tab','books');
        if(book){
          stats.books++;
          check([...document.querySelectorAll('#pane a')].some(a=>a.href.endsWith('/'+book+'/view')),'Book preview');
          check([...document.querySelectorAll('#pane a')].some(a=>new URL(a.href).searchParams.get('id')===book),'Book download');
        }else check(!one('#reader'),'Book from previous lesson');
        if(i===0)act('done');
        if(s.n>1)act('sessionNext',s.n-1);
      }
      act('home');
      check(document.querySelectorAll('#list .tag.ok').length===1,'Completion mark lost');
      for(const tab of ['books','exams']){
        act('view',tab);
        check(document.querySelectorAll('#list .row').length===stats[tab],'Resource index mismatch');
      }
      return stats;
    },group.id);
    for(const k of Object.keys(result))result[k]+=stats[k];
    await page.click('header [data-act=exit]');
    await page.waitForSelector('#groupKey');
  }
  assert.equal(remote,0,'Unexpected requests in the enhanced view');
  await page.goto(base+'?clasico=1');
  await page.fill('#acceso-clave',groups[0].clave);
  await page.click('#acceso-form button[type=submit]');
  assert.equal(await page.evaluate(()=>window.activo),0);
  assert.equal(await page.locator('#root').count(),0);
  assert.equal(failures,0);
  console.log('PASS Pages template simulation, synthetic classes, group isolation and classic view',result);
}finally{await browser.close()}
