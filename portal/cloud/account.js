// Only study data belongs in this snapshot. Verified trips and inventory
// have their own version, with individual commands handled by PostgreSQL.
const fields=['stars','done','recent','notes','positions','publications','results',
  'drafts','repairs','routeScore','cabinScores','g3Trip','advanced'];
const notebook=data=>Object.fromEntries(fields.filter(k=>data[k]!==undefined).map(k=>[k,data[k]]));
const problem=err=>String(err?.message||'');
export function explain(err){
  const msg=problem(err);
  if(msg.includes('NF_CATALOG'))return 'Tu grupo todavía no tiene clases publicadas en línea.';
  if(msg.includes('NF_PROFILE_CONFLICT'))return 'Tu perfil cambió en otro equipo. Vuelve a abrir Mi cuenta antes de editar.';
  if(msg.includes('NF_PROFILE'))return 'Revisa el nombre y el emblema de tu perfil.';
  if(/database error saving new user|email address not authorized|email_address_not_authorized/i.test(msg))
    return 'Revisa tu correo de inscripción o consulta con tu profesor.';
  if(/weak_password|password should|password must/i.test(msg))return 'Elige una contraseña más larga y difícil de adivinar.';
  if(msg.includes('NF_ENROLLMENT'))return 'Ese correo no tiene acceso a este grupo. Pide al profesor que revise tu inscripción.';
  if(msg.includes('NF_SESSION'))return 'Tu sesión terminó. Vuelve a entrar con tu correo.';
  if(msg.includes('NF_CONFLICT'))return 'Hay cambios en otro dispositivo. Copia tus apuntes pendientes y vuelve a entrar para recuperar la versión más reciente.';
  if(msg.includes('NF_DATA'))return 'No se pudo guardar el cuaderno. Revisa la extensión de tus apuntes.';
  if(/email_not_confirmed|not confirmed/i.test(msg))return 'Confirma tu correo antes de entrar.';
  if(/invalid login|credentials/i.test(msg))return 'Revisa tu correo y contraseña.';
  if(/rate limit|seconds/i.test(msg))return 'Espera un momento antes de volver a intentarlo.';
  if(/enlace/.test(msg))return 'Solicita un enlace nuevo y ábrelo en el mismo navegador.';
  return 'No se pudo confirmar la operación. Revisa tu conexión e inténtalo otra vez.';
}
export async function openAccount(auth,user,remember,requestedGroup,blank,onExpire){
  const open=await auth.rpc('nf_open',{p_alias:user.user_metadata?.display_name||'Operador',
    p_group:requestedGroup||null,p_remember:!!remember});
  if(open.userId!==user.id||!open.group||!Number.isSafeInteger(open.revision))throw Error('NF_SESSION');
  let revision=open.revision,careerRevision=0,closed=false,clock;
  let saves=Promise.resolve(),actions=Promise.resolve();
  const deadline=Date.parse(open.expiresAt);
  const data={...blank(),...notebook(open.data),name:open.name};
  if(!Number.isFinite(deadline)||deadline<=Date.now())throw Error('NF_SESSION');
  function ensure(){
    if(closed||Date.now()>=deadline)throw Error('NF_SESSION');
  }
  function schedule(){
    if(closed)return;
    if(Date.now()>=deadline)return onExpire();
    clock=setTimeout(schedule,Math.min(86400000,deadline-Date.now()));
  }
  async function request(name,params){
    ensure();
    try{
      const response=await auth.rpc(name,params);
      ensure();
      return response;
    }catch(err){
      if(!closed&&problem(err).includes('NF_SESSION'))onExpire();
      throw err;
    }
  }
  const account={
    cloud:true,group:open.group,data,remember,email:user.email,badge:open.badge??0,
    async classroom(){
      const materials=await request('nf_classroom',{});
      account.admin=materials?.isAdmin===true;
      return materials;
    },
    async activity(action,input={}){
      ensure();
      if(action!==(account.admin?'report':'track'))throw Error('NF_FORBIDDEN');
      return request('nf_activity',{p_action:action,p_input:input});
    },
    async manage(action,input={}){
      ensure();
      if(!account.admin)throw Error('NF_FORBIDDEN');
      return request('nf_admin',{p_action:action,p_input:input});
    },
    async settings(action='read',changes={}){
      const result=await request('nf_profile',{p_action:action,p_revision:changes.revision??null,
        p_alias:changes.name??null,p_badge:changes.badge??null});
      if(!Number.isSafeInteger(result?.revision)||!Number.isInteger(result.badge)||
         typeof result.name!=='string'||!Number.isInteger(result.others))throw Error('NF_PROFILE');
      data.name=result.name;account.badge=result.badge;
      return result;
    },
    stop(){closed=true;clearTimeout(clock)},
    save(state){
      const snapshot=structuredClone(notebook(state));
      const work=saves.then(async()=>{
        const next=await request('nf_save',{p_revision:revision,p_data:snapshot});
        if(next!==revision+1)throw Error('NF_CONFLICT');
        revision=next;
      });
      saves=work.catch(()=>{});
      return work.catch(err=>{throw new Error(explain(err))});
    },
    careerStep(action){
      const work=actions.then(async()=>{
        const result=await request('career_step',{p_revision:careerRevision,p_action:action});
        if(!Number.isSafeInteger(result?.revision)||!result.career)throw Error('missing career');
        careerRevision=result.revision;
        data.career=result.career;
        return result.career;
      });
      actions=work.catch(()=>{});
      return work;
    }
  };
  await account.careerStep({type:'read'});
  schedule();
  return account;
}
