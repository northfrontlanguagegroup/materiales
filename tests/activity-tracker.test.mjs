// node --test tests/activity-tracker.test.mjs
// All time, page events and account calls in this suite are simulated.
import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID,webcrypto} from 'node:crypto';
import {startTracker} from '../portal/cloud/activity-tracker.js';

function classroom(t){
  let now=0,next=0,focused=true;
  const timers=new Map();
  const doc=new EventTarget(),win=new EventTarget();
  doc.visibilityState='visible';
  doc.hasFocus=()=>focused;
  function schedule(fn,ms,repeat=false){
    timers.set(++next,{fn,ms,repeat,due:now+ms});
    return next;
  }
  const cancel=id=>timers.delete(id);
  const globals={
    crypto:webcrypto,performance:{now:()=>now},navigator:{},document:doc,window:win,
    setInterval:(fn,ms)=>schedule(fn,ms,true),setTimeout:schedule,clearInterval:cancel,clearTimeout:cancel
  };
  for(const [key,value] of Object.entries(globals)){
    const saved=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{value,configurable:true});
    t.after(()=>{if(saved)Object.defineProperty(globalThis,key,saved);else delete globalThis[key]});
  }
  async function advance(ms){
    const until=now+ms;
    for(;;){
      const timer=[...timers].sort((a,b)=>a[1].due-b[1].due)[0];
      if(!timer||timer[1].due>until)break;
      const [id,job]=timer;
      now=job.due;
      if(job.repeat)job.due+=job.ms;
      else timers.delete(id);
      await job.fn();
      await Promise.resolve();
    }
    now=until;
  }
  const account={cloud:true,admin:false,requests:[],events:[],failures:0,
    async activity(action,{items}){
      this.requests.push({action,items});
      if(this.failures>0){this.failures--;throw Error('Offline')}
      this.events.push(...items);
    }
  };
  return {
    account,timers,advance,
    focus(value){focused=value;win.dispatchEvent(new Event(value?'focus':'blur'))},
    show(value){doc.visibilityState=value?'visible':'hidden';doc.dispatchEvent(new Event('visibilitychange'))},
    touch(){doc.dispatchEvent(new Event('pointerdown'))}
  };
}

test('only signed-in online students participate. Only typed numeric fields and identifiers are sent',async t=>{
  const {account,advance,timers}=classroom(t);
  for(const owner of [{...account,cloud:false},{...account,admin:true},null,{}, {...account,admin:undefined}]){
    assert.equal(startTracker(owner),null);
  }
  assert.equal(timers.size,0);
  const record=startTracker(account);
  record('login');record('reward');record('logout');
  record('lesson',{lesson:'private'});record('video',{lesson:-1});
  record('exam_start',{lesson:1,attempt:1,run:'private'});
  record('exam_resume',{lesson:1,attempt:4,run:randomUUID()});
  record('submit',{score:100});
  for(const kind of ['lesson','book','video','career']){
    record(kind,{lesson:2,notes:'private',email:'private',url:'private',answers:['private']});
  }
  await advance(400);
  assert.deepEqual(account.events.map(({id,...fields})=>fields),[
    {kind:'lesson',lesson:2},{kind:'book',lesson:2},{kind:'video',lesson:2},{kind:'career'}
  ]);
  record('career');
  record('cancel');
  await advance(100000);
  assert.equal(account.events.length,4);
  assert.equal(timers.size,0);
});

