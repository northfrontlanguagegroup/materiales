// Vault.open has already checked the local password for this specific group.
// This is a copy of personal study data, never evidence for the reward ledger.
const dictionary=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const address=value=>typeof value==='string'?value.trim().toLowerCase():'';
const pointsFor=correct=>Math.round(correct*100/15);
const possibleScores=new Set(Array.from({length:16},(_,i)=>pointsFor(i)));

// Rebuild the result from the current classroom catalog. Never copy arbitrary
// properties, guest records, old answer text or a score for a different quiz.
function assessment(score,session){
  if(!dictionary(score)||'student' in score||'temporary' in score)return null;
  const {attempts,best,last}=score;
  if(session.previous&&session.previous.edition===last?.edition)session=session.previous;
  if(!Number.isInteger(attempts)||attempts<1||attempts>3||!possibleScores.has(best)||
     last?.practice!==false||!session.edition||last.edition!==session.edition||
     !Array.isArray(session.quiz)||!Array.isArray(last.answers)||last.answers.length!==15)return null;
  const seen=new Set(),answers=[],detail=[];
  for(const entry of last.answers){
    const {index,answer}=entry||{};
    if(!Number.isInteger(index)||index<0||index>=session.quiz.length||seen.has(index)||
       !Number.isInteger(answer)||answer<0||answer>=4)return null;
    const q=session.quiz[index];
    if(q?.opts?.length!==4||!Number.isInteger(q.key)||q.key<0||q.key>=4)return null;
    seen.add(index);
    answers.push({index,answer});
    if(answer!==q.key)detail.push({q:q.q,answer:q.opts[answer],solution:q.opts[q.key],note:q.note||''});
  }
  const correct=15-detail.length,points=pointsFor(correct);
  if(last.correct!==correct||last.points!==points||best<points||(attempts===1&&best!==points))return null;
  return {attempts,best,last:{practice:false,answers,correct,points,edition:session.edition,detail}};
}

export function prepareTransfer({local,account,group}){
  const email=address(account?.email),data=account?.data;
  if(!account?.cloud||!group?.id||group.id!==account.group||!Array.isArray(group.sessions)||
     !dictionary(data?.notes)||!dictionary(data.results)||!dictionary(data.drafts)||
     !Array.isArray(data.stars)||!Array.isArray(data.done))
    throw Error('Vuelve a entrar con tu correo y abre el grupo de tu perfil local.');
  if(!email||email!==address(local?.recoveryEmail))
    throw Error('Vincula y verifica en tu perfil local el mismo correo que usas en tu cuenta en línea.');
  const catalog=new Map(group.sessions.filter(s=>typeof s.id==='string'&&s.id&&!(s.id in Object.prototype))
    .map(s=>[s.id,s]));
  const notes={},results={};
  let skipped=0;
  function newMarks(field){
    const seen=new Set(data[field]),added=[];
    for(const id of Array.isArray(local[field])?local[field]:[]){
      if(!catalog.has(id)||seen.has(id)){skipped++;continue}
      seen.add(id);
      added.push(id);
    }
    return added;
  }
  const stars=newMarks('stars'),done=newMarks('done');
  for(const [id,text] of Object.entries(dictionary(local.notes)?local.notes:{})){
    if(!catalog.has(id)||id in data.notes||typeof text!=='string'||!text.trim()||
       text.length>1200||/\u0000|[\ud800-\udfff]/u.test(text)){skipped++;continue}
    notes[id]=text;
  }
  for(const [id,score] of Object.entries(dictionary(local.results)?local.results:{})){
    const result=catalog.has(id)&&!(id in data.results)&&!(id in data.drafts)&&
      !Object.hasOwn(local.drafts||{},id)&&assessment(score,catalog.get(id));
    if(result)results[id]=result;
    else skipped++;
  }
  const noteIds=Object.keys(notes),resultIds=Object.keys(results);
  const unchanged=()=>account.data===data&&account.group===group.id&&address(account.email)===email&&
    stars.every(id=>!data.stars.includes(id))&&done.every(id=>!data.done.includes(id))&&
    noteIds.every(id=>!(id in data.notes))&&resultIds.every(id=>!(id in data.results)&&!(id in data.drafts));
  let submitted=false;
  return Object.freeze({
    notes:noteIds.length,results:resultIds.length,stars:stars.length,done:done.length,skipped,
    async commit(active){
      if(submitted||!active?.()||!unchanged())throw Error('El perfil cambió. Revisa la copia otra vez.');
      if(!noteIds.length&&!resultIds.length&&!stars.length&&!done.length)return;
      submitted=true;
      // account.save retains the other notebook fields and checks the remote
      // revision. Do not change the visible notebook before acknowledgment.
      await account.save({...data,notes:{...data.notes,...notes},results:{...data.results,...results},
        stars:[...data.stars,...stars],done:[...data.done,...done]});
      if(!unchanged())throw Error('Vuelve a entrar para consultar la copia guardada.');
      data.stars.push(...stars);
      data.done.push(...done);
      Object.assign(data.notes,notes);
      Object.assign(data.results,results);
    }
  });
}
