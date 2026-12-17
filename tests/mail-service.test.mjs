// node tests/mail-service.test.mjs. All addresses, services and messages are local fixtures.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHmac,randomUUID} from 'node:crypto';
import vm from 'node:vm';

const source=readFileSync('mail-service/Code.gs','utf8');
function mock(){
  const records=new Map(),messages=[];
  let held=false,now=Date.UTC(2026,11,17,23,59,45),post;
  const control={quota:100,blocked:false,down:false};
  const db={
    getProperty:k=>records.get(k)??null,
    getProperties:()=>Object.fromEntries(records),
    setProperty(k,v){assert.equal(held,true);assert.ok(v.length<9000);records.set(k,v)},
    setProperties(obj){for(const [k,v] of Object.entries(obj))this.setProperty(k,v)},
    deleteProperty:k=>records.delete(k)
  };
  const services={
    PropertiesService:{getScriptProperties:()=>db},
    LockService:{getScriptLock:()=>({
      tryLock(){assert.equal(held,false);return held=!control.blocked},
      hasLock:()=>held,releaseLock(){held=false}
    })},
    ContentService:{
      MimeType:{JSON:'application/json'},
      createTextOutput:text=>({setMimeType(mime){assert.equal(mime,'application/json');return text}})
    },
    Date:{now:()=>now},
    Utilities:{
      Charset:{UTF_8:'utf8'},getUuid:randomUUID,
      computeHmacSha256Signature(value,key,charset){
        const buf=createHmac('sha256',key).update(value,charset).digest();
        return Array.from(new Int8Array(buf));
      }
    },
    MailApp:{
      getRemainingDailyQuota:()=>control.quota,
      sendEmail(m){
        assert.equal(held,true);
        if(control.down)throw Error('Simulated outage');
        messages.push(m);control.quota--;
      }
    }
  };
  const deploy=()=>{post=vm.runInNewContext(source+'\ndoPost',{...services})};
  deploy();
  const raw=contents=>{
    const response=JSON.parse(post({postData:{contents}}));
    assert.equal(held,false);
    return response;
  };
  const request={action:'send',purpose:'link',binding:'0a'.repeat(16),email:'driver@example.test'};
  const call=overrides=>raw(JSON.stringify({...request,...overrides}));
  const pin=()=>messages.at(-1).body.match(/\b[0-9]{6}\b/)[0];
  const verify=(code=pin(),extra={})=>call({action:'verify',code,...extra});
  return {deploy,call,verify,raw,pin,records,messages,control,advance:ms=>{now+=ms}};
}
const fail=error=>({ok:false,error});
const ok={ok:true};
const m=mock();
for(const bad of ['','{','null','false','[]','x'.repeat(1025)])assert.deepEqual(m.raw(bad),fail('invalid'));
for(const bad of [
  {action:'other'},{purpose:'subscriber'},{binding:'A'.repeat(32)},{binding:[]},
  {email:'two@example.test,three@example.test'},{email:'name\r\nBcc: a@example.test'},
  {email:'bad@localhost'},{email:'a..b@example.test'},{email:'a@bad-.com'},
  {action:'verify',code:123456},{action:'verify',code:'12345'}
])assert.deepEqual(m.call(bad),fail('invalid'));
assert.equal(m.messages.length,0);
m.control.blocked=true;
assert.deepEqual(m.call(),fail('wait'));
m.control.blocked=false;m.control.down=true;
assert.deepEqual(m.call(),fail('unavailable'));
assert.equal(m.messages.length,0);
m.control.down=false;
assert.deepEqual(m.call({email:' Driver@Example.test ',subject:'inject',body:'inject',cc:'inject'}),ok);
assert.equal(m.messages.length,1);
const first=m.messages[0],pin=m.pin();
assert.equal(first.to,'driver@example.test');
assert.match(first.body,/10 minutos/);
assert.match(first.subject,/confirmar/);
assert.ok(!JSON.stringify(first).includes('inject'));
const stored=JSON.stringify([...m.records]);
assert.ok(!stored.includes('@')&&!stored.includes('"'+pin+'"'));
assert.deepEqual(m.call(),fail('wait'));
assert.deepEqual(m.verify(pin,{purpose:'recover'}),fail('expired'));
assert.deepEqual(m.verify(pin,{binding:'ab'.repeat(16)}),fail('expired'));
assert.deepEqual(m.verify(pin,{email:'other@example.test'}),fail('expired'));
const link=m.verify();
assert.ok(link.ok&&/^[a-f0-9]{32}$/.test(link.key));
assert.deepEqual(m.verify(pin),fail('expired'));
m.advance(60000);
m.deploy();
assert.deepEqual(m.call({purpose:'recover'}),ok);
assert.match(m.messages.at(-1).subject,/recuperar/);
const recover=m.verify(m.pin(),{purpose:'recover'});
assert.ok(recover.ok&&link.key===recover.key,'Key changed after deployment or across purposes');
assert.ok(!JSON.stringify([...m.records]).includes(link.key));
m.advance(60000);
const other={binding:'ab'.repeat(16)};
assert.deepEqual(m.call(other),ok);
const second=m.verify(m.pin(),other);
assert.ok(second.ok&&second.key!==link.key);
m.advance(60000);assert.deepEqual(m.call(),ok);
const wrong=m.pin()==='000000'?'000001':'000000';
for(let n=0;n<4;n++)assert.deepEqual(m.verify(wrong),fail('invalid'));
assert.deepEqual(m.verify(wrong),fail('limit'));
assert.deepEqual(m.verify(),fail('expired'));
m.advance(60000);assert.deepEqual(m.call(),ok);
m.advance(600000);assert.deepEqual(m.verify(),fail('expired'));
assert.deepEqual(m.call(),ok);
m.advance(60000);
assert.deepEqual(m.call(),fail('limit'));
assert.equal(m.messages.length,6);
m.advance(86400000);assert.deepEqual(m.call({email:'test@gmail.com'}),ok);
assert.deepEqual(m.call({email:'te.st+tag@googlemail.com'}),fail('wait'));
assert.equal([...m.records.keys()].filter(k=>k.startsWith('nfTo.')).length,1);
const q=mock();
q.control.quota=0;assert.deepEqual(q.call(),fail('limit'));
q.control.quota=1000;
for(let i=0;i<90;i++)assert.deepEqual(q.call({email:'test'+i+'@example.test'}),ok);
assert.deepEqual(q.call(),fail('limit'));
assert.equal(q.messages.length,90);
q.advance(86400001);assert.deepEqual(q.call(),ok);
console.log('MailApp mock passed. Delivery failure, privacy, binding, expiry, one-use codes, key continuity, lock and quotas verified.');
