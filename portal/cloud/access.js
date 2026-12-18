import {badge, accountPanel} from './profile.js';
import {config} from './config.js';
import {createCloudAuth} from './auth.js';
import {openAccount,explain} from './account.js?v=20261217act1';
import {verificationForm} from './signup.js';

// Mount alongside the existing group access. Disabled deployments never
// load the remote SDK, send student data or change the local vault.
export async function connect({modal,modalBox,btn,blank,accept,expire,isGroupKey,active}){
  if(!config)return null;
  const auth=await createCloudAuth(config);
  const live=config.live===true;
  let busy=false,resetting=false;
  auth.onLogout(expire);
  const quit=async()=>{
    busy=true;
    try{await auth.rpc('nf_close',{})}catch{}
    try{await auth.signOut()}catch{}finally{busy=false}
  };
  async function enter(user,remember,course,isCurrent){
    let account;
    try{
      account=await openAccount(auth,user,remember,course,blank,expire);
      if(!isCurrent())throw Error('NF_SESSION');
      await accept(account);
    }catch(error){account?.stop();await quit();throw error}
  }
  async function signIn(email,password,remember,course,current){
    if(!current()||busy)return;
    busy=true;
    try{
      const user=await auth.signIn(email,password,remember);
      if(!current()){await quit();return}
      await enter(user,remember,course,current);
    }finally{busy=false}
  }
  function form(mode='login',course=null,prefill='',message=''){
    if(busy)return;
    const signup=mode==='new',send=mode==='forgot',reset=mode==='reset',login=mode==='login';
    if(live&&(signup||send)){
      verificationForm({config,modal,modalBox,btn,course,signup,prefill,isGroupKey,active,
        enter:(email,password,current)=>signIn(email,password,false,course,current),
        back:(email,notice)=>form('login',course,email,notice)});
      return;
    }
    const label=signup?'Crear cuenta':send?'Enviar enlace':reset?'Cambiar contraseña':'Entrar con correo';
    const password=(id,name)=>`<div><label for="${id}">${name}</label><input id="${id}" type="password" autocomplete="${login?'current':'new'}-password" minlength="${login?1:10}" maxlength="128" required></div>`;
    modalBox(reset?'Elige otra contraseña':send?'Recuperar acceso':signup?'Crear cuenta en línea':'Mi cuenta NorthFront',`
      <form id="cloudForm" class="stack">
        ${message?'<p class="nf-status" role="status"></p>':reset?'':live?
          '<p class="sub">Usa tu correo y contraseña personal para continuar donde te quedaste.</p>':
          '<p class="sub">Usa el correo inscrito por tu profesor. Abre los enlaces en el mismo navegador.</p>'}
        ${signup?'<div><label for="cloudAlias">Nombre o apodo</label><input id="cloudAlias" minlength="2" maxlength="28" autocomplete="nickname" required></div>':''}
        ${reset?'':'<div><label for="cloudEmail">Correo</label><input type="email" id="cloudEmail" autocapitalize="off" spellcheck="false" autocomplete="username" maxlength="254" required></div>'}
        ${send?'':password('cloudPassword',login?'Contraseña personal':'Contraseña nueva · mínimo 10 caracteres')}
        ${signup||reset?password('cloudRepeat','Repite la contraseña'):''}
        ${signup?'<p class="tiny muted">Tu correo identifica tu cuenta, aunque alguien más tenga el mismo apodo. Guardaremos tus apuntes, exámenes y viajes. Usa una contraseña exclusiva.</p>':''}
        ${login?'<label class="reveal"><input id="cloudRemember" type="checkbox">Recordarme 30 días en mi teléfono personal</label>':''}
        ${send?'':'<label class="reveal"><input type="checkbox" id="cloudShow">Mostrar contraseña</label>'}
        <div class="error" role="alert"></div>
        <button class="btn primary full" type="submit">${label}</button>
        ${login?btn('cloudNew',live?'Crear perfil en línea':'Crear cuenta con correo','btn outline full')+btn('cloudForgot','Olvidé mi contraseña','textbtn'):reset?'':btn('cloudLogin','Ya tengo cuenta','textbtn')}
      </form>`);
    const ui=modal.querySelector('#cloudForm'),find=id=>ui.querySelector('#cloud'+id);
    if(!send)find('Show').onchange=()=>{
      for(const id of ['Password','Repeat'])if(find(id))find(id).type=find('Show').checked?'text':'password';
    };
    if(login){
      if(message)ui.querySelector('[role=status]').textContent=message;
      find('Email').value=prefill;
      findByAction('cloudNew').onclick=()=>form('new',course,find('Email').value);
      findByAction('cloudForgot').onclick=()=>form('forgot',course,find('Email').value);
      if(live){
        modal.scrollTop=0;
        find(prefill?'Password':'Email').focus({preventScroll:true});
      }
    }else if(!reset)findByAction('cloudLogin').onclick=()=>form('login',course);
    function findByAction(name){return ui.querySelector('[data-act="'+name+'"]')}
    ui.onsubmit=async event=>{
      event.preventDefault();
      if(busy)return;
      const email=find('Email')?.value.trim().toLowerCase(),pass=find('Password')?.value;
      const error=ui.querySelector('.error'),submit=ui.querySelector('[type=submit]');
      const current=()=>ui.isConnected&&modal.open&&active();
      error.textContent='';
      if(signup||reset){
        if(pass!==find('Repeat').value){error.textContent='Las contraseñas no coinciden.';return}
        if(isGroupKey(pass)){error.textContent='Elige una contraseña distinta a la del grupo.';return}
        if(signup&&find('Alias').value.trim().length<2){error.textContent='Escribe tu nombre o apodo.';return}
      }
      submit.disabled=true;submit.textContent='Un momento…';
      for(const element of ui.elements)element.disabled=true;
      try{
        if(login){
          await signIn(email,pass,find('Remember').checked,course,current);
          return;
        }
        busy=true;
        if(signup)await auth.signUp(email,pass,find('Alias').value.trim());
        if(send)await auth.requestReset(email);
        if(reset){await auth.changePassword(pass);resetting=false}
        if(!current())return;
        modalBox(reset?'Contraseña actualizada':'Revisa tu correo',`<div class="stack">
          <p>${reset?'Ya puedes entrar con tu contraseña nueva.':'Si tu correo está habilitado, recibirás un enlace de Supabase. Ábrelo en el navegador donde lo solicitaste. Si usas Gmail en el celular, elige Abrir en el navegador. Revisa también la carpeta de spam.'}</p>
          ${btn('cloudLogin','Volver al acceso','btn primary full')}</div>`);
        modal.querySelector('[data-act=cloudLogin]').onclick=()=>form('login',course);
      }catch(err){error.textContent=explain(err)}
      finally{
        busy=false;
        for(const element of ui.elements)element.disabled=false;
        submit.textContent=label;
      }
    };
  }
  document.addEventListener('visibilitychange',()=>{
    const show=modal.querySelector('#cloudShow');
    if(document.hidden&&show?.checked){show.checked=false;show.onchange()}
  });
  modal.addEventListener('close',()=>{
    if(resetting&&!busy){resetting=false;void auth.signOut().catch(()=>{})}
  });
  return {
    form,quit,badge,accountPanel,live,
    async resume(isCurrent){
      const result=await auth.resume();
      if(!result)return false;
      if(!isCurrent()){await quit();return false}
      if(result.recovery){resetting=true;form('reset');return true}
      await enter(result.user,result.remember,null,isCurrent);
      return true;
    }
  };
}
