// The classroom supplies one course at a time. Never bundle a teacher
// archive, other courses, or a server answer sheet with the browser client.
const examples=Object.create(null);
export function setExamples(group,rows){
  if(!Object.hasOwn(groups,group)||!Array.isArray(rows)||rows.length!==24
      ||!rows.every(row=>Array.isArray(row)&&Number.isInteger(row[0])&&row.length===4
        &&row.slice(1).every(v=>typeof v==='string'&&v.trim())&&/\[[^\]]+\]/.test(row[1])))throw Error('NF_PRACTICE');
  examples[group]=rows;
}
const groups={g2:'Grupo 2',g3:'Grupo 3',g4:'Grupo 4',av:'Avanzado',individual:'Individual'};
export const source=(group,session)=>groups[group]+' · Sesión '+session;
export function lessonExamples(group){
  const gaps=new Set();
  return examples[group].map(([session,marked,es,gloss])=>{
    const term=marked.match(/\[([^\]]+)\]/)[1];
    const en=marked.replace(/[\[\]]/g,'');
    let gap=term,prompt=marked.replace('['+term+']','_____');
    // For an unmarked bilingual pair, mask a distinct word in context.
    // The whole phrase stays paired with its full translation in the matching game.
    if(en===term){
      const candidates=Array.from(en.matchAll(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g));
      const focus=candidates.sort((a,b)=>b[0].length-a[0].length).find(m=>!gaps.has(m[0].toLowerCase()));
      if(focus){
        gap=focus[0];
        prompt=en.slice(0,focus.index)+'_____'+en.slice(focus.index+gap.length);
      }
    }
    gaps.add(gap.toLowerCase());
    return {session,term,gloss,es,en,prompt,gap,source:source(group,session)};
  });
}

// Each destination opens and closes with a different phrase from this group.
// Keep the 15 two-stage DOT cards from the classroom for the G3 middle stops.
export function lessonCards(group){
  const deck=lessonExamples(group),cards=Object.create(null);
  for(const [index,row] of deck.entries()){
    const phase=index<12?'radio':'dock',city=index%12;
    const {session,source,term,gloss,en,es,prompt}=row;
    const why='“'+term+'” significa “'+gloss+'” en esta frase.';
    const options=[row.gap,deck[(index+5)%deck.length].gap,deck[(index+11)%deck.length].gap];
    cards[phase+city]={scenario:true,phase,city,session,source,where:phase==='radio'?'Salida':'Llegada',
      q:prompt,model:en,line:row.gap,why,options,hint:es,task:'Completa la frase de clase.'};
  }
  if(group==='g3')return cards;
  const ids=Array.from({length:group==='av'?14:6},(_,i)=>'r'+i);
  if(group==='g4')for(let i=0;i<8;i++)ids.push('m'+i);
  ids.push('cdl','origin','dock','seal');
  for(const [index,id] of ids.entries()){
    const {session,source,en,es,term,gloss}=deck[index];
    cards[id]={session,source,q:es,line:en,model:en,where:'Dictado de clase',hint:'Escucha y reconstruye la frase en inglés.',
      parts:en.split(' '),why:'“'+term+'” significa “'+gloss+'” en esta frase.'};
  }
  return cards;
}
