// Live classroom only. The browser receives an opaque challenge. Verification,
// enrollment and password changes are performed together by the server.
import {groupProof} from './group-proof.js';

const groups=new Map([['g2','Grupo 2'],['g3','Grupo 3'],['g4','Grupo 4'],['av','Avanzado']]);
const errors={
  invalid:'El código no coincide. Revisa los seis dígitos del último correo.',
  expired:'El código venció o ya se usó. Pide otro código para continuar.',
  wait:'Espera un minuto antes de pedir otro código.',
  limit:'Llegaste al límite de intentos. Solicita ayuda a tu profesor o vuelve más tarde.',
  unavailable:'No se pudo confirmar la operación. Revisa tu conexión e inténtalo de nuevo.',
  enrollment:'Pide al profesor que revise tu inscripción y el grupo de este correo.',
  password:'Elige una contraseña personal más larga y difícil de adivinar.',
  exists:'Este correo ya tiene cuenta. Usa «Entrar con mi correo» para abrir tu perfil.',
  owner:'Para recuperar una cuenta de administrador, abre el aula privada y elige «Olvidé mi contraseña».',
  email:'Revisa tu dirección de correo antes de continuar.',
  group:'Cierra esta ventana y vuelve a entrar con la contraseña de tu grupo.',
  blocked:'Consulta con tu profesor para reactivar tu acceso al aula.'
};

