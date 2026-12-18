// The server checks the live, verified owner on every call. The browser
// stores no roster, session identifiers, or grades outside the current view.
import {startActivity} from './activity-view.js?v=20261217act1';
const cities=['Dallas','Houston','Tulsa','Albuquerque','Phoenix','Los Ángeles','San Antonio','El Paso','Kansas City','Denver','Chicago','Memphis'];
const fmt=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'America/Matamoros'});
const stamp=value=>value&&Number.isFinite(Date.parse(value))?fmt.format(new Date(value)):'Sin actividad';
const norm=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const status=s=>!s.active?'off':s.registered?'on':'waiting';
const labels={all:'Todos',on:'Activos',waiting:'Pendientes',off:'Bajas'};
const singular={on:'Activo',waiting:'Pendiente',off:'Baja'};
const actionText={add:'Alta',move:'Cambio de grupo',suspend:'Baja',restore:'Reactivación'};
const glyph={
 activity:'M2 12h5l3-9 4 18 3-9h5',
 plus:'M12 5v14M5 12h14',refresh:'M20 11a8 8 0 1 0-1.5 6M20 5v6h-6',
 user:'M3 21v-2a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v2M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M19 7v6m-3-3h6',
 search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
 arrow:'m9 5 7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',
 check:'m5 12 4 4 10-10',time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 book:'M12 6c-3-2-7-2-10-1v13c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v13',
 truck:'M2 5h13v11H9m-5 0H2V5m13 4h4l3 4v3h-2m-5 0h1m-7 1a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0m12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2'
};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${glyph[k]}"/></svg>`;
const errText=err=>{
  const code=String(err?.message||'');
  const messages={
    NF_DUPLICATE:'Ese correo ya tiene una inscripción. Búscalo en Todos para revisar el grupo o reactivarlo.',
    NF_EMAIL:'Revisa la dirección de correo.',NF_NAME:'Escribe el nombre del alumno.',
    NF_GROUP:'Elige un grupo disponible distinto al actual.',
    NF_FORBIDDEN:'Tu cuenta no tiene permiso de administración.',
    NF_PROTECTED:'La cuenta de administración está protegida.',NF_NOT_FOUND:'Inscripción no disponible.',
    NF_CONFLICT:'La inscripción cambió en otra ventana. Cierra este cuadro y actualiza el padrón.',
    NF_SESSION:'La sesión terminó. Vuelve a iniciar sesión.'
  };
  return messages[code]||'No se pudo confirmar la operación. Actualiza el padrón antes de intentarlo de nuevo.';
};
const pct=(n,d)=>d?Math.round(100*n/d):0;
const badge=s=>`<span class="ad-tag ad-${status(s)}">${singular[status(s)]}</span>`;
const meter=(n,d)=>`<div class="ad-gauge"><span>${n} de ${d}</span><progress value="${n}" max="${d||1}" aria-label="Clases marcadas como estudiadas"></progress></div>`;
const fact=(label,value)=>`<div><span>${label}</span><b>${value??'—'}</b></div>`;
const button=(key,label,cls='btn outline',value='')=>`<button type="button" class="${cls}" data-ad="${key}" data-key="${value}">${label}</button>`;

