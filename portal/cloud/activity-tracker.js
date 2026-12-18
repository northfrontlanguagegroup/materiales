// A single signed-in student, in memory only. Keep the journal independent of
// notebook saves. Neither the notebook nor DOM events enter the RPC payload.
export function startTracker(account){
  if(!account?.cloud||account.admin!==false||typeof account.activity!=='function'||!crypto.randomUUID)return null;
  const listeners=new AbortController();
  const queue=[];
  let timer,flight,failures=0,closed=false,draining=false;
  const schedule=delay=>{
    if(!closed&&!draining&&!timer&&!flight&&queue.length)timer=setTimeout(flush,delay);
  };
  async function send(items){
    if(closed)return;
    try{await account.activity('track',{items})}
    catch(error){
      // NF_DATA rolls back a whole batch, e.g. when a new lesson is not
      // in the server catalog yet. Isolate it without losing other events.
      if(error?.message!=='NF_DATA')throw error;
      if(items.length>1){
        const middle=Math.floor(items.length/2);
        await send(items.slice(0,middle));
        await send(items.slice(middle));
      }
    }
  }
  function flush(){
    clearTimeout(timer);timer=null;
    if(closed||flight||!queue.length)return flight;
    const items=queue.splice(0,16);
    flight=(async()=>{
      try{
        await send(items);
        failures=0;
      }catch{
        // A lost response can mean the server already stored this batch.
        // Reuse its event IDs, retry briefly and never replay an old visit.
        if(!closed&&++failures<=2){
          queue.unshift(...items);
          queue.splice(64);
        }else failures=0;
      }
    })().finally(()=>{
      flight=null;
      schedule(failures?failures*2000:200);
    });
    return flight;
  }
  async function drain(){
    // A submission can be queued behind an earlier request at sign-out.
    // Keep event order and deduplication, but never block logout on a stalled network.
    let timeout;
    const limit=new Promise(resolve=>{timeout=setTimeout(resolve,1800)});
    const finish=async()=>{
      while(!closed&&(flight||queue.length))await flush();
    };
    try{await Promise.race([finish(),limit])}
    finally{
      clearTimeout(timeout);
      closed=true;
      queue.length=0;
    }
  }
  function enqueue(kind,fields){
    if(queue.length>=64){
      const discard=queue.findIndex(e=>!e.kind.endsWith('_submit'));
      queue.splice(Math.max(0,discard),1);
    }
    queue.push({kind,id:crypto.randomUUID(),...fields});
    schedule(150);
  }

  // Integrate only the visible, focused part of the last minute of activity.
  // Sample before changing state so focus, idle and question time never overlap.
  const foreground=()=>document.visibilityState==='visible'&&document.hasFocus();
  let visible=foreground(),last=performance.now(),millis=0,exam=null;
  let touched=visible&&navigator.userActivation?.hasBeenActive?last:-Infinity;
  function sample(){
    const now=performance.now();
    const elapsed=visible?Math.max(0,Math.min(now,touched+60000)-last):0;
    millis+=elapsed;
    if(exam?.active)exam.millis+=elapsed;
    last=now;
  }
  function interact(){
    sample();
    if(visible)touched=last;
  }
  function pulse(){
    sample();
    const seconds=Math.floor(millis/1000);
    if(seconds){
      millis-=seconds*1000;
      enqueue('pulse',{duration:Math.min(30,seconds)});
    }
  }
  function visibility(){
    pulse();
    visible=foreground();
    if(!visible)void flush();
  }
  const options={signal:listeners.signal,passive:true,capture:true};
  for(const type of ['pointerdown','keydown','wheel','touchmove'])document.addEventListener(type,interact,options);
  document.addEventListener('visibilitychange',visibility,options);
  window.addEventListener('focus',visibility,{signal:listeners.signal});
  window.addEventListener('blur',visibility,{signal:listeners.signal});
  const interval=setInterval(pulse,15000);

  function end(kind,score){
    if(!exam)return;
    const {fields,millis}=exam;
    exam=null;
    const practice=!fields.attempt;
    if(practice&&kind!=='submit')return;
    const event={...fields,duration:Math.min(86400,Math.floor(millis/1000))};
    if(kind==='submit'){
      if(!Number.isInteger(score)||score<0||score>100)return;
      event.score=score;
      enqueue(practice?'practice_submit':'exam_submit',event);
    }else enqueue(kind==='pause'?'exam_pause':'exam_abandon',event);
  }
  return function record(kind,{lesson,attempt,run,score,active}={}){
    if(closed||draining)return;
    sample();
    if(kind==='stop'||kind==='cancel'){
      listeners.abort();
      clearInterval(interval);
      clearTimeout(timer);
      if(kind==='stop'){
        draining=true;
        end('leave');
        pulse();
        return drain();
      }
      closed=true;
      queue.length=0;
      return;
    }
    if(kind==='panel'){if(exam)exam.active=active===true;return}
    if(['pause','leave','submit'].includes(kind)){end(kind,score);return}
    if(kind==='career'){enqueue('career',{});return}
    if(!Number.isSafeInteger(lesson)||lesson<1)return;
    if(['lesson','video','book'].includes(kind)){enqueue(kind,{lesson});return}
    if(!['exam_start','exam_resume','practice'].includes(kind)||typeof run!=='string'||
       !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(run))return;
    const fields={lesson,run};
    if(kind!=='practice'){
      if(!Number.isInteger(attempt)||attempt<1||attempt>3)return;
      fields.attempt=attempt;
    }
    exam={fields,millis:0,active:true};
    enqueue(kind,fields);
  };
}
