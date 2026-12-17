import {explain} from './account.js';
import {prepareTransfer} from './local-transfer.js';

const emblems=[
  ['Tráiler','#244d75','M4 8h15v10H4z M19 12h5l3 4v5h-2m-5 0h-8m-5 0H4v-3 M12 21a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0 M25 21a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0'],
  ['Brújula','#0d665d','M26 15a11 11 0 1 1-22 0 11 11 0 1 1 22 0 M20 9l-3 8-8 4 4-8z'],
  ['Sierra','#7d402b','M3 23 13 6l6 11 3-6 6 12z M9 13l4 2 3-3'],
  ['Estrella','#704870','M15 4l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z'],
  ['Carretera','#404278','M4 25 11 5m15 20L19 5m-4 1v2m0 4v3m0 5v5'],
  ['Cactus','#356439','M12 25V7a3 3 0 0 1 6 0v18M8 25h14 M12 18H9a5 5 0 0 1-5-5v-3h4v3a1 1 0 0 0 1 1h3 M18 20h3a5 5 0 0 0 5-5v-3h-4v3a1 1 0 0 1-1 1h-3']
];
export function badge(index){
  const [,color,path]=emblems[index]||emblems[0];
  return `<svg class="nf-badge" aria-hidden="true" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="${color}"/><path transform="translate(5 5)" d="${path}" fill="none" stroke="#ffdc94" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const date=value=>new Intl.DateTimeFormat('es-MX',{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));

export async function accountPanel({modal,modalBox,btn,esc,group,owner,active,ready,openLocal,refresh,back,allowLocal}){
  const find=sel=>modal.querySelector(sel);
  const action=name=>find('[data-act="'+name+'"]');
  const title='Mi cuenta y dispositivos';
  const goBack=()=>{if(active()){refresh();back()}};
  modalBox(title,'<p role="status">Consultando tu cuenta…</p>');
  const loading=find('[role=status]');
  let info;
  try{info=await owner.settings()}catch(error){
    if(active()&&loading.isConnected)loading.textContent=explain(error);
    return;
  }
  if(!active()||!loading.isConnected)return;
  refresh();
  function show(message=''){
    modalBox(title,`<form id="nf-settings" class="stack">
      <div class="nf-id"><div>${badge(info.badge)}<span><small>${esc(group.nombre)} · Correo confirmado</small><strong>${esc(owner.email)}</strong></span></div>
      <small>Último guardado · ${esc(date(info.lastSave))}</small></div>
      <div><label for="nf-nickname">Nombre o apodo</label><input id="nf-nickname" autocomplete="nickname" value="${esc(info.name)}" required minlength="2" maxlength="28"></div>
      <fieldset class="nf-emblems"><legend>Emblema de operador</legend><div>
      ${emblems.map(([name],i)=>`<label><input type="radio" name="emblem" aria-label="${name}" value="${i}" ${info.badge===i?'checked':''}>${badge(i)}</label>`).join('')}
      </div></fieldset>
      <button class="btn primary full" type="submit">Guardar perfil</button>
      <p role="status" class="nf-status">${esc(message)}</p>
      <div class="nf-devices"><h3>Acceso al aula</h3>
      <p class="sub">${info.others?info.others===1?'Hay otra sesión abierta.':info.others+' sesiones abiertas en otros navegadores.':'Solo esta sesión está abierta.'}</p>
      ${info.others?btn('endOthers','Cerrar las demás sesiones','textbtn'):''}
      <p class="sub">Para cambiar tu contraseña, cierra sesión y elige «Olvidé mi contraseña».</p></div>
      ${allowLocal?btn('transfer','Copiar desde mi perfil local','btn outline full'):''}
      ${btn('profileBack','Volver a mi perfil','textbtn full')}
    </form>`);
    const form=find('#nf-settings');
    const status=find('[role=status]');
    action('profileBack').onclick=goBack;
    if(allowLocal)action('transfer').onclick=localForm;
    async function change(kind,values){
      if(!active()||!form.isConnected||form.hasAttribute('aria-busy'))return;
      form.setAttribute('aria-busy','true');
      for(const field of form.elements)field.disabled=true;
      status.textContent='Guardando…';
      try{
        info=await owner.settings(kind,values);
        if(!active()||!form.isConnected)return;
        refresh();
        show(kind==='edit'?'Perfil guardado en tu cuenta.':'Cerraste las otras sesiones del aula.');
      }catch(error){
        status.className='error';status.textContent=explain(error);
      }finally{
        form.removeAttribute('aria-busy');
        for(const field of form.elements)field.disabled=false;
      }
    }
    form.onsubmit=event=>{
      event.preventDefault();
      const name=find('#nf-nickname').value.trim();
      if(name.length<2){status.className='error';status.textContent='Escribe al menos dos caracteres.';return}
      void change('edit',{revision:info.revision,name,badge:Number(form.elements.emblem.value)});
    };
    if(info.others)action('endOthers').onclick=()=>{
      const button=action('endOthers');
      button.textContent='Confirmar cierre en otros equipos';
      button.onclick=()=>change('others');
    };
  }
  function localForm(){
    modalBox('Recuperar mis apuntes',`<form id="nf-copy" class="stack">
      <p>Abre el perfil guardado en este navegador. Debe tener el mismo correo verificado y pertenecer a ${esc(group.nombre)}.</p>
      <div><label for="nf-old-name">Alias local</label><input id="nf-old-name" autocomplete="off" minlength="2" maxlength="28" required></div>
      <div><label for="nf-old-password">Contraseña del perfil local</label><input id="nf-old-password" type="password" autocomplete="off" minlength="8" maxlength="128" required></div>
      <p class="error" role="alert"></p>
      <button type="submit" class="btn primary">Revisar lo que puedo copiar</button>
    </form>`);
    const form=find('#nf-copy'),error=find('[role=alert]'),submit=find('[type=submit]');
    form.onsubmit=async event=>{
      event.preventDefault();
      if(submit.disabled)return;
      submit.disabled=true;
      try{
        if(!ready())throw Error('Espera a que termine de guardarse tu avance.');
        const local=await openLocal(find('#nf-old-name').value,find('#nf-old-password').value);
        if(!active()||!form.isConnected)return;
        find('#nf-old-password').value='';
        preview(prepareTransfer({local:local.data,account:owner,group}));
      }catch(e){error.textContent=e.message}
      finally{submit.disabled=false}
    };
  }
  function preview(plan){
    const count=plan.notes+plan.results+plan.done+plan.stars;
    modalBox('Revisa la copia',`<section id="nf-copy-check" class="stack">
      <p>Apuntes · ${plan.notes}<br>Exámenes · ${plan.results}<br>Guardadas · ${plan.stars}<br>Estudiadas · ${plan.done}</p>
      <p class="sub">Se conservan los intentos usados de cada examen (máximo 3). No se copian viajes, monedas, compras ni borradores.</p>
      <p class="sub">Tu perfil local queda intacto. Se omiten ${plan.skipped} registros repetidos o incompatibles.</p>
      <p class="error" role="alert"></p>
      ${count?btn('confirmCopy','Copiar a mi cuenta','btn primary full'):'<p>No hay datos nuevos para copiar.</p>'}
      ${btn('copyBack','Volver a mi perfil','textbtn full')}
    </section>`);
    action('copyBack').onclick=goBack;
    if(!count)return;
    const panel=find('#nf-copy-check'),error=find('[role=alert]');
    action('confirmCopy').onclick=async()=>{
      const block=e=>e.preventDefault();
      const valid=()=>active()&&ready()&&panel.isConnected;
      if(!valid()){error.textContent='Vuelve a revisar la copia cuando termine el guardado.';return}
      modal.addEventListener('cancel',block);
      panel.dataset.copying='1';
      for(const button of modal.querySelectorAll('button'))button.disabled=true;
      try{
        await plan.commit(valid);
        if(active()&&panel.isConnected){refresh();modalBox('Copia guardada','<p>Tus datos ya están en tu cuenta. El perfil local se conservó.</p>')}
      }catch(e){error.textContent=e.message;action('confirmCopy')?.remove()}
      finally{
        modal.removeEventListener('cancel',block);
        delete panel.dataset.copying;
        if(panel.isConnected)for(const button of modal.querySelectorAll('button'))button.disabled=false;
      }
    };
  }
  show();
}