export function startAdmin({node,owner,modal,modalBox,esc,active}){
  let groups=[],students=[],term='',filter='all',course='',sort='name',page=0,detail=null,tab='study',index=0;
  let stopActivity;
  let serial=0,submitting=false,message='',onlyExams=false;
  const size=12;
  const find=s=>node.querySelector(s);
  const groupName=id=>esc(groups.find(g=>g.id===id)?.name||id);
  const initials=name=>esc(name.trim().split(/\s+/).map(t=>[...t][0]).slice(0,2).join('').toUpperCase());
  const options=(chosen,omit)=>groups.filter(g=>g.id!==omit).map(g=>`<option value="${esc(g.id)}" ${chosen===g.id?'selected':''}>${esc(g.name)}</option>`).join('');
  const notice=()=>message?`<p class="ad-alert" role="status">${svg('check')}${esc(message)}</p>`:'';
  const wait=()=>{node.innerHTML='<p role="status" class="ad-empty">Consultando el aula…</p>'};
  const changeHash=hash=>history.replaceState(history.state,'',location.pathname+location.search+hash);
  function activity(){
    ++serial;
    changeHash('#actividad');
    stopActivity=startActivity({node,owner,active,esc,svg,groups,students,
      group:detail?'':course,email:detail?.student.email||'',
      showStudent:(email,catalog,roster)=>{
        groups=catalog;
        students=roster;
        void load(email);
        window.scrollTo(0,0);
      }});
  }
  async function load(email=''){
    if(stopActivity){
      stopActivity();
      stopActivity=null;
      changeHash('#alumnos');
    }
    const request=++serial;
    wait();
    try{
      const result=await owner.manage(email?'detail':'list',email?{email}:{});
      if(!active()||request!==serial)return;
      if(email){
        detail=result;index=0;tab='study';onlyExams=false;showDetail();
      }else{
        detail=null;students=result.students;groups=result.groups;showList();
      }
    }catch(e){
      if(!active()||request!==serial)return;
      node.innerHTML=`<section class="ad-empty"><p role="alert">${esc(errText(e))}</p>${button('list','Actualizar padrón')}</section>`;
    }
  }
  const intro=(title,subtitle,actions)=>`<section class="ad-head"><div><h1>${title}</h1><p>${subtitle}</p></div><div class="ad-actions">${actions}</div></section>`;
  function showList(){
    node.innerHTML=intro('Alumnos','Inscripciones y progreso de NorthFront.',
      button('activity',svg('activity')+'Actividad','btn solid')+
      button('list',svg('refresh')+'Actualizar')+button('add',svg('plus')+'Dar de alta','btn primary'))+notice()+
      `<div class="ad-segments" role="group" aria-label="Filtrar por estado">
      ${Object.keys(labels).map(k=>`<button type="button" data-ad="filter" data-key="${k}" aria-pressed="${k===filter}"><span>${labels[k]}</span><strong>${students.filter(s=>k==='all'||status(s)===k).length}</strong></button>`).join('')}</div>
      <section class="ad-board">
        <div class="ad-tools">
          <label class="ad-search">${svg('search')}<input type="search" aria-label="Buscar alumno" autocomplete="off" placeholder="Buscar por nombre o correo" value="${esc(term)}"></label>
          <select id="ad-group" aria-label="Grupo"><option value="">Todos los grupos</option>${options(course)}</select>
          <select id="ad-sort" aria-label="Ordenar por"><option value="name">Nombre A–Z</option><option value="last">Último guardado</option><option value="progress">Menor avance</option><option value="new">Altas recientes</option></select>
        </div>
        <div id="ad-rows"></div>
      </section>
      <p class="ad-foot">Una inscripción sigue pendiente hasta el primer acceso. Los alumnos pueden registrarse desde su grupo. El alta manual reserva su correo sin enviar invitaciones. La baja conserva el progreso.</p>`;
    find('#ad-sort').value=sort;
    find('input[type=search]').oninput=e=>{term=e.target.value;page=0;rows()};
    find('#ad-group').onchange=e=>{course=e.target.value;page=0;rows()};
    find('#ad-sort').onchange=e=>{sort=e.target.value;page=0;rows()};
    rows();
  }
  function rows(){
    const filtered=students.filter(s=>(filter==='all'||status(s)===filter)&&(!course||s.group===course)&&
       norm([s.name,s.email,s.alias].join(' ')).includes(norm(term)));
    const byName=(a,b)=>a.name.localeCompare(b.name,'es',{sensitivity:'base'});
    const sorter={name:byName,last:(a,b)=>(Date.parse(b.lastSave)||0)-(Date.parse(a.lastSave)||0),
      new:(a,b)=>Date.parse(b.enrolledAt)-Date.parse(a.enrolledAt),progress:(a,b)=>pct(a.studied,a.total)-pct(b.studied,b.total)};
    filtered.sort((a,b)=>sorter[sort](a,b)||byName(a,b));
    const total=filtered.length;
    page=Math.max(0,Math.min(page,Math.ceil(total/size)-1));
    const start=page*size,box=find('#ad-rows');
    if(!total){
      box.innerHTML=students.length?`<div class="ad-empty"><h2>No hay coincidencias</h2>${button('clear','Quitar filtros','textbtn')}</div>`:
      `<div class="ad-empty"><span class="ad-illustration">${svg('user')}</span><h2>Inscribe a tu primer alumno</h2><p>Necesitas su nombre, correo y grupo. El alumno elegirá su contraseña al registrarse.</p>
      <div class="ad-classes">${groups.map(g=>`<button data-ad="addGroup" data-key="${esc(g.id)}"><b>${esc(g.name)}</b><span>${g.count} ${g.count===1?'sesión':'sesiones'}</span>${svg('plus')}</button>`).join('')}</div></div>`;
      return;
    }
    box.innerHTML=`<div class="ad-line ad-caption"><span>Alumno</span><span>Grupo</span><span>Acceso</span><span>Estudiadas</span><span>Promedio</span><span>Último guardado</span></div>
      ${filtered.slice(start,start+size).map(s=>`<button type="button" class="ad-line ad-row" data-ad="detail" data-key="${students.indexOf(s)}">
        <span class="ad-person"><span class="ad-avatar">${initials(s.name)}</span><span><b>${esc(s.name)}</b><small>${esc(s.email)}</small></span></span>
        <span class="ad-class">${groupName(s.group)}</span>${badge(s)}
        <span class="ad-progress">${meter(s.studied,s.total)}</span>
        <span class="ad-avg">${s.average==null?'—':s.average+'/100'}<small>${s.exams} ${s.exams===1?'examen':'exámenes'}</small></span>
        <span class="ad-time${s.lastSave?' ad-saved':''}">${stamp(s.lastSave)}</span>${svg('arrow')}</button>`).join('')}
      <div class="ad-pages"><span role="status">${start+1}–${Math.min(total,start+size)} de ${total}</span>
      <div>${page?button('prev','Anterior','textbtn'):''}${total>start+size?button('next','Siguiente','textbtn'):''}</div></div>`;
  }
  function edit(action,chosen=''){
    const adding=action==='add',moving=action==='move',off=action==='suspend';
    const s=adding?null:detail.student;
    const title=adding?'Dar de alta':moving?'Cambiar de grupo':off?'Dar de baja':'Reactivar acceso';
    const fields=adding?`<div><label for="ad-name">Nombre del alumno</label><input id="ad-name" name="student" required minlength="2" maxlength="80" autocomplete="off"></div>
      <div><label for="ad-email">Correo del alumno</label><input id="ad-email" name="email" type="email" maxlength="254" autocomplete="off" autocapitalize="off" spellcheck="false" required></div>`:
      `<div class="ad-who"><strong>${esc(s.name)}</strong><br>${esc(s.email)}<br>${groupName(s.group)}</div>`;
    const help=adding?'El alumno deberá registrarse con este correo. Pídele que entre a su grupo y elija Crear perfil. El alta no envía correos.':
      moving?'Se cerrarán sus sesiones. Sus clases y el viaje pendiente quedan guardados en el grupo anterior. Conservará sus XP, monedas y compras.':
      off?'Se cerrarán sus sesiones y se bloqueará el acceso a su perfil. El acceso compartido del grupo seguirá disponible. Podrás reactivarlo sin perder su avance.':
      'Podrá volver a entrar en su grupo. Las sesiones cerradas seguirán cerradas.';
    modalBox(title,`<form id="ad-editor" class="stack">${fields}
      ${adding||moving?`<div><label for="ad-dest">${moving?'Nuevo grupo':'Grupo'}</label><select id="ad-dest" name="group" required><option value="">Elige un grupo</option>${options(chosen,s?.group)}</select></div>`:''}
      <p class="sub">${help}</p><p role="alert" class="error"></p>
      <div class="ad-actions"><button type="button" class="btn outline" data-act="close">Cancelar</button>
      <button type="submit" class="btn ${off?'ad-stop':'primary'}">${off?'Confirmar baja':moving?'Confirmar cambio':title}</button></div></form>`);
    const form=modal.querySelector('#ad-editor');
    const noClose=e=>e.preventDefault();
    form.onsubmit=async event=>{
      event.preventDefault();
      if(!active()||submitting)return;
      const fd=new FormData(form);
      const input=adding?{email:fd.get('email').trim().toLowerCase(),name:fd.get('student').trim(),group:fd.get('group')}:
        {email:s.email,version:s.version,...(moving?{group:fd.get('group')}:{})};
      submitting=true;form.dataset.adminBusy='';modal.addEventListener('cancel',noClose);
      const submit=form.querySelector('[type=submit]'),text=submit.textContent;
      submit.textContent='Guardando…';
      for(const f of modal.querySelectorAll('input,select,button'))f.disabled=true;
      try{
        const result=await owner.manage(action,input);
        if(!active()||!form.isConnected)return;
        modal.close();
        message=adding?`${result.name} · Alta en ${groups.find(g=>g.id===result.group)?.name}. Registro pendiente.`:
          moving?'Cambio de grupo guardado.':off?'Baja registrada. Su progreso se conserva.':'Acceso reactivado.';
        if(adding){filter='all';term=course='';page=0;sort='new'}
        await load(adding?'':s.email);
      }catch(error){if(form.isConnected)form.querySelector('[role=alert]').textContent=errText(error)}
      finally{
        submitting=false;modal.removeEventListener('cancel',noClose);
        delete form.dataset.adminBusy;submit.textContent=text;
        if(form.isConnected)for(const f of modal.querySelectorAll('input,select,button'))f.disabled=false;
      }
    };
    (form.querySelector('input,select')||form.querySelector('button'))?.focus();
  }
  function trip(t){
    return t?`<p class="ad-trip">${svg('truck')}Viaje a ${cities[t.route]||'otro destino'} · ${t.done} de ${t.count} paradas · ${t.errors} ${t.errors===1?'error':'errores'}</p>`:'';
  }
  function practice(c){
    const p=c.practice||{},facts=[];
    const add=(title,value,cap)=>{if(value!=null)facts.push(fact(title,value+' / '+cap))};
    if(c.id==='g3'){
      add('Reto DOT · paradas',p.dotDone,15);
      p.dotBest?.forEach((v,i)=>add('Tramo '+(i+1)+' · mejor',v,5));
    }else if(c.id==='av'){
      add('En ruta · mejor',p.advancedBest,12);add('En ruta · avance',p.advancedDone,12);
      add('Temas de clase · mejor',p.courseBest,12);add('Temas de clase · avance',p.courseDone,12);
      if(p.words?.mastered||p.words?.review)facts.push(fact('Palabras dominadas',p.words.mastered),fact('Por repasar',p.words.review));
    }else add('En ruta · mejor',p.route,6);
    for(const [n,v] of Object.entries(p.cabins||{}))add('Cabina · sesión '+n,v,['9','68'].includes(n)?3:4);
    return facts.length?`<h3>Prácticas</h3><div class="ad-facts">${facts.join('')}</div>`:'';
  }
  function study(){
    const c=detail.courses[index],all=c.lessons,tests=all.filter(l=>l.best!=null);
    const count=key=>all.filter(l=>l[key]).length;
    const avg=tests.length?Math.round(10*tests.reduce((a,b)=>a+b.best,0)/tests.length)/10:null;
    const filtered=onlyExams?all.filter(l=>l.best!=null||l.draft):all;
    return `<section class="ad-sheet"><div class="ad-subhead"><h2>Avance por grupo</h2><select aria-label="Historial por grupo" id="ad-course">
      ${detail.courses.map((x,i)=>`<option value="${i}" ${i===index?'selected':''}>${groupName(x.id)} · ${x.current?'Actual':'Anterior'}</option>`).join('')}</select></div>
      <p class="ad-small">${c.lastSave?'Último guardado · '+stamp(c.lastSave):'Sin actividad'}</p>
      <div class="ad-facts">${fact('Estudiadas',count('studied')+' / '+all.length)}${fact('Favoritas',count('favorite'))}${fact('Exámenes',tests.length)}${fact('Promedio',avg==null?'—':avg+'/100')}${fact('En curso',count('draft'))}${fact('Por repasar',all.reduce((a,l)=>a+l.review,0))}</div>
      ${trip(c.trip)}${practice(c)}
      <div class="ad-subhead"><h3>Sesiones y exámenes</h3>${button('exams',onlyExams?'Ver todas las sesiones':'Solo exámenes iniciados','textbtn')}</div>
      <p class="ad-small">El alumno marca las sesiones estudiadas. El promedio usa su mejor autoevaluación de cada examen. No incluye borradores.</p>
      <div class="ad-lessons">${filtered.map(l=>`<div class="ad-lesson">
        <span class="ad-num">${l.n}</span><span><strong>${esc(l.title)}</strong><small>${[l.studied?'Estudiada':l.visited?'Abierta':'Sin marcar',l.recent?'Última sesión':'',l.favorite?'Favorita':'',l.review?l.review+' por repasar':''].filter(Boolean).join(' · ')}</small></span>
        <span>${l.best==null?'':`<b>Mejor ${l.best}/100</b><small>Última ${l.latest??'—'} · ${l.attempts??0} de 3 intentos</small>`}${l.draft?'<strong>En curso</strong>':''}</span>
      </div>`).join('')||'<p class="ad-small">Sin exámenes iniciados en este grupo.</p>'}</div></section>`;
  }
  function career(){
    const c=detail.career;
    if(!c)return '<p class="ad-empty">Todavía no hay una partida guardada.</p>';
    return `<section class="ad-sheet"><h2>Modo carrera</h2><p class="ad-small">El saldo, las compras y la experiencia se conservan entre grupos.</p>
      <div class="ad-facts">${fact('Nivel',1+Math.floor(c.xp/100))}${fact('Experiencia',c.xp+' XP')}${fact('Esta semana',c.weekly+' XP')}${fact('Monedas',c.coins)}${fact('Viajes',c.trips)}${fact('Mejor racha',c.best)}${fact('Racha actual',c.streak)}${fact('Piezas dominadas',c.partsMastered+' / 29')}${fact('Compras',c.purchases)}</div>
      ${trip(detail.courses[0].trip)}<h3>Aciertos al primer intento</h3>
      <div class="ad-facts">${c.ability.map((a,i)=>fact(['Despacho','Bodega','Clase'][i],a.tries?a.hits+' / '+a.tries+' · '+pct(a.hits,a.tries)+'%':'Sin intentos')).join('')}</div>
      <h3>Entregas por destino</h3>${c.deliveries.map(r=>`<div class="ad-event"><strong>${cities[r.route]||'Ruta'}</strong><span>${r.attempts} ${r.attempts===1?'intento':'intentos'} · Mejor ${Number(r.score)}%</span><small>${stamp(r.at)}</small></div>`).join('')||'<p class="ad-small">Aún no ha completado entregas.</p>'}</section>`;
  }
  function historyView(){
    return `<section class="ad-sheet"><h2>Historial de inscripción</h2>${detail.history.map(h=>`<div class="ad-event"><strong>${actionText[h.action]}</strong><span>${h.action==='move'?groupName(h.from)+' a ':''}${groupName(h.to)}</span><small>${stamp(h.at)}</small></div>`).join('')||'<p class="ad-small">Sin movimientos registrados.</p>'}</section>`;
  }
  function showDetail(){
    const s=detail.student;
    node.innerHTML=button('list',svg('back')+'Volver a alumnos','textbtn')+notice()+
      intro(esc(s.name),esc(s.email)+(s.alias&&s.alias!==s.name?' · '+esc(s.alias):'')+' · '+groupName(s.group)+' '+badge(s),
        button('activity',svg('activity')+'Actividad','btn solid')+
        button('move','Cambiar de grupo')+button(s.active?'suspend':'restore',s.active?'Dar de baja':'Reactivar',s.active?'btn ad-danger':'btn primary'))+
      (!s.registered?'<p class="ad-small">El alumno aún no ha abierto su cuenta.</p>':'')+
      `<div class="ad-tabs" role="group" aria-label="Secciones del alumno">${[['study','book','Clases'],['career','truck','Carrera'],['history','history','Historial']].map(([k,icon,t])=>`<button data-ad="tab" data-key="${k}" aria-pressed="${tab===k}">${svg(icon)}${t}</button>`).join('')}</div>
      ${tab==='study'?study():tab==='career'?career():historyView()}`;
    if(find('#ad-course'))find('#ad-course').onchange=e=>{index=Number(e.target.value);onlyExams=false;showDetail()};
  }
  node.onclick=e=>{
    const b=e.target.closest('button[data-ad]');
    if(!b||submitting||!active())return;
    const {ad,key}=b.dataset;
    message='';
    switch(ad){
      case 'activity':activity();break;
      case 'list':void load();break;
      case 'detail':void load(students[Number(key)].email);break;
      case 'filter':filter=key;page=0;showList();break;
      case 'clear':filter='all';page=0;term=course='';showList();break;
      case 'prev':case 'next':page+=ad==='next'?1:-1;rows();find('.ad-board').scrollIntoView();break;
      case 'tab':tab=key;showDetail();break;
      case 'exams':onlyExams=!onlyExams;showDetail();break;
      case 'addGroup':edit('add',key);break;
      case 'add':edit('add',course);break;
      case 'move':case 'suspend':case 'restore':edit(ad);break;
    }
    if(['list','detail','activity'].includes(ad))window.scrollTo(0,0);
  };
  if(location.hash==='#actividad')activity();
  else void load();
}
