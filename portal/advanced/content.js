// Cada referencia indica número de sesión y, en la última cifra, índice de diálogo.
// Los primeros tres exámenes pertenecen al histórico del grupo 1. Los demás
// temas proceden de las guías y exámenes de Avanzado. Nunca incluir complementos.
const topicsBySource = [
  ['Reading road signs','Leer señalamientos',30,31,32,33,34,'review'],
  ['Which truck?','Elegir y comparar',40,41,42,43,44,360],
  ['Weight and comparisons','Peso y comparativos',50,51,52,53,54,361],
  ['The officer asks','Preguntas del oficial',362,363,364,390,391,392],
  ['In the kitchen','En la cocina',290,291,292,293,294,330],
  ['Cooking in steps','Cocinar por pasos',300,301,302,303,304,331],
  ['The morning routine','La rutina de la mañana',310,311,312,313,314,340],
  ['Bedroom and furniture','Recámara y muebles',320,321,322,323,324,402],
  ['The body','El cuerpo y el dolor',332,333,334,341,342,343],
  ['Home and work','Casa y trabajo',350,351,352,353,354,344],
  ['After a shift','Después de un turno',370,371,372,373,374,394],
  ['Talking about injuries','Cómo contar una lesión',380,381,382,383,384,403],
  ['Time and changes','Duración y cambios',393,400,401,404,410,411],
  ['Reporting events','Narrar lo ocurrido',412,413,414,420,421,422],
  ['Life stories','Experiencias de vida',423,424,430,431,432,433],
  ['Healthcare and community','Salud y comunidad',434,440,441,442,443,444]
];
const required = [3,4,5,...Array.from({length:16},(_,i)=>i+29)];
const sourceName = n => (n<6?'Grupo 1 · Sesión ':'Avanzado · Sesión ')+n;
const unique = values => values.every(x=>typeof x==='string'&&x.trim())&&new Set(values).size===values.length;
function item(row,source,title,spoken){
  const [prompt,answer,b,c,,why]=row;
  const pair=prompt.split(' → ');
  const example=pair.at(-1);
  const clue=pair.length>1?pair[0]:title;
  if(!unique([answer,b,c])||example.split('___').length!==2)throw Error('Ficha incompleta');
  return {word:[answer,clue,example,b,c,why,source,pair.length>1],spoken};
}
function caseFrom(entry,hard){
  const [target,clue,example,x,y,why,source]=entry.word;
  const [title,question,es,inverse]=entry.spoken;
  const insert=text=>inverse===true?text:example.replace('___',()=>text);
  const results=[target,x,y].map(insert);
  const word=results[0].split(target).length===2?target:results[0];
  return [hard&&inverse!==true?example:question,hard?(inverse===true?'Which question matches this answer?':'Complete the sentence.'):clue,...results,why,word,hard?'':es,source,title];
}
export function buildAdvanced(group){
  if(group?.id!=='av'||!Array.isArray(group.sessions))return null;
  const studies=new Map(group.sessions.map(s=>[Number(s.n),s.study]));
  if(!required.every(n=>{const s=studies.get(n);return s&&!s.extra&&s.cards?.length>=5&&s.exam?.length===20}))return null;
  const result={topics:[],normalCases:[],cases:[],normalClasses:[],classCases:[]};
  function exercises(ref){
    // La actividad final de señalamientos invierte tres pares de pregunta y respuesta.
    if(ref==='review'){
      const {cards}=studies.get(3);
      return [0,1,2].map(i=>{
        const card=cards[i], [title,q,es,response,,why]=card;
        const other=cards.filter(c=>c!==card).map(c=>c[1]);
        return item([es+' → ___ — '+response,q,...other.slice(0,3),why],sourceName(3),title,[title,response,card[4],true]);
      });
    }
    const n=Math.floor(ref/10),{cards,exam}=studies.get(n);
    const card=cards[ref%10],source=sourceName(n);
    // Las tres aplicaciones comparten la explicación de su diálogo.
    const rows=exam.filter(q=>q[5]===card[5]&&q[0].includes('___'));
    const basic=rows.find(q=>q[0].includes(' → '));
    if(rows.length!==3||!basic||basic[0].split(' → ').at(-1).replace('___',()=>basic[1])!==card[3])throw Error('Fuente de práctica incompleta');
    return [basic,...rows.filter(q=>q!==basic)].map(q=>item(q,source,card[0],card));
  }
  for(const [index,[name,title,...ids]] of topicsBySource.entries()){
    const packs=ids.map(exercises);
    const words=[0,1,2].flatMap(level=>packs.map(rows=>rows[level].word));
    const prompts=packs.slice(0,3).map(([row])=>{
      const [,prompt,es,model,,tip]=row.spoken;
      return {prompt,es,model,tip,source:row.word[6]};
    });
    result.topics.push({id:'av2t'+index,name,title,words,prompts});
    packs.forEach((rows,i)=>{
      const regular=caseFrom(rows[0],false),hard=caseFrom(rows[2],true);
      if(i%2){result.normalCases.push(regular);result.cases.push(hard)}
      else{result.normalClasses.push(regular);result.classCases.push(hard)}
    });
  }
  return result;
}