test('estimated activity stops on blur, background, idle and sign-out. Exam time excludes the study tabs',async t=>{
  const {account,advance,timers,touch,show,focus}=classroom(t);
  const {events}=account;
  const seconds=()=>events.filter(e=>e.kind==='pulse').reduce((total,e)=>total+e.duration,0);
  const record=startTracker(account);
  await advance(120000);
  assert.equal(account.requests.length,0);
  const exam={lesson:4,attempt:1,run:randomUUID()};
  touch();record('exam_start',exam);
  await advance(10000);
  focus(false);show(false);
  await advance(180000);
  assert.equal(seconds(),10);
  show(true);await advance(10000);
  focus(true);await advance(14000);
  assert.equal(seconds(),10);
  touch();await advance(15100);
  record('panel',{active:false});await advance(20000);
  record('panel',{active:true});await advance(5000);
  record('pause');await advance(90000);
  assert.equal(seconds(),70);
  assert.equal(events.find(e=>e.kind==='exam_pause').duration,30);
  assert.ok(events.filter(e=>e.kind==='pulse').every(e=>e.duration>0&&e.duration<=30));
  touch();record('exam_resume',exam);await advance(3000);
  record('submit',{score:100});record('submit',{score:100});
  record('practice',{lesson:4,attempt:3,run:randomUUID()});record('submit',{score:20});
  await advance(500);
  const submissions=events.filter(e=>e.kind==='exam_submit');
  assert.equal(submissions.length,1);
  assert.equal(submissions[0].score,100);
  assert.equal(submissions[0].duration,3);
  assert.equal(submissions[0].run,exam.run);
  const practice=events.find(e=>e.kind==='practice_submit');
  assert.equal(practice.score,20);
  assert.ok(!('attempt' in practice));
  record('exam_start',{...exam,attempt:2,run:randomUUID()});
  record('stop');
  await advance(100);
  assert.equal(events.filter(e=>e.kind==='exam_abandon').length,1);
  const total=events.length;
  touch();await advance(90000);
  assert.equal(events.length,total);
  assert.equal(timers.size,0);
});

test('sign-out drains an exam submission behind an in-flight request in order',async t=>{
  const {account,show,timers}=classroom(t);
  const send=account.activity.bind(account);
  let release;
  const waiting=new Promise(resolve=>{release=resolve});
  account.activity=async(action,payload)=>{
    await waiting;
    return send(action,payload);
  };
  const record=startTracker(account);
  const run=randomUUID();
  record('exam_start',{lesson:2,attempt:1,run});
  show(false);
  for(let n=0;n<16;n++)record('lesson',{lesson:2});
  record('submit',{score:93});
  const done=record('stop');
  record('career');
  assert.equal(account.events.length,0);
  release();
  await done;
  assert.deepEqual(account.requests.map(r=>r.items.length),[1,16,1]);
  assert.equal(account.events[0].kind,'exam_start');
  assert.equal(account.events.at(-1).kind,'exam_submit');
  assert.equal(account.events.at(-1).score,93);
  assert.equal(account.events.at(-1).run,run);
  assert.equal(timers.size,0);
});

test('a stalled request cannot prevent sign-out or replay queued events later',async t=>{
  const {account,advance,show,timers}=classroom(t);
  let release,calls=0;
  account.activity=()=>{calls++;return new Promise(resolve=>{release=resolve})};
  const record=startTracker(account);
  record('lesson',{lesson:2});
  show(false);
  record('book',{lesson:2});
  const done=record('stop');
  await advance(2000);
  await done;
  release();
  await advance(5000);
  assert.equal(calls,1);
  assert.equal(timers.size,0);
});

test('batch limits, ordered delivery, stable retry IDs and queue bound',async t=>{
  const {account,advance}=classroom(t);
  const record=startTracker(account);
  const {requests,events}=account;
  account.failures=2;
  record('lesson',{lesson:1});
  await advance(8000);
  assert.equal(requests.length,3);
  assert.deepEqual(requests[0],requests[1]);
  assert.deepEqual(requests[1],requests[2]);
  assert.equal(events.length,1);
  for(let lesson=2;lesson<=101;lesson++)record('lesson',{lesson});
  await advance(2000);
  assert.equal(events.length,65);
  assert.ok(requests.every(r=>r.action==='track'&&r.items.length>0&&r.items.length<=16));
  assert.equal(new Set(events.map(e=>e.id)).size,events.length);
  assert.equal(events.at(-1).lesson,101);
  record('cancel');
});

test('a stale lesson rejected by the server cannot discard the rest of a batch',async t=>{
  const {account,advance}=classroom(t);
  const send=account.activity.bind(account);
  let rejected=0;
  account.activity=async(action,payload)=>{
    if(payload.items.some(e=>e.lesson===99)){
      rejected++;
      throw Error('NF_DATA');
    }
    return send(action,payload);
  };
  const record=startTracker(account);
  record('lesson',{lesson:1});
  record('book',{lesson:99});
  record('video',{lesson:2});
  record('career');
  await advance(10000);
  assert.deepEqual(account.events.map(e=>e.kind),['lesson','video','career']);
  assert.equal(rejected,3);
  record('cancel');
});
