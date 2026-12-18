// Reports and filters live only for the lifetime of this administrator view.
const timeZone='America/Matamoros';
const dateFormat=options=>new Intl.DateTimeFormat('es-MX',{timeZone,...options});
const dayFormat=dateFormat({year:'numeric',month:'2-digit',day:'2-digit'});
const shortDate=dateFormat({day:'numeric',month:'short',year:'numeric'});
const clock=dateFormat({hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
const valid=value=>value&&Number.isFinite(Date.parse(value));
const stamp=value=>valid(value)?shortDate.format(new Date(value))+' · '+clock.format(new Date(value)):'Sin registro';
const day=86400000;
const dayKey=value=>{
  const parts=dayFormat.formatToParts(new Date(value));
  const get=k=>parts.find(p=>p.type===k).value;
  return get('year')+'-'+get('month')+'-'+get('day');
};
// Calendar arithmetic on dates, not local timestamps. DST days can span 23 or 25 hours.
function periodDates(period,today){
  const weekday=new Date(today).getUTCDay();
  const daysBack={today:0,7:6,30:29,week:(weekday+6)%7,month:Number(today.slice(-2))-1};
  return {from:new Date(Date.parse(today)-daysBack[period]*day).toISOString().slice(0,10),to:today};
}
const calendar=key=>shortDate.format(new Date(key+'T12:00Z'));
const duration=seconds=>{
  const hours=Math.floor(seconds/3600),mins=Math.floor(seconds/60)%60;
  if(hours)return hours+' h '+mins+' min';
  return mins?mins+' min':(seconds||0)+' s';
};
const score=n=>n==null?'—':Number(n).toLocaleString('es-MX',{maximumFractionDigits:1})+'/100';
const events={
  login:'Entró al aula',logout:'Cerró sesión',lesson:'Abrió una sesión',video:'Abrió un video',
  book:'Abrió el material',exam_start:'Inició un examen',exam_resume:'Retomó un examen',
  exam_pause:'Pausó el examen',exam_abandon:'Salió del examen sin entregar',exam_submit:'Entregó el examen',
  practice:'Abrió una práctica',practice_submit:'Terminó una práctica',career:'Entró al modo carrera',reward:'Recibió una recompensa'
};
const ranks={logins:'Más accesos',days:'Más días activos',seconds:'Mayor tiempo activo',exams:'Más exámenes entregados',lastSeen:'Actividad más reciente'};
const byName=(a,b)=>a.name.localeCompare(b.name,'es',{sensitivity:'base'})||a.email.localeCompare(b.email);
const rankSize=8;
const last=s=>Date.parse(s.lastSeen)||0;
const tally=(rows,field)=>rows.reduce((total,s)=>total+Number(s[field]||0),0);
const aggScore=rows=>{
  const graded=rows.filter(s=>s.average!=null);
  const n=tally(graded,'exams');
  return n?graded.reduce((sum,s)=>sum+s.exams*s.average,0)/n:null;
};
const chart=(value,max)=>`<progress aria-hidden="true" value="${Number(value)}" max="${Number(max)||1}"></progress>`;

export function startActivity({node,owner,active,esc,svg,groups,students,group,email,showStudent}){
  let roster=students.slice(),data=null,period='7',custom=null,rankPage=0,mode='students',cursors=[null];
  const rendered={};
  let timer,stopped=false,paused=false,run=0,pending=false,clockOffset=0,lastUpdate='',query=null;
  const options=items=>Object.entries(items).map(([value,label])=>`<option value="${esc(value)}">${esc(label)}</option>`).join('');
  const metric=(label,value)=>`<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`;
  const groupName=id=>esc(groups.find(g=>g.id===id)?.name||id);
  const here=()=>!stopped&&active()&&root.isConnected;
  const today=()=>dayKey(Date.now()+clockOffset);
  const selectedDates=()=>custom||periodDates(period,today());
  const focusView=()=>{window.scrollTo(0,0);node.focus({preventScroll:true})};
  node.innerHTML=`<div id="nf-activity">
    <div class="av-nav"><button type="button" class="textbtn" data-ad="list">${svg('back')}Volver a alumnos</button>
    <button type="button" class="textbtn" id="av-profile" aria-label="Ver ficha del alumno" hidden>Ver ficha ${svg('arrow')}</button>
    <button type="button" class="textbtn" id="av-jump" hidden>${svg('time')}Cronología</button></div>
    <section class="ad-head">
      <div><h1>Actividad</h1><p id="av-status" role="status">Consultando el aula…</p></div>
      <div class="ad-actions"><button type="button" id="av-live" class="textbtn">Pausar actualización</button>
      <button type="button" class="btn outline" id="av-refresh">${svg('refresh')}Actualizar</button></div>
    </section>
    <div class="av-filters">
      <label>Grupo<select id="av-group"></select></label>
      <label>Alumno<select id="av-student"></select></label>
      <label>Periodo<select id="av-period">
        <option value="today">Hoy</option><option value="7" selected>Últimos 7 días</option><option value="30">Últimos 30 días</option>
        <option value="week">Esta semana</option><option value="month">Este mes</option><option value="custom">Personalizado</option>
      </select></label>
      <form id="av-range" hidden>
        <label>Desde<input type="date" id="av-from" required></label><label>Hasta<input type="date" id="av-to" required></label>
        <button type="submit" class="btn solid" id="av-apply">Aplicar fechas</button>
        <p id="av-validation" class="ad-small" role="alert"></p>
      </form>
    </div>
    <p id="av-notice" role="alert" hidden></p>
    <div id="av-report" hidden>
      <div id="av-overview"></div>
      <section id="av-analysis" class="ad-board">
        <div class="av-tabs" role="group" aria-label="Informes">
          <button type="button" data-av="students">Alumnos</button>
          <button type="button" data-av="groups">Grupos</button>
          <button type="button" data-av="alerts">Inactivos <span id="av-count"></span></button>
        </div>
        <div class="av-tools">
          <h2 id="av-heading">Actividad por alumno</h2>
          <label id="av-sort">Ordenar por<select id="av-rank">${options(ranks)}</select></label>
          <label id="av-limit" hidden>Sin actividad durante<select id="av-days">
            ${[1,3,7,14,30,60,90].map(n=>`<option value="${n}" ${n===7?'selected':''}>${n} ${n===1?'día':'días'} o más</option>`).join('')}
          </select></label>
        </div>
        <p id="av-context" class="ad-small"></p>
        <div id="av-comparison" hidden></div><div id="av-ranking"></div>
        <div id="av-pages" class="ad-pages">
          <span id="av-page"></span><div><button type="button" class="textbtn" data-av="prev">Anterior</button>
          <button type="button" class="textbtn" data-av="next">Siguiente</button></div>
        </div>
      </section>
      <section class="ad-board av-history" tabindex="-1">
        <div class="av-tools"><h2>Cronología</h2><span class="ad-small">Hora de Matamoros · Más reciente primero</span></div>
        <div id="av-events"></div>
        <div id="av-paging" class="ad-pages">
          <button class="textbtn" type="button" data-av="latest">Al inicio</button>
          <div><button class="textbtn" type="button" data-av="newer">Más recientes</button>
          <button class="textbtn" type="button" data-av="more">Anteriores</button></div>
        </div>
      </section>
      <footer class="ad-foot">
        <p id="av-since"></p>
        <p>El tiempo activo es una estimación. Abrir un material no acredita que se haya estudiado. Las calificaciones son autoevaluaciones.</p>
        <p>Solo para administración. El registro de actividad no muestra contraseñas ni respuestas de los alumnos.</p>
      </footer>
    </div>
  </div>`;
  const root=node.querySelector('#nf-activity');
  const find=id=>root.querySelector('#av-'+id);
  const action=key=>root.querySelector('[data-av="'+key+'"]');
  function refreshOptions(){
    const participants=new Set(data?.students.map(s=>s.email));
    const choices=roster.filter(s=>!group||s.group===group||s.email===email||participants.has(s.email));
    const fill=(id,placeholder,list,selected)=>{
      const select=find(id);
      const html='<option value="">'+placeholder+'</option>'+list.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('');
      if(rendered[id]!==html)select.innerHTML=rendered[id]=html;
      if(select.value!==selected)select.value=selected;
    };
    fill('group','Todos',groups.map(g=>[g.id,g.name]),group);
    fill('student','Todos los alumnos',choices.sort(byName).map(s=>[s.email,s.name+' · '+s.email]),email);
    find('profile').hidden=!email;
    find('jump').hidden=!!email||!data;
  }
  function status(state,text){
    const status=find('status');
    status.dataset.state=state;
    status.textContent=text+(lastUpdate?' · Actualizado a las '+lastUpdate:'');
  }
  function notice(message=''){
    find('notice').hidden=!message;
    find('notice').textContent=message;
  }
  function renderOverview(){
    const list=data.students;
    const {from,to}=query;
    const range=from===to?calendar(from):calendar(from)+' – '+calendar(to);
    const student=email&&list.find(s=>s.email===email);
    const current=!email&&group&&data.comparison.find(s=>s.group===group);
    const title=email?esc(student?.name||email):group?groupName(group):'Todos los grupos';
    const online=current?current.online:list.filter(s=>s.online&&s.active).length;
    const count=key=>tally(list,key);
    const extra=student?`<p>Grupo actual · ${groupName(student.group)} · ${student.active?student.registered?'Perfil activo':'Registro pendiente':'Baja'}</p>
      <p>Último acceso · ${stamp(student.lastLogin)}<br>Última actividad · ${stamp(student.lastSeen)}</p>`:'';
    const summary=student?(online?'En línea':'Sin señal reciente'):online+' en línea';
    const hasRecords=list.some(s=>s.days||s.logins||s.seconds||s.exams)||data.events.length;
    const warning=!hasRecords?(list.length?'Sin actividad registrada en este periodo.':'No hay alumnos con estos filtros.'):'';
    update('overview',`<section class="av-summary">
      <div class="av-title"><div><h2>${title}</h2><p>${range}${email&&group?' · '+groupName(group):''}</p>${extra}</div>
      <span class="av-presence${online?' av-online':''}">${summary}</span></div>
      <dl class="av-main">${metric('Accesos',count('logins'))}
        ${student?metric('Días activos',student.days):metric('Alumnos con actividad',list.filter(s=>s.days>0).length)}
        ${metric('Tiempo activo est.',duration(count('seconds')))}${metric('Exámenes entregados',count('exams'))}
        ${metric('Promedio',score(current?current.average:aggScore(list)))}</dl>
      <dl class="av-stats">${metric('Clases abiertas',count('classes'))}${metric('Materiales',count('books'))}
        ${metric('Exámenes iniciados',count('started'))}${metric('Pausas',count('paused'))}${metric('Salidas sin entregar',count('abandoned'))}
        ${metric('Prácticas',count('practice'))}${metric('Modo carrera',count('career'))}</dl>
      </section>${warning?`<p class="av-warning">${warning}</p>`:''}`);
    find('analysis').hidden=!!email;
    find('since').textContent=valid(data.since)?'Medición desde el '+stamp(data.since)+'. Puede haber accesos históricos anteriores.':'';
  }
  // Replace only changing sections. Keep the same row focused even when the ranking changes.
  function update(id,html){
    const box=find(id);
    if(rendered[id]===html)return;
    const focus=box.contains(document.activeElement)?document.activeElement.dataset.key:null;
    box.innerHTML=rendered[id]=html;
    if(focus!=null){
      const row=Array.from(box.querySelectorAll('[data-key]')).find(b=>b.dataset.key===focus);
      (row||action(mode)).focus({preventScroll:true});
    }
  }
  function renderAnalysis(){
    if(email||!data)return;
    const compare=mode==='groups',alerts=mode==='alerts';
    const days=Number(find('days').value),threshold=Date.parse(data.now)-days*day;
    const coverage=Date.parse(data.since)<=threshold;
    const inactive=data.students.filter(s=>s.registered&&s.active&&!s.online&&(!group||s.group===group)&&
      (last(s)?last(s)<=threshold:coverage));
    const rank=find('rank').value;
    for(const key of ['students','groups','alerts'])action(key).setAttribute('aria-pressed',String(mode===key));
    find('count').textContent=inactive.length;
    find('sort').hidden=compare||alerts;
    find('limit').hidden=!alerts;
    find('heading').textContent=compare?'Comparación de grupos':alerts?'Alumnos inactivos':'Actividad por alumno';
    find('context').textContent=compare?'Todos los grupos en el periodo elegido. Selecciona un grupo para ver a sus alumnos.':
      alerts?'Perfiles activos y registrados. Se toma la última actividad conocida, sin limitarla al periodo seleccionado.'+
        (coverage?'':' El historial aún no cubre todo el intervalo. Se omiten perfiles sin registros.'):
      'Selecciona un alumno para ver su cronología. La última actividad y la conexión actual se muestran al día de hoy.';
    find('comparison').hidden=!compare;
    find('ranking').hidden=compare;
    if(compare){
      find('pages').hidden=true;
      const maximum=Math.max(1,...data.comparison.map(s=>s.logins));
      update('comparison',`<div class="av-grid">${data.comparison.map(s=>`
        <button type="button" data-av="group" data-key="${esc(s.group)}" aria-pressed="${s.group===group}">
          <span class="av-cardtitle"><b>${groupName(s.group)}</b>${svg('arrow')}</span>
          <span class="av-hint">${Number(s.students)} alumnos · ${Number(s.online)} en línea</span>
          <span class="av-volume">${Number(s.logins)} accesos</span>${chart(s.logins,maximum)}
          <span class="av-pairs">${[
            ['Con actividad',s.participants],['Tiempo activo est.',duration(s.seconds)],['Exámenes',s.exams],
            ['Promedio',score(s.average)],['Clases',s.classes],['Materiales',s.books],['Prácticas',s.practice],['Carrera',s.career]
          ].map(([label,value])=>`<span>${label}<b>${esc(value)}</b></span>`).join('')}</span>
        </button>`).join('')||'<p>Sin grupos disponibles.</p>'}</div>`);
      return;
    }
    const rows=alerts?inactive:[...data.students];
    const measure=s=>rank==='lastSeen'?last(s):s[rank];
    rows.sort((a,b)=>(alerts?last(a)-last(b):measure(b)-measure(a))||byName(a,b));
    rankPage=Math.max(0,Math.min(rankPage,Math.ceil(rows.length/rankSize)-1));
    const first=rankPage*rankSize;
    find('pages').hidden=rows.length<=rankSize;
    action('prev').disabled=!rankPage;
    action('next').disabled=first+rankSize>=rows.length;
    find('page').textContent=(first+1)+'–'+Math.min(rows.length,first+rankSize)+' de '+rows.length;
    const fields={logins:'Accesos',days:'Días',seconds:'Tiempo est.',exams:'Exámenes',average:'Promedio'};
    const body=rows.slice(first,first+rankSize).map((s,i)=>{
      const elapsed=last(s)?Math.floor((Date.parse(data.now)-last(s))/day):null;
      const stats=Object.entries(fields).map(([key,label])=>`<span class="${rank===key?'av-highlight':''}">
        <span class="av-th">${label}</span>${esc(key==='average'?score(s.average):key==='seconds'?duration(s.seconds):s[key])}</span>`).join('');
      const hint=!s.active?'Baja':!s.registered?'Pendiente':s.online?'En línea':'';
      return `<button type="button" class="av-row" data-av="student" data-key="${esc(s.email)}">
        <span class="av-index">${first+i+1}</span>
        <span class="av-person"><b>${esc(s.name)}</b><small>${group&&s.group!==group?'Ahora en ':''}${groupName(s.group)}${hint?' · '+hint:''}</small></span>
        ${alerts?`<span class="av-inactive">${elapsed==null?'Sin registros':elapsed+' días sin actividad'}</span>`:stats}
        <span class="av-last"><span class="av-th">Última actividad</span>${stamp(s.lastSeen)}</span>${svg('arrow')}
      </button>`;
    }).join('');
    const empty=alerts?'No se detectaron alumnos inactivos con este criterio.':'Sin alumnos para mostrar.';
    update('ranking',body?`<div class="av-table${alerts?' av-alerts':''}"><div class="av-row av-caption" aria-hidden="true">
      <span>#</span><span>Alumno</span>${alerts?'<span>Inactividad</span>':Object.values(fields).map(t=>`<span>${t}</span>`).join('')}
      <span>Última actividad</span></div>${body}</div>`:`<p class="av-blank">${empty}</p>`);
  }
  function renderEvents(){
    const list=data.events.map(e=>{
      const exam=e.kind.startsWith('exam_');
      const detail=[e.lesson!=null?'Sesión '+Number(e.lesson):'',e.title?esc(e.title):'',
        e.attempt!=null?'Intento '+Number(e.attempt):'',e.duration!=null?duration(e.duration)+' activos':'',
        e.enriched?'Acceso histórico':''].filter(Boolean).join(' · ');
      return `<li data-event="${Number(e.id)}">
        <time datetime="${esc(e.at)}">${stamp(e.at)}</time>
        <span class="av-who">${email?'':`<b>${esc(e.name)}</b>`}<small>${groupName(e.group)}</small></span>
        <span class="av-action${exam?' av-exam':''}"><b>${Object.hasOwn(events,e.kind)?events[e.kind]:'Actividad en el aula'}</b>${detail?`<small>${detail}</small>`:''}</span>
        <span>${e.score==null?'':`<b class="ad-tag ad-on">${score(e.score)}</b>`}</span>
      </li>`;
    }).join('');
    update('events',list?'<ol>'+list+'</ol>':'<p class="av-blank">Sin movimientos en este periodo.</p>');
    const first=cursors.length===1;
    find('paging').hidden=first&&!data.next;
    action('latest').hidden=first;
    action('newer').hidden=first;
    action('more').disabled=!data.next;
  }
  function stop(){
    if(stopped)return;
    stopped=true;
    ++run;
    clearTimeout(timer);
    observer.disconnect();
    document.removeEventListener('visibilitychange',visibility);
    window.removeEventListener('online',visibility);
    window.removeEventListener('offline',visibility);
    window.removeEventListener('pagehide',suspend);
    window.removeEventListener('pageshow',visibility);
  }
  function suspend(){
    clearTimeout(timer);
    ++run;
    pending=false;
    if(!here())return stop();
    root.removeAttribute('aria-busy');
    status('idle',navigator.onLine?'Actualización en pausa':'Sin conexión');
  }
  function visibility(event){
    if(event?.type==='pageshow'&&!event.persisted)return;
    if(document.hidden||!navigator.onLine||paused)return suspend();
    void refresh();
  }
  async function refresh({force=false,pages=null}={}){
    if(!here())return stop();
    if(document.hidden||!navigator.onLine)return suspend();
    if(!force&&(paused||pending))return;
    clearTimeout(timer);
    const request=++run;
    const range=selectedDates();
    const currentPages=query&&range.to!==query.to?[null]:(pages||cursors);
    const input={...range,group,email,before:currentPages.at(-1)};
    pending=true;
    root.setAttribute('aria-busy','true');
    if(!data)status('idle','Consultando el aula…');
    try{
      const result=await owner.activity('report',input);
      if(!here()||run!==request)return;
      clockOffset=Date.parse(result.now)-Date.now();
      lastUpdate=clock.format(new Date(result.now));
      groups=result.groups;
      const known=new Map((group||email?roster:[]).map(s=>[s.email,s]));
      for(const s of result.students)known.set(s.email,s);
      roster=Array.from(known.values());
      data=result;
      cursors=currentPages;
      query=input;
      const anchor=force?null:Array.from(root.querySelectorAll('[data-event]')).find(el=>el.getBoundingClientRect().bottom>0);
      const top=anchor?.getBoundingClientRect().top;
      refreshOptions();
      renderOverview();
      renderAnalysis();
      renderEvents();
      find('report').hidden=false;
      if(pages)jump();
      else if(anchor&&top<innerHeight){
        const after=root.querySelector('[data-event="'+anchor.dataset.event+'"]');
        if(after)window.scrollBy(0,after.getBoundingClientRect().top-top);
      }
      status(paused?'idle':'on',paused?'Actualización en pausa':'Cada 15 s · Hora de Matamoros');
      notice();
    }catch(error){
      if(!here()||run!==request)return;
      if(['NF_SESSION','NF_FORBIDDEN'].includes(error?.message)){
        stop();
        root.innerHTML='<p role="alert" class="ad-empty">Acceso caducado o sin permiso. Vuelve a iniciar sesión como administrador.</p>';
        return;
      }
      status('idle','Sin actualizar');
      notice(data?'No se pudo actualizar. Se conservan los últimos datos recibidos.':'No se pudo consultar la actividad. Vuelve a intentar con Actualizar.');
    }finally{
      if(here()&&run===request){
        pending=false;
        root.removeAttribute('aria-busy');
        if(!paused&&!document.hidden&&navigator.onLine)timer=setTimeout(refresh,15000);
      }
    }
  }
  function reset(){
    rankPage=0;
    cursors=[null];
    data=null;
    query=null;
    lastUpdate='';
    find('report').hidden=true;
    notice();
    refreshOptions();
    void refresh({force:true});
  }
  function jump(){
    const history=find('events').parentElement;
    history.focus({preventScroll:true});
    history.scrollIntoView({block:'start'});
  }
  function paginate(cursor){
    if(pending||!navigator.onLine)return;
    const pages=cursor==='more'?[...cursors,data.next]:cursor==='newer'?cursors.slice(0,-1):[null];
    void refresh({force:true,pages});
  }
  const observer=new MutationObserver(()=>{if(!here())stop()});
  observer.observe(node.parentElement,{childList:true});
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('online',visibility);
  window.addEventListener('offline',visibility);
  window.addEventListener('pagehide',suspend);
  window.addEventListener('pageshow',visibility);
  find('group').onchange=e=>{group=e.target.value;email='';mode='students';reset()};
  find('student').onchange=e=>{email=e.target.value;reset()};
  find('period').onchange=e=>{
    const choose=e.target.value==='custom';
    find('range').hidden=!choose;
    find('validation').textContent='';
    if(choose){
      const range=query||selectedDates();
      for(const key of ['from','to']){
        find(key).max=today();
        find(key).value=range[key];
      }
    }else{
      period=e.target.value;
      custom=null;
      reset();
    }
  };
  find('range').onsubmit=e=>{
    e.preventDefault();
    const from=find('from').value,to=find('to').value;
    const span=(Date.parse(to)-Date.parse(from))/day+1;
    const message=span<1?'La fecha final debe ser igual o posterior a la inicial.':
      !Number.isFinite(span)||span>92?'Elige un intervalo de 1 a 92 días.':to>today()?'Elige fechas hasta hoy.':'';
    find('validation').textContent=message;
    if(message)return;
    custom={from,to};
    reset();
  };
  find('rank').onchange=find('days').onchange=()=>{rankPage=0;renderAnalysis()};
  find('profile').onclick=()=>{if(email)showStudent(email,groups,roster)};
  find('jump').onclick=jump;
  find('refresh').onclick=()=>void refresh({force:true});
  find('live').onclick=()=>{
    paused=!paused;
    find('live').textContent=paused?'Reanudar actualización':'Pausar actualización';
    visibility();
  };
  root.onclick=e=>{
    const b=e.target.closest('button[data-av]');
    if(!b||!here()||!data)return;
    const {av,key}=b.dataset;
    switch(av){
      case 'students':case 'groups':case 'alerts':
        mode=av;rankPage=0;renderAnalysis();break;
      case 'prev':case 'next':
        rankPage+=av==='prev'?-1:1;
        renderAnalysis();
        find('analysis').scrollIntoView({block:'start'});
        break;
      case 'student':email=key;reset();focusView();break;
      case 'group':group=key;email='';mode='students';reset();focusView();break;
      case 'latest':case 'more':case 'newer':paginate(av);break;
    }
  };
  reset();
  return stop;
}
