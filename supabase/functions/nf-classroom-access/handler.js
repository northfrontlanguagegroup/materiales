// This endpoint serves the unauthenticated signup/reset screens. The random
// binding never leaves the two trusted services. An Auth mutation is possible
// only after Google accepts the matching one-time mailbox code.
const site='https://northfrontlanguagegroup.github.io';
const cors={
  'Access-Control-Allow-Origin':site,'Vary':'Origin',
  'Access-Control-Allow-Headers':'content-type, apikey',
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Cache-Control':'no-store','Content-Type':'application/json; charset=utf-8',
  'X-Content-Type-Options':'nosniff'
};
const safeErrors=new Set(['group','email','wait','limit','invalid','expired','owner','exists','enrollment','blocked','password']);
const send=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:cors});
const fail=(error,status=400)=>send({ok:false,error:safeErrors.has(error)?error:'unavailable'},status);
const mailbox=/^[a-z0-9_+%'-][a-z0-9._+%'-]{0,63}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const uuid=/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
const string=value=>typeof value==='string'?value:'';

export function classroomHandler({db,mail,accounts,projectKey}){
  return async function serve(request){
    const origin=request.headers.get('origin');
    if(origin&&origin!==site)return fail('invalid',403);
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
    if(request.method!=='POST')return fail('invalid',405);
    // Public project identifier only. It cannot authorize any account change.
    if(!projectKey||request.headers.get('apikey')!==projectKey)return fail('invalid',401);
    if(!/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return fail('invalid',415);
    let input;
    try{
      if(Number(request.headers.get('content-length')||0)>4096)return fail('invalid',413);
      const text=await request.text();
      if(text.length>4096)return fail('invalid',413);
      input=JSON.parse(text);
      if(!input||typeof input!=='object'||Array.isArray(input))return fail('invalid');
    }catch{return fail('invalid')}
    try{
      if(input.action==='status'){
        // No email is sent. An empty command must be rejected by Apps Script.
        const [health,probe]=await Promise.all([db('status',{}),mail({})]);
        if(!health?.ok||health.groups!==4||probe?.ok!==false||probe.error!=='invalid')return fail('unavailable',503);
        return send({ok:true,groups:health.groups});
      }
      if(input.action==='start'){
        const {purpose}=input,email=string(input.email).trim().toLowerCase();
        if(!['signup','recover'].includes(purpose))return fail('invalid');
        if(email.length>254||email.includes('..')||email.includes('.@')||!mailbox.test(email))return fail('email');
        const data={email,purpose};
        if(purpose==='signup'){
          if(!['g2','g3','g4','av'].includes(input.group)||!/^[a-f0-9]{64}$/.test(string(input.groupProof)))return fail('group');
          Object.assign(data,{group:input.group,groupProof:input.groupProof});
        }
        const pending=await db('start',data);
        if(!pending.ok)return fail(pending.error);
        const {challenge,binding}=pending;
        try{
          const result=await mail({action:'send',purpose:purpose==='signup'?'link':'recover',email,binding});
          if(result?.ok===true)return send({ok:true,challenge});
          await db('cancel',{challenge,binding});
          return fail(result?.error==='invalid'?'email':result?.error);
        }catch{
          await db('cancel',{challenge,binding});
          return fail('unavailable',503);
        }
      }
      if(input.action!=='finish')return fail('invalid');
      const challenge=string(input.challenge), code=string(input.code), password=string(input.password);
      if(!uuid.test(challenge)||!/^\d{6}$/.test(code))return fail('invalid');
      if(password.trim().length<10||password.length>128||new TextEncoder().encode(password).length>72)return fail('password');
      const pending=await db('check',{challenge});
      if(!pending.ok)return fail(pending.error);
      const {binding,email,purpose}=pending;
      const alias=string(input.alias).trim();
      if(purpose==='signup'&&(alias.length<2||alias.length>28||/[\u0000-\u001f\u007f]/.test(alias)))return fail('invalid');
      const proof=await mail({action:'verify',purpose:purpose==='signup'?'link':'recover',email,binding,code});
      if(proof?.ok!==true||!/^[a-f0-9]{32}$/.test(string(proof.key)))return fail(proof?.error);
      const grant=await db('complete',{challenge,binding,alias});
      if(!grant.ok)return fail(grant.error);
      if(grant.email!==email||grant.purpose!==purpose)return fail('unavailable',503);
      let result;
      if(purpose==='signup'&&grant.group===pending.group){
        result=await accounts.createUser({email,password,email_confirm:true,user_metadata:{display_name:alias}});
      }else if(purpose==='recover'&&uuid.test(string(grant.userId))){
        const current=await accounts.getUserById(grant.userId);
        if(current.error||current.data?.user?.email?.toLowerCase()!==email||!current.data.user.email_confirmed_at)return fail('enrollment');
        result=await accounts.updateUserById(grant.userId,{password});
      }else return fail('enrollment');
      if(result?.error){
        if(['email_exists','user_already_exists'].includes(result.error.code))return fail('exists');
        if(['weak_password','same_password'].includes(result.error.code))return fail('password');
        return fail('unavailable',503);
      }
      if(!result?.data?.user?.id)return fail('unavailable',503);
      return send({ok:true});
    }catch{return fail('unavailable',503)}
  };
}
