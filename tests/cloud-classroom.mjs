// Private G3 pilot only. Run: node tests/cloud-classroom.mjs /path/to/index.html
// Only the cover image may ship with the private HTML. The catalog is for private.nf_classrooms.
import {readFileSync} from 'node:fs';

function requireData(ok,label){
  if(!ok)throw Error('No se pudo validar '+label+'. No se generó el aula.');
}
requireData(process.argv.length===4&&['photo','catalog'].includes(process.argv[3]),'la ruta del archivo y la selección photo o catalog');
const source=readFileSync(process.argv[2],'utf8');
function readDeclaration(name){
  const pattern=new RegExp('^\\s*var\\s+'+name+'\\s*=\\s*([\\s\\S]+?);\\s*$','gm');
  const entries=[...source.matchAll(pattern)];
  requireData(entries.length===1,name);
  let json=entries[0][1];
  if(name==='GRUPOS'){
    // The export uses unquoted field names and a reference in the advanced
    // group. Preserve JSON strings byte-for-byte. Never evaluate the source.
    json=json.replace(/"(?:[^"\\]|\\.)*"|[A-Za-z_]\w*/g,token=>{
      if(token.startsWith('"'))return token;
      if(token==='GRABACIONES_GRUPO_1')return 'null';
      return JSON.stringify(token);
    });
  }
  try{return JSON.parse(json)}catch{requireData(false,name)}
}
const photo=source.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g);
requireData(photo?.length===1,'la portada');
const image=Buffer.from(photo[0].split(',')[1],'base64');
requireData(image.toString('ascii',0,4)==='RIFF'&&image.toString('ascii',8,12)==='WEBP','la imagen WebP');

const groups=readDeclaration('GRUPOS');
const books=readDeclaration('LIBROS');
const exams=readDeclaration('EXAMENES');
const selected=groups.filter(g=>g.id==='g3');
requireData(selected.length===1&&selected[0].nombre==='Grupo 3','el Grupo 3');
const group=selected[0];
requireData(Array.isArray(group.grabaciones)&&group.grabaciones.length,'las clases de Grupo 3');

const ids=new Set();
function recording(url){
  const match=/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)\/view(?:\?.*)?$/.exec(url);
  requireData(match,'el enlace de la grabación');
  ids.add(match[1]);
  return 'https://drive.google.com/file/d/'+match[1]+'/view';
}
function clean(value){
  requireData(typeof value==='string'&&value.trim(),'un texto del aula');
  const text=value.replace(/(?:\s*·\s*)?\b[a-z]{3}-[a-z]{4}-[a-z]{3}\b/gi,'').trim();
  requireData(text&&!/@|https?:\/\/|(?:\d[ .()-]*){10}/i.test(text),'los textos sin datos de contacto');
  return text;
}
const lessons=group.grabaciones.map((r,index)=>{
  const row={n:group.grabaciones.length-index,f:clean(r.f),t:clean(r.t),u:recording(r.u)};
  if(r.partes)row.partes=r.partes.map(p=>({etiqueta:clean(p.etiqueta),u:recording(p.u)}));
  return row;
});
const subset=(data,convert)=>Object.fromEntries([...ids].filter(id=>Object.hasOwn(data,id))
  .map(id=>[id,convert(data[id])]));
const library=subset(books,id=>{
  requireData(typeof id==='string'&&/^[\w-]+$/.test(id),'el identificador de un libro');
  return id;
});
const tests=subset(exams,bank=>bank.map(item=>{
  requireData(Array.isArray(item)&&item.length===5,'las preguntas del examen');
  return item.map(clean);
}));
const profile={id:'g3',nombre:group.nombre,nivel:clean(group.nivel),grabaciones:lessons};
const data=[profile,library,tests].map(value=>JSON.stringify(value).replaceAll('<','\\u003c')
  .replaceAll('\u2028','\\u2028').replaceAll('\u2029','\\u2029'));
for(const g of groups)if(g.clave)requireData(!data.some(s=>s.includes(g.clave)),'la exclusión de claves');

process.stdout.write(process.argv[3]==='photo'?photo[0]:JSON.stringify({group:profile,books:library,exams:tests}));
