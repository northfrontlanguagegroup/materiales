// Synthetic export only. No classroom content, live accounts or network.
import {test,after} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const parser=fileURLToPath(new URL('./cloud-classroom.mjs',import.meta.url));
const directory=mkdtempSync(join(tmpdir(),'nf-catalog-'));
const file=join(directory,'index.html');
after(()=>rmSync(directory,{recursive:true,force:true}));
const lesson=id=>`{f:"12 dic · aaa-bbbb-ccc",t:"Sesión",u:"https://drive.google.com/file/d/${id}/view?ref=ignore"}`;
const source=`<script>
var GRABACIONES_GRUPO_1 = [${lesson('archive')}];
var GRUPOS = [
 {id:"g3",nombre:"Grupo 3",nivel:"Nivel básico",clave:"sample-3",grabaciones:[${lesson('current')}]},
 {id:"av",nombre:"Avanzado",nivel:"Nivel avanzado",clave:"sample-av",grabaciones:[${lesson('newer')},${lesson('older')}],grabacionesGrupo1:GRABACIONES_GRUPO_1},
 {id:"sampleperson",nombre:"SamplePerson · Individual",nivel:"Sesiones individuales",clave:"sample-ind",grabaciones:[${lesson('privateClass')}]}
];
var LIBROS = {"newer":"booknew","archive":"bookold","other":"unknownbook"};
var EXAMENES = {"archive":[["SamplePerson?","a","b","c","d"]],"current":[["Question","1","2","3","4"]]};
</script>`;
function run(input,...args){
  writeFileSync(file,input);
  return spawnSync(process.execPath,[parser,file,...args],{encoding:'utf8'});
}
function read(...args){
  const result=run(source,...args);
  assert.equal(result.status,0,result.stderr);
  assert.doesNotMatch(result.stdout,/sample-|sampleperson|aaa-bbbb-ccc|\?ref|clave|unknownbook/i);
  return JSON.parse(result.stdout);
}
test('limited metadata, anonymous individual group and default G3',()=>{
  const groups=read('list');
  assert.deepEqual(groups.map(g=>[g.id,g.count]),[['g3',1],['av',3],['individual',1]]);
  assert.equal(groups.at(-1).nombre,'Individual');
  assert.deepEqual(Object.keys(groups[0]),['id','nombre','nivel','count']);
  assert.deepEqual(read('catalog'),read('catalog','g3'));
  assert.equal(read('catalog','individual').group.id,'individual');
});
test('archived lessons retain numbering and assets stay within their course',()=>{
  const {group,exams,books}=read('catalog','av');
  assert.deepEqual(group.grabaciones.map(r=>r.n),[3,2]);
  assert.deepEqual(group.grabacionesGrupo1.map(r=>r.n),[1]);
  assert.deepEqual(books,{newer:'booknew',archive:'bookold'});
  assert.deepEqual(Object.keys(exams),['archive']);
  assert.equal(exams.archive[0][0],'Alex?');
  assert.equal(group.grabaciones[0].f,'12 dic');
  assert.deepEqual(Object.keys(read('catalog').exams),['current']);
});
test('invalid data and contact details produce no export',()=>{
  for(const input of [
    source.replace('t:"Sesión"','t:"example@example.invalid"'),
    source.replace('t:"Sesión"','t:"sample-ind"'),
    source.replace('GRUPOS = [','GRUPOS = [process.exit(0),'),
    source.replace('id:"g3"','id:"unexpected"'),
    source.replace('id:"g3"','id:"av"'),
    source.replace('t:"Sesión"','t:"wa.me/0123456789"')
  ]){
    const result=run(input,'catalog','av');
    assert.notEqual(result.status,0);
    assert.equal(result.stdout,'');
    assert.doesNotMatch(result.stderr,/example@example|sample-ind|0123456789/);
  }
  assert.notEqual(run(source,'catalog','unknown').status,0);
});
