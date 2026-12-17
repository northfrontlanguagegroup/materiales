// Only the cover may ship with the private HTML. Keep catalog output in
// private.nf_classrooms, never in browser bundles or logs.
// node tests/cloud-classroom.mjs /path/to/index.html photo | list | catalog [group]
import {readFileSync} from 'node:fs';

function requireData(ok,label){
  if(!ok)throw Error('No se pudo validar '+label+'. No se generó el aula.');
}
const [path,mode,requested='g3']=process.argv.slice(2);
requireData(['photo','list','catalog'].includes(mode)&&
  (process.argv.length===4||mode==='catalog'&&process.argv.length===5),'la ruta y selección photo, list o catalog [grupo]');
const source=readFileSync(path,'utf8');

function readDeclaration(name){
  const pattern=new RegExp('^\\s*var\\s+'+name+'\\s*=\\s*([\\s\\S]+?);\\s*$','gm');
  const entries=[...source.matchAll(pattern)];
  requireData(entries.length===1,name);
  let json=entries[0][1];
  if(name==='GRUPOS'||name==='GRABACIONES_GRUPO_1'){
    // Only allow unquoted property names and the advanced group's reference.
    // Never evaluate the input HTML, globals or executable expressions.
    json=json.replace(/"(?:[^"\\]|\\.)*"|[A-Za-z_]\w*/g,(token,offset,str)=>{
      if(token.startsWith('"'))return token;
      if(/^\s*:/.test(str.slice(offset+token.length)))return JSON.stringify(token);
      if(token==='GRABACIONES_GRUPO_1'&&name==='GRUPOS')return JSON.stringify(token);
      if(['true','false','null'].includes(token))return token;
      requireData(false,'el formato de los datos de clase');
    });
  }
  try{return JSON.parse(json)}catch{requireData(false,name)}
}

function cover(){
  const photos=source.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/g);
  requireData(photos?.length===1,'la portada');
  const image=Buffer.from(photos[0].split(',')[1],'base64');
  requireData(image.toString('ascii',0,4)==='RIFF'&&image.toString('ascii',8,12)==='WEBP','la imagen WebP');
  return photos[0];
}

const names=new Map([['g2','Grupo 2'],['g3','Grupo 3'],['g4','Grupo 4'],['av','Avanzado']]);
function catalogs(){
  const groups=readDeclaration('GRUPOS');
  requireData(Array.isArray(groups)&&groups.length,'los grupos');
  const catalog=new Map(),hiddenNames=new Set(),passwords=[];
  for(const g of groups){
    requireData(typeof g?.id==='string'&&g.id.trim()&&Array.isArray(g.grabaciones),'la identificación del grupo');
    const individual=g.nivel==='Sesiones individuales';
    const id=individual?'individual':g.id;
    // Never merge different one-to-one classrooms in a shared namespace.
    requireData(!catalog.has(id)&&(individual||names.get(id)===g.nombre&&names.has(id)),'un código único y conocido');
    if(individual){
      if(id!==g.id)hiddenNames.add(g.id);
      const shortName=String(g.nombre).split(/\s+[·–—-]\s+/)[0].trim();
      if(shortName&&shortName!==g.nombre&&shortName!=='Individual')hiddenNames.add(shortName);
    }
    if(g.clave)passwords.push(g.clave);
    const legacy=g.grabacionesGrupo1===undefined?[]:
      id==='av'&&g.grabacionesGrupo1==='GRABACIONES_GRUPO_1'?readDeclaration('GRABACIONES_GRUPO_1'):null;
    requireData(Array.isArray(legacy)&&g.grabaciones.length+legacy.length>0,'las grabaciones');
    const summary={id,nombre:individual?'Individual':names.get(id),
      nivel:individual?'Sesiones individuales':id==='av'?'Nivel avanzado':'Nivel básico',
      count:g.grabaciones.length+legacy.length};
    catalog.set(id,{summary,rows:g.grabaciones,legacy});
  }
  if(mode==='list')return [...catalog.values()].map(x=>x.summary);
  const selected=catalog.get(requested);
  requireData(selected,'el grupo solicitado');
  const {summary:{id,nombre,nivel},rows,legacy}=selected;
  const books=readDeclaration('LIBROS'),exams=readDeclaration('EXAMENES');
  const ids=new Set(),seen=new Set();
  function recording(url,main=false){
    const match=/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)\/view(?:\?.*)?$/.exec(url);
    requireData(match&&!(match[1] in Object.prototype),'el enlace de la grabación');
    if(main){
      requireData(!seen.has(match[1]),'grabaciones distintas para cada sesión');
      seen.add(match[1]);
    }
    ids.add(match[1]);
    return 'https://drive.google.com/file/d/'+match[1]+'/view';
  }
  function clean(value){
    requireData(typeof value==='string'&&value.trim(),'un texto del aula');
    let text=value.replace(/(?:\s*·\s*)?\b[a-z]{3}-[a-z]{4}-[a-z]{3}\b/gi,'').trim();
    for(const name of hiddenNames){
      const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
      text=text.replace(new RegExp('(?<![\\p{L}\\p{N}])'+escaped+'(?![\\p{L}\\p{N}])','giu'),'Alex');
    }
    requireData(text&&!/@|https?:\/\/|wa\.me\/|(?:\d[ .()-]*){10}/i.test(text),'los textos sin datos de contacto');
    return text;
  }
  function lessons(list,base){
    return list.map((r,index)=>{
      const row={n:base+list.length-index,f:clean(r.f),t:clean(r.t),u:recording(r.u,true)};
      if(r.partes){
        requireData(Array.isArray(r.partes)&&r.partes.length,'las partes de una grabación');
        row.partes=r.partes.map(p=>({etiqueta:clean(p.etiqueta),u:recording(p.u)}));
      }
      return row;
    });
  }
  // Match asignarNumeros() in the original export. The advanced class
  // starts after the last archived Grupo 1 lesson, which retains its ID.
  const group={id,nombre,nivel,grabaciones:lessons(rows,legacy.length)};
  if(legacy.length)group.grabacionesGrupo1=lessons(legacy,0);
  const subset=(data,convert)=>Object.fromEntries([...ids].filter(key=>Object.hasOwn(data,key))
    .map(key=>[key,convert(data[key])]));
  const library=subset(books,key=>{
    requireData(typeof key==='string'&&/^[\w-]+$/.test(key),'el identificador de un libro');
    return key;
  });
  const tests=subset(exams,bank=>bank.map(item=>{
    requireData(Array.isArray(item)&&item.length===5,'las preguntas del examen');
    const cleanItem=item.map(clean);
    requireData(new Set(cleanItem.slice(1)).size===4,'las opciones del examen');
    return cleanItem;
  }));
  const payload={group,books:library,exams:tests};
  const serialized=JSON.stringify(payload);
  for(const password of passwords)requireData(!serialized.includes(JSON.stringify(password).slice(1,-1)),'la exclusión de claves');
  return payload;
}
process.stdout.write(mode==='photo'?cover():JSON.stringify(catalogs()));