export function verificationForm({config,modal,modalBox,btn,course,signup,prefill,isGroupKey,active,enter,back}){
  if(signup&&!groups.has(course)){
    modalBox('Crea tu perfil desde tu grupo',`<div class="stack">
      <p>${course?'El registro en línea está disponible para los grupos 2, 3, 4 y Avanzado. Conservas el acceso a tu perfil local.':
        'Entra con la contraseña que te dio tu profesor. Dentro del grupo, pulsa «Crear perfil».'}</p>
      ${btn('close',course?'Volver al aula':'Usar contraseña del grupo','btn primary full')}
      ${btn('cloudLogin','Entrar con mi correo','textbtn full')}
    </div>`);
    modal.querySelector('[data-act=cloudLogin]').onclick=()=>back(prefill);
    return;
  }
  const purpose=signup?'signup':'recover';
  let email=prefill||'',alias='',password='',challenge='',resendAt=0;
  let ui,timer,request;
  const field=id=>ui.querySelector('#cloud'+id);
  const action=id=>ui.querySelector('[data-act=cloud'+id+']');
  const current=()=>ui.isConnected&&modal.open&&active();
  const clear=event=>{
    // The previous dialog's close event can arrive after a new one opened.
    if(event&&modal.open&&ui?.isConnected)return;
    clearTimeout(timer);request?.abort();
    password=challenge='';
    modal.removeEventListener('close',clear);
  };
  modal.addEventListener('close',clear);
  function showLogin(message=''){
    clear();
    back(email,message);
  }
  const heading=code=>`<div class="nf-steps">
      <div><strong>${signup?groups.get(course):'Recuperar acceso'}</strong>
        <span>Paso ${code?2:1} de 2</span></div>
      <div aria-hidden="true"><i></i><i class="${code?'nf-current':''}"></i></div>
    </div>`;
  const actions=label=>`<p class="error" role="alert"></p>
    <button type="submit" class="btn primary full">${label}</button>`;
  function draw(title,content){
    modalBox(title,`<form class="stack nf-signup" id="cloudForm">${content}
      ${btn('cloudLogin','Entrar con mi correo','textbtn full')}
    </form>`);
    ui=modal.querySelector('#cloudForm');
    action('Login').onclick=()=>showLogin();
    modal.scrollTop=0;
  }
  function warn(message,input){
    const alert=ui.querySelector('[role=alert]');
    alert.textContent=message;
    if(input){input.disabled=false;input.focus();input.select()}
    alert.scrollIntoView({block:'nearest'});
  }
  function details(){
    clearTimeout(timer);challenge=password='';
    draw(signup?'Crear perfil en línea':'Nueva contraseña',`
      ${heading(false)}
      <p class="sub">${signup?'Tu avance se guardará en tu cuenta. Tu profesor verá tu progreso, pero tus apuntes serán privados.':
        'Elige una contraseña nueva. Te enviaremos un código a tu correo para confirmar el cambio.'}</p>
      ${signup?'<div><label for="cloudAlias">Nombre o apodo</label><input id="cloudAlias" minlength="2" maxlength="28" autocomplete="nickname" required></div>':''}
      <div><label for="cloudEmail">Correo personal</label><input id="cloudEmail" type="email" autocapitalize="off" autocomplete="username" spellcheck="false" maxlength="254" required></div>
      <div><label for="cloudPassword">Contraseña ${signup?'personal':'nueva'} <small>· mínimo 10 caracteres</small></label>
        <input id="cloudPassword" type="password" minlength="10" maxlength="128" autocomplete="new-password" required></div>
      <div><label for="cloudRepeat">Repite la contraseña</label><input id="cloudRepeat" type="password" minlength="10" maxlength="128" autocomplete="new-password" required></div>
      <label class="reveal"><input type="checkbox" id="cloudShow">Mostrar contraseña</label>
      ${actions('Enviar código por correo')}`);
    field('Email').value=email;
    if(signup)field('Alias').value=alias;
    field('Show').onchange=()=>{
      for(const id of ['Password','Repeat'])field(id).type=field('Show').checked?'text':'password';
    };
    ui.onsubmit=e=>{
      e.preventDefault();
      if(request||!current())return;
      email=field('Email').value.trim().toLowerCase();
      alias=field('Alias')?.value.trim()||'';
      const value=field('Password').value;
      if(signup&&alias.length<2)return warn('Escribe tu nombre o apodo.',field('Alias'));
      if(value.trim().length<10)return warn('Elige una contraseña de al menos 10 caracteres, sin contar espacios al inicio o al final.',field('Password'));
      if(new TextEncoder().encode(value).length>72)return warn('Acorta la contraseña. Los símbolos y acentos pueden ocupar más espacio.',field('Password'));
      if(value!==field('Repeat').value)return warn('Las contraseñas no coinciden.',field('Repeat'));
      if(isGroupKey(value))return warn('Usa una contraseña distinta a la de tu grupo.',field('Password'));
      password=value;
      void submit(false);
    };
    field(signup?'Alias':'Email').focus({preventScroll:true});
  }
  function countdown(){
    clearTimeout(timer);
    if(!current()||!action('Resend'))return;
    const seconds=Math.ceil((resendAt-Date.now())/1000);
    action('Resend').disabled=!!request||seconds>0;
    action('Resend').textContent=seconds>0?'Reenviar en '+seconds+' s':'Reenviar código';
    if(seconds>0)timer=setTimeout(countdown,1000);
  }
  function verify(){
    draw('Confirma tu correo',`
      ${heading(true)}
      <div class="nf-sent" role="status">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>
        </svg>
        <p>Enviamos un código a <strong id="cloudRecipient"></strong></p>
      </div>
      <div><label for="cloudCode">Código de 6 dígitos</label>
        <input type="text" id="cloudCode" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required aria-describedby="cloudHint">
      </div>
      <p id="cloudHint" class="sub">Usa el código más reciente. Vence en 10 minutos. Si tarda, revisa la carpeta de spam.</p>
      ${actions(signup?'Confirmar y entrar':'Confirmar cambio')}
      <div class="nf-resend">${btn('cloudEdit','Corregir datos','textbtn')}${btn('cloudResend','Reenviar código','textbtn')}</div>`);
    field('Recipient').textContent=email;
    field('Code').oninput=e=>{e.target.value=e.target.value.replace(/\D/g,'')};
    action('Resend').onclick=()=>{if(Date.now()>=resendAt)void submit(false)};
    action('Edit').onclick=details;
    ui.onsubmit=e=>{e.preventDefault();void submit(true)};
    field('Code').focus({preventScroll:true});
    countdown();
  }
  async function submit(finish){
    if(request||!current())return;
    const panel=ui,primary=panel.querySelector('[type=submit]'),label=primary.textContent;
    const controller=request=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    panel.querySelector('[role=alert]').textContent='';
    panel.setAttribute('aria-busy','true');
    for(const item of panel.elements)item.disabled=true;
    primary.textContent=finish?'Confirmando…':'Enviando…';
    let created=false;
    try{
      const body=finish?{action:'finish',challenge,code:field('Code').value,password,alias}:
        {action:'start',purpose,email,group:course||null};
      if(!finish&&signup)body.groupProof=await groupProof(course);
      if(!current())return;
      const reply=await fetch(config.url+'/functions/v1/nf-classroom-access',{
        method:'POST',headers:{'Content-Type':'application/json',apikey:config.publishableKey},
        body:JSON.stringify(body),credentials:'omit',cache:'no-store',redirect:'error',
        referrerPolicy:'no-referrer',signal:controller.signal
      });
      const data=await reply.json();
      clearTimeout(timeout);
      if(!current())return;
      if(!reply.ok||data?.ok!==true){
        const code=data?.error;
        if(code==='wait'&&!finish)resendAt=Date.now()+60000;
        const text=code==='owner'&&signup?'La cuenta del profesor ya está registrada. Elige «Entrar con mi correo».':
          Object.hasOwn(errors,code)?errors[code]:errors.unavailable;
        return warn(!finish&&code==='invalid'?errors.email:text,finish&&code==='invalid'?field('Code'):null);
      }
      if(!finish){
        if(typeof data.challenge!=='string'||!data.challenge)return warn(errors.unavailable);
        challenge=data.challenge;
        resendAt=Date.now()+60000;
        return verify();
      }
      challenge='';
      if(!signup)return showLogin('Contraseña actualizada. Ya puedes entrar con tu nueva contraseña.');
      created=true;
      primary.textContent='Abriendo tu aula…';
      await enter(email,password,current);
    }catch(error){
      if(!current())return;
      if(created)return showLogin('Tu cuenta se creó. Entra con tu correo y tu contraseña para continuar.');
      warn(error?.message==='NF_GROUP'?errors.group:errors.unavailable);
    }finally{
      clearTimeout(timeout);request=null;
      if(created)password='';
      if(panel.isConnected){
        panel.removeAttribute('aria-busy');
        for(const item of panel.elements)item.disabled=false;
        primary.textContent=label;
      }
      countdown();
    }
  }
  details();
}
