// node --test tests/cloud-transfer.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import {openAccount} from '../portal/cloud/account.js';
import {prepareTransfer} from '../portal/cloud/local-transfer.js';

const email='ruta17@example.com';
const quiz=Array.from({length:18},(_,i)=>({q:'Q'+i,key:0,opts:['A','B','C','D']}));
const group={id:'g3',sessions:['one','two','three','four'].map(id=>({id,edition:'current',quiz}))};
const score=()=>({best:93,attempts:1,last:{edition:'current',correct:14,points:93,practice:false,
  answers:Array.from({length:15},(_,index)=>({index,answer:index===0?1:0}))}});
const blank=()=>({notes:{},results:{},drafts:{},done:[],stars:[],recent:''});
const source=()=>({...blank(),recoveryEmail:email,notes:{one:'¡Hola! 🚚'},results:{one:score()}});
const active=()=>true;
const fixture=(data=blank())=>({cloud:true,email,group:'g3',data,save:assert.fail});
const preview=(local,account)=>prepareTransfer({local,account,group});

test('the actual account saves only study data after consent, retaining online work',async t=>{
  const sent=[],user={id:'synthetic',email:email.toUpperCase()};
  const online={notes:{two:'From the other phone'},results:{two:score()},drafts:{three:{pos:2}},
    stars:['two'],done:['two'],recent:'three'};
  const auth={
    async rpc(name,params){
      if(name==='nf_open')return {group:group.id,userId:user.id,name:'Student',revision:9,data:online,
        expiresAt:new Date(Date.now()+3600000).toISOString()};
      if(name==='career_step'){
        assert.equal(params.p_action.type,'read');
        return {revision:4,career:{coins:10}};
      }
      assert.equal(name,'nf_save');
      sent.push(params);
      return params.p_revision+1;
    }
  };
  const account=await openAccount(auth,user,false,group.id,blank,assert.fail);
  t.after(()=>account.stop());
  account.email=user.email;
  const local=source();
  Object.assign(local,{name:'Another name',career:{coins:10000},drafts:{four:{pos:1}},
    done:['two','one','missing'],stars:['one','one','two'],recent:'four',positions:{one:90}});
  Object.assign(local.notes,{two:'Do not replace',missing:'Not enrolled'});
  Object.assign(local.results,{two:score(),three:score(),four:score()});
  local.results.one.last.detail=[{q:'Do not copy'}];
  local.results.one.last.answers[0].extra='Do not copy';
  const before=structuredClone(local),remoteBefore=structuredClone(account.data);
  const {commit,...counts}=preview(local,account);
  assert.deepEqual(counts,{notes:1,results:1,stars:1,done:1,skipped:9});
  assert.deepEqual(account.data,remoteBefore);
  assert.equal(sent.length,0);
  await commit(active);
  assert.deepEqual(local,before);
  assert.equal(sent.length,1);
  const expected=score();
  expected.last.detail=[{q:'Q0',answer:'B',solution:'A',note:''}];
  const study={notes:{one:'¡Hola! 🚚',two:'From the other phone'},results:{one:expected,two:score()},
    stars:['two','one'],done:['two','one'],recent:'three',drafts:{three:{pos:2}}};
  assert.deepEqual(sent[0],{p_revision:9,p_data:study});
  assert.deepEqual(account.data,{...study,name:'Student',career:{coins:10}});
  const next=preview(local,account);
  assert.equal(next.stars+next.done+next.notes+next.results,0);
  await next.commit(active);
  assert.equal(sent.length,1);
});

test('a verified local email, matching online identity and same course are required',()=>{
  for(const recoveryEmail of [null,'','other@example.com',{}]){
    assert.throws(()=>preview({...source(),recoveryEmail},fixture()),/mismo correo/);
  }
  assert.throws(()=>preview(source(),{...fixture(),email:undefined}),/mismo correo/);
  assert.throws(()=>preview(source(),{...fixture(),group:'other'}),/grupo/);
  assert.throws(()=>preview(source(),{...fixture(),cloud:false}),/grupo/);
});

test('skip old editions, malformed results, guests, unsupported notes and out-of-course keys',()=>{
  for(const change of [
    s=>s.last.edition='old',s=>s.last.practice=true,s=>s.student='Guest',s=>s.temporary=true,
    s=>s.last.answers.pop(),s=>s.last.answers[0].index=1,s=>s.last.answers[0].index=21,
    s=>s.last.answers[1].answer=4,s=>s.last.answers[0].answer=0,s=>s.last.answers[0]=null,
    s=>s.attempts=4,s=>s.attempts=0,s=>s.best=100,s=>s.best=90,s=>s.last.points=100
  ]){
    const local=source();
    change(local.results.one);
    assert.equal(preview(local,fixture()).results,0,change.toString());
  }
  const local=source();
  local.notes={one:'a'.repeat(1201),two:' ',three:'\u0000',four:'\ud800',constructor:'x',['__proto__']:'x'};
  assert.equal(preview(local,fixture()).notes,0);
  local.results.one.attempts=3;
  local.results.one.best=100;
  assert.equal(preview(local,fixture()).results,1);
});

test('cancellation, account change or a new online draft invalidate the preview',async()=>{
  const account=fixture(),plan=preview(source(),account);
  await assert.rejects(plan.commit(()=>false),/perfil/);
  account.email='other@example.com';
  await assert.rejects(plan.commit(active),/perfil/);
  account.email=email;
  account.data.drafts.one={pos:2};
  await assert.rejects(plan.commit(active),/perfil/);
  assert.deepEqual(account.data.notes,{});
});

test('failure never changes either notebook and repeated taps never send twice',async()=>{
  const local=source(),account=fixture();
  const before=structuredClone(local);
  let calls=0;
  account.save=async()=>{calls++;throw Error('NF_CONFLICT')};
  const plan=preview(local,account);
  await Promise.all([assert.rejects(plan.commit(active),/NF_CONFLICT/),assert.rejects(plan.commit(active),/perfil/)]);
  assert.equal(calls,1);
  assert.deepEqual(account.data,blank());
  assert.deepEqual(local,before);
});
