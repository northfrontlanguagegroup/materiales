// Compute a classroom version marker for each shared course without evaluating Muse scripts.
// Pass the results to the private setup query only. Never copy raw class keys.
import {readFileSync} from 'node:fs';
import {groupProof} from '../portal/cloud/group-proof.js';
const source=readFileSync(process.argv[2]||'index.html','utf8');
function requireData(ok){if(!ok)throw Error('Formato de catálogo no compatible')}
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

globalThis.GRUPOS=readDeclaration('GRUPOS');
const values=[];
for(const group of ['g2','g3','g4','av']){
  requireData(globalThis.GRUPOS.filter(g=>g.id===group).length===1);
  values.push({group_code:group,proof:await groupProof(group)});
}
process.stdout.write(JSON.stringify(values));
