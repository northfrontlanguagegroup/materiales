export function startCareer({lab,group,state,profile,record,speaker,stopVoice,icon,esc,toast,progress,shuffle,exitLab,goLab,
  missions,newG4,roads,g3Cards,g3Reference,careerCities:routes,cityScene,truckSVG,openWorkshop,modelName,careerArcade,partsGame,masteredParts=()=>0,openConvoy,freeDemo=false,previewMode=false}){
  const key='nf.carrera.1.'+group.id;
  const groupKey=Object.prototype.hasOwnProperty.call(missions,group.id)?group.id:'individual', mission=missions[groupKey];
  const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
  const action=(id,label,cls='btn outline',disabled=false)=>`<button type="button" data-cr="${id}" class="${cls}"${disabled?' disabled':''}>${label}</button>`;
  const find=s=>lab.querySelector(s);
  const cloud=profile?.cloud===true;
  let local=true,syncing=false;
  if(!profile&&!state.career){
    try{state.career=JSON.parse(localStorage.getItem(key)||'null')}catch{local=false}
  }
  const areas=['Mensajes de despacho','Conversación en bodega','Respuestas de clase'];
  const positive=x=>Number.isSafeInteger(x)&&x>0?x:0;
  const cleanText=(x,max)=>typeof x==='string'?x.replace(/[\x00-\x1f\x7f]/g,'').slice(0,max):'';
  function normalize(source){
    const c={coins:0,trips:0,xp:0,streak:0,best:0,weekly:0,record:0,skills:{},...source};
    for(const k of ['coins','trips','xp','streak','best','weekly','record']){
      if(!Number.isSafeInteger(c[k])||c[k]<0)c[k]=0;
    }
    if(!c.skills||typeof c.skills!=='object'||Array.isArray(c.skills))c.skills={};
    for(const k of Object.keys(c.skills))if(!Number.isSafeInteger(c.skills[k]))delete c.skills[k];
    c.paidCities=Array.isArray(c.paidCities)?[...new Set(c.paidCities.filter(i=>Number.isInteger(i)&&routes[i]))]:[];
    c.ability=areas.map((_,i)=>{
      const tries=positive(c.ability?.[i]?.tries);
      return {tries,hits:Math.min(tries,positive(c.ability?.[i]?.hits))};
    });
    c.company=typeof c.company==='string'?cleanText(c.company,32):'NorthFront';
    c.unit=typeof c.unit==='string'?cleanText(c.unit,9):'NF-01';
    c.visits=routes.map((_,i)=>positive(c.visits?.[i]));
    c.arcade=['radio','pairs','signs','parts'].map((_,i)=>Math.min(4,positive(c.arcade?.[i])));
    return c;
  }
  const c=state.career=normalize(state.career);
  const save=()=>{
    if(cloud)return; // Career writes are confirmed one action at a time by career_step.
    if(profile){record();return}
    try{localStorage.setItem(key,JSON.stringify(c));local=true}catch{local=false}
  };
  function week(){
    if(cloud)return 100; // Monday and weekly awards use the server clock.
    const date=new Date();
    date.setDate(date.getDate()-(date.getDay()+6)%7);
    const monday=date.toDateString();
    if(c.week!==monday){
      c.record=Math.max(c.record,c.weekly);
      c.week=monday;c.weekly=0;c.paidCities=[];
    }
    return 100;
  }
  const level=()=>1+Math.floor(c.xp/100);
  // A single credit path for games, new vocabulary and paid deliveries.
  // Callers award only a verified improvement and save it with their progress.
  function earn(xp,coins=xp){
    if(!Number.isSafeInteger(xp)||xp<=0||!Number.isSafeInteger(coins)||coins<0)return 0;
    const goal=week(),bonus=c.weekly<goal&&c.weekly+xp>=goal?25:0;
    c.weekly+=xp;c.xp+=xp;c.coins+=coins+bonus;
    return bonus;
  }
  const order=routes.map((_,i)=>i).sort((a,b)=>routes[a].need-routes[b].need);
  let selected=c.trip?.route??order.find(i=>!c.visits[i]&&routes[i].need<=c.trips)??0;
  const rank=()=>['Aprendiz','Operador local','Regional','Larga distancia','Transfronterizo','Veterano','Leyenda de ruta'][Math.min(6,Math.floor((level()-1)/2))];
  const picture=(i,extra='')=>`<div class="rc-art ${extra}">${cityScene(i)}</div>`;
  const pin=i=>icon('pin','small')+esc(routes[i].landmark);
  const missing=()=>Object.keys(cards).filter(id=>c.skills[id]<0);
  const stamps=()=>c.visits.filter(Boolean).length;
  const countText=n=>n===1?'1 entrega':n+' entregas';
  const balance=()=>`<span class="cr-coin" aria-hidden="true">$</span>${c.coins} monedas`;
  const games=[
    ['radio','Radio de ruta','Escucha y contesta al oficial.','speaker'],
    ['pairs','Une las parejas','Une palabras de la ruta en inglés y español.','copy'],
    ['signs','Busca el andén','Lee las instrucciones y elige la puerta correcta.','pin'],
    ['parts','Partes del camión','Toca, escucha y aprende en tres niveles.','search']
  ];
  // Never replay a charge or an answer after a lost response. Read the
  // current revision and let the student continue from the confirmed stop.
  async function commit(payload){
    const page=find('.nfcar');
    if(syncing||!page)return false;
    syncing=true;
    page.inert=true;
    page.setAttribute('aria-busy','true');
    const notice=document.createElement('p');
    notice.className='small';
    notice.setAttribute('role','status');
    notice.textContent=payload.type==='read'?'Actualizando tu viaje…':'Guardando en tu cuenta…';
    page.before(notice);
    try{
      const result=await profile.careerStep(payload);
      if(!page.isConnected||!lab.contains(page))return false;
      if(!result||typeof result!=='object'||Array.isArray(result))throw Error('Invalid career');
      const next=normalize(result);
      if(next.trip&&!validTrip(next.trip))throw Error('Unsupported trip');
      if((payload.type==='start'||payload.type==='answer')&&!next.trip)throw Error('Missing trip');
      // These practice-only fields live for the current visit to Career.
      const practice={partView:c.partView,partLevel:c.partLevel,arcade:c.arcade,convoy:c.convoy};
      for(const key of Object.keys(c))delete c[key];
      Object.assign(c,next,practice);
      state.career=c;
      find('.cr-balance').innerHTML=balance();
      find('.rc-lvl').textContent='Nivel '+level();
      return true;
    }catch{
      if(page.isConnected&&lab.contains(page)){
        frame(`<section class="cr-card" role="alert"><h1>Confirma tu avance</h1>
          <p>Falta confirmar la última operación. Revisa tu conexión y actualiza para ver lo guardado en tu cuenta. Si el aviso continúa, vuelve a iniciar sesión.</p>
          ${action('refresh','Actualizar mi viaje','btn primary')}</section>`,false);
      }
      return false;
    }finally{
      syncing=false;
      page.inert=false;
      page.removeAttribute('aria-busy');
      notice.remove();
    }
  }
  async function refresh(){
    if(await commit({type:'read'}))dashboard();
  }
  let handle,stopParts;
  function frame(content,back=false,handler){
    handle=handler;
    stopParts?.();stopParts=null;
    stopVoice();
    lab.innerHTML=`<section class="nfcar">
      <div class="cr-row rc-top">${action('back',icon('back')+(back?'Mi carrera':'Volver al aula'),'textbtn')}
      <div class="rc-topstats"><span class="rc-lvl">Nivel ${level()}</span><span class="cr-balance">${balance()}</span></div></div>
      ${content}
      <p class="small rc-safety">Practica con el camión estacionado. Las rutas y las monedas son de juego. ${cloud?'Tu cuenta guarda viajes, piezas y compras. El convoy, el repaso y los minijuegos son para practicar durante esta sesión.':profile?'Avance en tu perfil local.':local?'Los invitados comparten el avance de este grupo en este navegador.':'No se pudo guardar tu avance en este navegador.'}</p>
    </section>`;
    lab.onclick=e=>{
      const b=e.target.closest('button[data-cr]');
      if(syncing||!b||b.disabled||!lab.contains(b))return;
      const id=b.dataset.cr;
      if(cloud&&id==='refresh')return refresh();
      if(id==='back')return back?dashboard():exitLab();
      if(id==='garage')return garage();
      if(id==='partsLab')return trainingLab();
      if(id==='convoy')return convoy();
      if(advanced&&goLab&&['life','route'].includes(id))return goLab(id);
      if(id==='hub')return hub();
      if(id==='atlas')return atlas();
      if(id==='stats')return stats();
      if(id==='study')return review();
      if(id==='resume'&&c.trip)return c.trip.queue.length?play():deliver(c.trip);
      if(id.startsWith('route-'))return startTrip(+id.slice(6));
      handle?.(id,b);
    };
    const heading=find('h1');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
    window.scrollTo(0,0);
  }
  // Count a delivered exam once, only within this group. Grades, drafts and
  // practice answers are never copied into the career or a shared truck card.
  const requirements=()=>{
    if(cloud)return {exams:0,mastered:masteredParts(c)};
    const ids=new Set((group.sessions||[]).filter(s=>s.quiz?.length).map(s=>s.id));
    const exams=[...ids].filter(id=>Number.isInteger(state.results?.[id]?.attempts)&&state.results[id].attempts>0).length;
    return {exams,mastered:masteredParts(c)};
  };
  function garage(){
    openWorkshop({c,frame,find,action,icon,requirements,profile,freeDemo,commit:cloud?commit:null,
      startParts:back=>trainingLab(back,'Volver al taller'),save:()=>{
        save();find('.cr-balance').innerHTML=balance();
      }});
  }
  function trainingLab(leave=dashboard,leaveLabel='Mi carrera'){
    partsGame({c,frame,find,action,icon,esc,shuffle,progress,toast,save,leave,leaveLabel,commit:cloud?commit:null,onLeave:fn=>{stopParts=fn},
      onMaster:()=>{
        const bonus=earn(5);
        find('.cr-balance').innerHTML=balance();
        find('.rc-lvl').textContent='Nivel '+level();
        return `Pieza dominada · +5 XP y +5 monedas${bonus?' · +25 por la meta semanal':''}`;
      }});
  }
  function convoy(){
    openConvoy({c,frame,find,action,esc,icon,progress,toast,save,profile:cloud?null:profile,groupKey,level,
      mastery:masteredParts(c),stamps:stamps(),demo:previewMode||cloud});
  }
  function paid(i){return c.paidCities.includes(i)}
  function fare(i){
    const count=c.trip?.route===i?c.trip.count:stopCount(i);
    return paid(i)?'Práctica · Ya cobraste esta semana':'Base de '+routes[i].fee+' monedas · Acierta '+Math.ceil(count/2)+' de '+count+' a la primera para cobrar';
  }

  function scene(i,title,sub){
    return `<div class="rc-poster">${picture(i)}
      <div class="rc-heading"><div class="eyebrow">${sub}</div><h1>${title}</h1></div>
      <div class="rc-rig">${truckSVG(c)}</div>
      <div class="rc-caption">${pin(i)}</div></div>`;
  }
  function dashboard(){
    const goal=week(),t=c.trip;
    if(t)selected=t.route;
    const i=selected,r=routes[i],n=missing().length;
    save();
    const wrench='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M14 4a6 6 0 0 0-1.7 6.4L3.6 19a2 2 0 1 0 2.9 2.8l8.6-8.6A6 6 0 0 0 22 6l-4 4-4-4 4-4a6 6 0 0 0-4 2Z"/></svg>';
    const shortcut=(id,sym,title,detail)=>action(id,`<span class="rc-sym">${sym==='wrench'?wrench:icon(sym)}</span><span><strong>${title}</strong><small>${detail}</small></span>${icon('next')}`,'rc-shortcut');
    frame(`<div class="rc-driver">
      <div class="rc-driver-level"><span>${level()}</span><div><strong>${esc(state.name||'Operador')} · ${rank()}</strong><small>${countText(c.trips)} · ${c.streak?"Racha de "+c.streak:"Nivel "+level()}</small></div></div>
      <div class="rc-xp"><small>${c.xp} XP <b>${100-c.xp%100} XP para nivel ${level()+1}</b></small>${progress(c.xp%100,100)}</div>
      ${action('stats',icon('exam')+'Mi progreso','btn outline')}</div>
      ${cloud?action('refresh','Actualizar desde mi cuenta','textbtn'):''}
      <div class="rc-feature">
        ${scene(i,esc(r.city),`Salida de Laredo, TX`)}
        <section class="rc-bill">
          <div class="eyebrow">${t?'Viaje en curso':'Orden de viaje'}</div>
          <h2 lang="en">${esc(r.load)}</h2>
          <p>${esc(r.cargo)} · ${esc(r.region)}</p>
          <div class="rc-dashes"></div>
          ${t?`<b>${t.done} de ${t.count} paradas resueltas</b>${progress(t.done,t.count)}`:
            `<b>Tu misión en inglés</b><p>Confirma el mensaje de despacho, responde al oficial y entrega la carga en la bodega.</p>`}
          <div class="rc-payout"><b>${fare(i)}</b></div>
          ${t?action('resume',(t.queue.length?'Continuar viaje':'Ver resultado')+icon('arrow'),'btn primary full'):action('route-'+i,'Iniciar viaje'+icon('arrow'),'btn primary full')}
          ${action('atlas',icon('pin')+(t?'Ver destinos':'Cambiar destino'),'rc-link')}
        </section>
      </div>
      <div class="nf-lanes">
       ${action('partsLab',`<span class="nf-lane-icon">${icon('search')}</span><span><small>Entrenamiento visual</small><strong>Partes del camión</strong><span>${masteredParts(c)} dominadas · 3 niveles</span></span>${icon('next')}`,'nf-lane nf-tech')}
       ${action('convoy',`<span class="nf-lane-icon">${icon('user')}</span><span><small>Reto entre compañeros</small><strong>Mi convoy</strong><span>Camiones y competencia semanal</span></span>${icon('next')}`,'nf-lane nf-club')}
      </div>
      <div class="rc-menu">
       ${shortcut('hub','play','Juegos de inglés','Radio, parejas, andén y piezas')}
       ${shortcut('garage','wrench','Mi taller',esc(modelName(c)))}
       ${shortcut('atlas','pin','Pasaporte',stamps()+' de '+routes.length+' destinos')}
       ${shortcut('study','book','Repasar frases',n?n+' para reforzar':'Práctica de tu grupo')}
      </div>
       ${advanced&&goLab?`<section class="cr-row rc-strip"><b>Zona de práctica · Avanzado</b><div class="actions">${action('route',icon('pin')+'Mapa · 12 preguntas')}${action('life',icon('book')+'Inglés cotidiano')}</div></section>`:''}
      <section class="cr-row rc-strip"><div><b>Reto semanal</b><p class="small">De lunes a domingo · ${c.weekly>=goal?'¡Meta superada!':(goal-c.weekly)+' XP para ganar 25 monedas'}</p></div>
      <div class="rc-xp"><small>${c.weekly} / ${goal} XP</small>${progress(Math.min(c.weekly,goal),goal)}</div></section>`);
  }
  function atlas(){
    frame(`<div class="cr-row"><h1>Pasaporte de ruta</h1><strong>${stamps()} de ${routes.length} destinos</strong></div>
      <p>${c.trip?'Termina la entrega en curso para iniciar otra. Puedes explorar las demás ciudades.':'Cada destino paga una vez por semana. Puedes volver a practicar cuando quieras.'}</p>
      <div class="rc-cities">${order.map(i=>{
        const r=routes[i],locked=c.trips<r.need;
        return action('see'+i,`${picture(i)}
          <span class="rc-state">${r.code}</span>
          <span class="rc-cityline"><strong>${esc(r.city)}</strong>${c.visits[i]?icon('check'):icon(locked?'lock':'next')}</span>
          <small>${esc(r.landmark)}</small>
          <span class="rc-meta">${locked?'Faltan '+countText(r.need-c.trips):paid(i)?'Ya cobrado · Practicar':r.cargo+' · '+r.fee+' monedas'}</span>`,'rc-city');
      }).join('')}</div>`,true,id=>{
        if(id.startsWith('see'))locationCard(+id.slice(3));
      });
  }
  function locationCard(i){
    const r=routes[i],locked=c.trips<r.need;
    frame(`<div class="rc-feature">
       ${scene(i,r.city,esc(r.region)+' · '+r.code)}
       <section class="rc-bill"><div class="eyebrow">${c.visits[i]?'Visitado · '+countText(c.visits[i]):'Destino'}</div>
        <h2>${esc(r.landmark)}</h2><p>${esc(r.local)}</p>
        <div class="rc-dashes"></div>
        <p><b lang="en">${esc(r.load)}</b> · ${esc(r.cargo)}</p>
        <p>${stopCount(i)} paradas · ${fare(i)}</p>
        ${c.trip?action('resume','Retomar viaje a '+routes[c.trip.route].city,'btn primary'):
          action('route-'+i,locked?'Faltan '+countText(r.need-c.trips):'Viajar a '+r.city,'btn primary',locked)}
        ${action('atlas','Otros destinos','rc-link')}</section></div>
        <section class="cr-card"><h2>Antes de salir</h2><p>Practica en voz alta cómo dirías qué llevas y adónde vas.</p>
          <b class="cr-answer" lang="en">I’m hauling ${esc(r.load)} to ${esc(r.city==='Los Ángeles'?'Los Angeles':r.city)}.</b>
          <p class="small">“Haul” es transportar carga. Usa “to” antes del destino y “from” antes del lugar de salida.</p></section>`,true);
  }
  const areaOf=card=>card.phase==='radio'?0:card.phase==='dock'?1:2;
  function abilityPanel(){
    return `<section class="cr-card"><h2>Inglés en ruta</h2>
      <p class="small">Aciertos al primer intento desde esta actualización. Puedes practicar sin perder monedas.</p>
      ${areas.map((area,i)=>{
        const {hits,tries}=c.ability[i];
        return `<div class="rc-ability"><div><b>${area}</b><p class="small">${tries?hits+' de '+tries+' al primer intento':'Aún sin viajes en esta categoría'}</p>
        ${progress(hits,tries||1)}</div>${action('drill'+i,'Practicar'+icon('next'),'textbtn')}</div>`;
      }).join('')}</section>`;
  }


  function stats(){
    const mastered=Object.values(c.skills).filter(v=>v>=2).length;
    frame(`<h1>Mi progreso</h1><div class="rc-stat-grid">${abilityPanel()}
      <section class="cr-card"><h2>${rank()} · Nivel ${level()}</h2>
       <b>${c.xp} XP · Faltan ${100-c.xp%100} XP para subir</b>${progress(c.xp%100,100)}
       <div class="cr-receipt">${[['Entregas',c.trips],['Ciudades visitadas',stamps()],['Mejor racha perfecta',c.best],['Frases acertadas a la primera dos veces o más',mastered],['Pendientes de repaso',missing().length],['Mejor semana terminada',c.record+' XP']].map(([k,v])=>`<div class="cr-row"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
       ${action('study','Practicar mis frases','btn primary')}</section></div>
      <section class="cr-card"><h2>Cómo subes de nivel</h2><p>Ganas un nivel cada 100 XP. Sumas 10 XP por parada al primer intento y 5 XP ${advanced?'si fallas y revisas la explicación':'si corriges'}. El pago de la ruta baja 5 monedas por parada fallada, una sola vez.</p>
      <p>Puedes cobrar cada ciudad una vez por semana al acertar al menos la mitad al primer intento. Las repeticiones sirven para practicar. Una racha de entregas perfectas añade hasta 15 monedas por viaje. La primera vez que alcanzas la meta semanal ganas 25 monedas.</p>
      <h2>Juegos y piezas</h2>
      ${cloud?'<p>Nombrar y ubicar una pieza nueva suma 5 XP y 5 monedas. Las piezas dominadas desbloquean las compras. Radio, parejas y andén son prácticas sin premios.</p>':`<p>Por cada acierto que supere tu récord en radio, parejas o andén ganas 5 XP y 5 monedas. Nombrar y ubicar una pieza nueva vale lo mismo una sola vez. Repetirla en otro nivel sirve de repaso.</p>
      <p>En el taller eliges entre practicar piezas o entregar exámenes. Las metas son acumulativas. Comprar usa tus monedas y conservas tu XP.</p>`}
      <p class="small">El nivel mide tu avance en el juego. Las prácticas no afectan tus exámenes.</p>${action('hub','Ver juegos y récords')}</section>`,true,id=>{
      if(/^drill[0-2]$/.test(id))review(+id.slice(-1));
    });
  }
  function hub(){
    frame(`<div><h1>Juegos de inglés</h1><p>${cloud?'Domina una pieza para ganar 5 XP y 5 monedas. Los otros juegos son de práctica y sus récords duran esta visita.':'Mejora tus récords o domina una pieza nueva para ganar 5 XP y 5 monedas.'}</p></div>
       <div class="rc-games">${games.map(([game,title,desc,sym],i)=>`<section class="cr-card"><span class="rc-sym">${icon(sym)}</span><h2>${title}</h2><p>${desc}</p>${i===3?`<b>${masteredParts(c)} piezas dominadas</b>`:`<b>Mejor resultado · ${c.arcade[i]} / 4</b>${progress(c.arcade[i],4)}`}${action('game'+i,'Jugar'+icon('play'),'btn primary')}</section>`).join('')}</div>
       <section class="cr-row rc-strip"><div><b>Inglés en el taller</b><p class="small">Descubre el nombre de cada pieza mientras equipas tu camión.</p></div>${action('garage','Ir al taller')}</section>`,true,id=>{
      if(!id.startsWith('game'))return;
      const i=+id.slice(4);
      if(i===3)return trainingLab(hub,'Juegos');
      const launch=careerArcade;
      launch({frame,action,find,icon,esc,shuffle,speaker,stopVoice,c,groupKey,hub,game:games[i][0],
        onReward:(game,score)=>{
          const gain=Math.max(0,score-c.arcade[i])*5;
          const bonus=cloud?0:earn(gain);
          c.arcade[i]=Math.max(score,c.arcade[i]);
          save();
          if(cloud)return `Práctica · Récord de esta visita · ${c.arcade[i]} de 4`;
          return gain?`Nuevo récord · +${gain} XP · +${gain+bonus} monedas${bonus?' con el reto semanal':''}`:`Récord · ${c.arcade[i]} de 4 al primer intento`;
        }});
    });
  }

  // The queue stores stable card IDs. Neither typed answers nor recordings are persisted.
  const cues={
    g2:['Eres de nacionalidad mexicana.','Tu oficio es operador.','Estás estacionado.','En este ejercicio no usas lentes.','En este viaje ficticio no has tenido accidentes.','Te quedan cuatro horas.'],
    g3:['Tu carga pesa 78,000 libras.','La caja mide 53 pies de largo.','Llevas cuatro horas manejando.','La parada está a cinco millas.','Entrega ambos documentos.','Cargaste en Laredo.'],
    g4:['Eres de México.','Saliste de Laredo.','Tu destino es Dallas.','No tienes el sello.','No puedes dormir.','Hoy has manejado cuatro horas.'],
    av:['Tienes cobertura.','Un compañero estornuda.','Usa el plural irregular.','Identifica los dos extremos.','Nombra el pago de la póliza.','La guardas en tu cartera.'],
    individual:['La carga pesa 15 toneladas.','Llevas cuatro años de operador.','Pesaste la carga hace dos horas.','Cargaste en Laredo.','Llevas una hora esperando.','Comenzaste hace cuatro años.']
  };
  const cards=Object.create(null), hard=groupKey==='g3';
  const advanced=groupKey==='av';
  function road(id,source,i,where,hint){
    const [q,line,,,why]=roads[source].stops[i];
    const same=mission[3].find(x=>x[0]===q&&x[2].replaceAll('|',' ')===line);
    cards[id]={q,line,why,where,hint:hint||cues[source][i],
      parts:same?same[2].split('|'):line.split(' '),decoy:same?.[3]};
  }
  const officer='Inspección DOT', warehouse='Bodega';
  if(hard){
    g3Cards.forEach(([q,answer,decoy,intent,a,b,why,ref,session],i)=>{
      cards['dot'+i]={q,line:answer.split('|').join(' '),parts:answer.split('|'),decoy,intent,
        choices:[intent,a,b],why,ref,session,where:officer};
    });
  }else{
    roads[groupKey].stops.forEach((s,i)=>road('r'+i,groupKey,i,advanced?'Pausa en carretera':roads[groupKey].title));
    if(groupKey==='g4'){
      [...mission[3],...newG4[3]].forEach(([q,hint,line,decoy,why],i)=>{
        cards['m'+i]={q,hint,parts:line.split('|'),decoy,line:line.replaceAll('|',' '),why,where:i<4?'Parada de servicio':'Patio de maniobras'};
      });
    }
    road('cdl','g3',4,officer);
    road('origin','g4',1,officer);
    road('dock','g3',5,warehouse);
    road('seal','g4',3,warehouse);
    if(advanced){
      // Reuse recorded exchanges on distance, measurements, wait times and experience.
      [0,1,2,3].forEach(i=>road('r'+(6+i),'g3',i,officer));
      [1,2,4,5].forEach((i,n)=>road('r'+(10+n),'individual',i,'Conversación en ruta'));
    }
  }
  // Keep the original quiz IDs and accept trips saved before dispatch and receiving were added.
  routes.forEach((r,i)=>{
    for(const phase of ['radio','dock']){
      const base=r[phase],lesson=advanced?base.advanced:base;
      cards[phase+i]={scenario:true,phase,city:i,where:phase==='radio'?'Despacho':'Recibo en bodega',
        q:lesson.message,line:lesson.options[0],why:lesson.why,hint:lesson.hint,task:lesson.task,options:lesson.options};
    }
  });
  const classIDs=Object.keys(cards).filter(id=>!cards[id].scenario);
  for(const id of Object.keys(c.skills))if(!cards[id])delete c.skills[id];
  const classCount=i=>3+(routes[i].need>=1?1:0)+(routes[i].need>=4?1:0);
  const stopCount=i=>classCount(i)+2;
  function validTrip(t){
    return Number.isInteger(t.route)&&routes[t.route]&&
      (t.count===stopCount(t.route)||(t.route<6&&t.count===classCount(t.route)))&&
      Array.isArray(t.queue)&&t.queue.every(x=>x&&typeof x.id==='string'&&cards[x.id])&&
      Number.isInteger(t.errors)&&Number.isInteger(t.done)&&t.done+t.queue.length===t.count&&
      t.errors>=0&&t.errors<=t.count&&t.done>=0;
  }
  if(c.trip&&!validTrip(c.trip)){
    if(cloud)return frame(`<section class="cr-card"><h1>Actualiza tu viaje</h1><p>No pudimos cargar la ruta guardada.</p>${action('refresh','Actualizar','btn primary')}</section>`);
    c.trip=null;
  }
  if(!routes[selected]||routes[selected].need>c.trips)selected=0;
  async function startTrip(route){
    if(c.trip||!routes[route]||c.trips<routes[route].need)return;
    selected=route;
    const count=classCount(route),queue=[],used=new Set(),refs=new Set();
    const choose=ids=>shuffle(ids).filter(id=>cards[id]&&!used.has(cards[id].q)&&!used.has(cards[id].line))
      .sort((a,b)=>(c.skills[a]||0)-(c.skills[b]||0)||Number(refs.has(cards[a].ref))-Number(refs.has(cards[b].ref)))[0];
    const add=(id,where)=>{
      used.add(cards[id].q);used.add(cards[id].line);refs.add(cards[id].ref);
      queue.push({id,where:where||cards[id].where});
    };
    const intro=officer+' · Oficial '+pick(['Cruz','Baker','López','Davis']);
    if(hard){
      const pool=classIDs;
      const figures=pool.filter(id=>['log','load','gas'].includes(cards[id].ref));
      const signs=pool.filter(id=>['right','pass','deer','entry','ahead'].includes(cards[id].ref));
      add(choose(figures)||choose(pool),intro);
      add(choose(signs)||choose(pool),'Señalamientos');
      while(queue.length<count){
        const id=choose(pool);
        if(!id)return toast('No hay suficientes ejercicios distintos para esta ruta.');
        add(id);
      }
    }else{
      const pool=Object.keys(cards).filter(id=>/^[rm][0-9]/.test(id)&&(!route||cards[id].line!=='I am going to Dallas.'));
      const last=choose(['dock','seal']);
      used.add(cards[last].q);used.add(cards[last].line);
      const inspections={g2:[0,1,2,3,4,5],g4:[0,2,5],av:[5,6,7,8,10,11,13],individual:[0,2]};
      const dot=choose(['cdl','origin',...inspections[groupKey].map(i=>'r'+i).filter(id=>pool.includes(id))]);
      add(dot,intro);
      while(queue.length<count-1){
        const health=id=>/^r[0-5]$/.test(id);
        const id=choose(advanced&&queue.some(x=>health(x.id))?pool.filter(id=>!health(id)):pool);
        if(!id)return toast('No hay suficientes ejercicios distintos para esta ruta.');
        add(id);
      }
      add(last,warehouse+' · '+pick(['Cambio de andén','Revisión de carga','Recepción anticipada','Cambio de turno']));
    }
    const surprise=pick(['Desvío por obras','Demora por lluvia','Cierre de carril','Cambio de horario']);
    queue[1].where=surprise+' · '+queue[1].where;
    queue[1].dispatch=pick(['radio','priority']);

    queue.unshift({id:'radio'+route});
    queue.push({id:'dock'+route});
    if(cloud){
      if(await commit({type:'start',route,queue}))play();
      return;
    }
    c.trip={route,queue,count:queue.length,done:0,errors:0};
    save();play();
  }
  function grade(t,item,ok,event){
    if(!item.retry){
      const area=c.ability[areaOf(cards[item.id])];
      area.tries++;
      if(ok)area.hits++;
    }
    const skill=c.skills[item.id]||0;
    if(ok){
      if(event)t.extra=true;
      if(!item.retry)c.skills[item.id]=Math.max(1,skill+1);
    }else{
      if(!item.retry)t.errors++;
      c.skills[item.id]=Math.max(-4,Math.min(-1,skill-1));
    }
    t.queue.shift();
    if(ok||advanced)t.done++;
    else t.queue.push({...item,retry:true});
  }
  function scenario(t,item,card){
    const r=routes[t.route],opts=shuffle(card.options);
    const stage=item.retry?'Repaso':`Parada ${t.count-t.queue.filter(x=>!x.retry).length+1} de ${t.count}`;
    let answered=false;
    frame(`<div class="cr-game"><section class="cr-radio">
      <div class="cr-row"><strong>Laredo → ${r.city}</strong><b class="cr-stage">${stage}</b></div>
      <div class="cr-stops" aria-hidden="true">${Array.from({length:t.count},(_,i)=>`<i class="${i<t.done?'done':i===t.done?'here':''}"></i>`).join('')}</div>
      <div class="eyebrow">${card.where} · ${esc(r.load)}${card.phase==="dock"?" · "+esc(r.stop):""}</div><h1 lang="en">${esc(card.q)}</h1>
      </section><section class="cr-card rc-scenario">
      <h2>${esc(card.task)}</h2>
      <details><summary>Ver pista</summary><p>${esc(card.hint)}</p></details>
      ${opts.map((answer,i)=>action('say'+i,`<span>${'ABC'[i]}</span><b lang="en">${esc(answer)}</b>`,'rc-answer')).join('')}
      </section></div>`,true,async id=>{
      if(answered&&id==='next')return c.trip.queue.length?play():deliver(c.trip);
      if(answered||!/^say[012]$/.test(id))return;
      answered=true;
      const response=opts[+id[3]],ok=response===card.line;
      if(cloud){
        if(!await commit({type:'answer',id:item.id,answer:response}))return;
      }else{grade(t,item,ok,false);save()}
      const box=find('.rc-scenario');
      box.classList.add(ok?'cr-good':'cr-miss');
      box.innerHTML=`<h2 tabindex="-1">${ok?paid(t.route)?'¡Correcto!':item.retry?'¡Corregido! · +5 XP':'¡Correcto! · +10 XP':item.retry||paid(t.route)?'Repasemos la clave':'Revisa el mensaje · −5 monedas'}</h2>
        ${ok?'':`<p>Elegiste <span lang="en">“${esc(response)}”</span>. ${advanced?'Puedes practicarla después de la entrega.':'Repetirás esta parada sin otro descuento.'}</p>`}
        <p>Practica esta respuesta en voz alta</p><b class="cr-answer" lang="en">${esc(card.line)}</b>
        <p>${esc(card.why)}</p>${action('next',(c.trip.queue.length?'Continuar':'Ver resultado')+icon('arrow'),'btn primary')}`;
      box.querySelector('h2').focus({preventScroll:true});
      box.scrollIntoView({block:'nearest'});
    });
  }
  function review(focus=null){
    const pending=missing();
    const pool=focus===null?(pending.length?pending:classIDs):Object.keys(cards).filter(k=>{
      const card=cards[k];
      return areaOf(card)===focus&&(!card.scenario||routes[card.city].need<=c.trips);
    });
    const deck=shuffle(pool).sort((a,b)=>(c.skills[a]||0)-(c.skills[b]||0)).slice(0,5);
    let index=0,hits=0;
    function show(){
      if(index===deck.length){
        return frame(`<section class="cr-card cr-game"><h1>Repaso terminado</h1><b>${hits} de ${deck.length} al primer intento</b>
          <p>${missing().length?'Quedan '+missing().length+' frases por reforzar.':'Ya repasaste tus pendientes. Practica de nuevo en el próximo viaje.'}</p>
          <div class="actions">${action('again','Otra vuelta')}${action('back','Mi carrera','btn primary')}</div></section>`,true,id=>{if(id==='again')review(focus)});
      }
      const k=deck[index],card=cards[k];
      const normalize=line=>line.replaceAll('’',"'").toLowerCase();
      const distractors=new Map(classIDs.map(id=>[normalize(cards[id].line),cards[id].line]));
      distractors.delete(normalize(card.line));
      const opts=card.scenario?shuffle(card.options):shuffle([card.line,...shuffle([...distractors.values()]).slice(0,2)]);
      let ready=false;
      frame(`<div class="cr-game"><section class="cr-radio">
         <div class="eyebrow">${focus!==null?areas[focus]:pending.length?'Mis errores':'Repaso de clase'} · ${index+1} de ${deck.length}</div>
         <h1 lang="en">${esc(card.q)}</h1>
         ${card.scenario?`<p>Laredo → ${routes[card.city].city} · ${esc(routes[card.city].load)}${card.phase==="dock"?" · "+esc(routes[card.city].stop):""}</p>`:`<div class="actions">${action('hear',icon('speaker')+'Escuchar','btn primary')}${action('slow','Más lento')}</div>`}
        </section>${card.ref?g3Reference(card.ref):''}
        <section class="cr-card rc-scenario"><h2>${esc(card.task||card.hint||'Elige la respuesta del ejercicio.')}</h2>
        ${opts.map((o,i)=>action('ans'+i,`<span>${'ABC'[i]}</span><b lang="en">${esc(o)}</b>`,'rc-answer')).join('')}</section></div>`,true,(id,b)=>{
         if(['hear','slow','model'].includes(id))return speaker(id==='model'?card.line:card.q,id==='slow',b);
         if(ready&&id==='next'){index++;return show()}
         if(ready||!id.startsWith('ans'))return;
         ready=true;stopVoice();
         const ok=opts[+id[3]]===card.line;
         if(ok){hits++;if(c.skills[k]<0)c.skills[k]=0}else c.skills[k]=-1;
         save();
         const box=find('.rc-scenario');
         box.classList.add(ok?'cr-good':'cr-miss');
         box.innerHTML=`<h2 tabindex="-1">${ok?'¡Bien hecho!':'La repasaremos de nuevo'}</h2>
           <b lang="en" class="cr-answer">${esc(card.line)}</b><p>${esc(card.why)}</p>
           <div class="actions">${card.scenario?'':action('model',icon('speaker')+'Oír respuesta')}${action('next',index+1<deck.length?'Siguiente':'Ver resultado','btn primary')}</div>`;
         box.querySelector('h2').focus();
      });
    }
    show();
  }
  async function deliver(t){
    if(t!==c.trip||t.queue.length||t.done!==t.count)return;
    const r=routes[t.route],{city,fee}=r;
    week();
    const before=level();
    const eligible=(t.count-t.errors)*2>=t.count;
    let replay=paid(t.route),earning=!replay&&eligible;
    let xp=earning?t.count*10-t.errors*5:0;
    let coins=0,streak=0,bonus=0;
    if(cloud){
      const previous={xp:c.xp,coins:c.coins,trips:c.trips};
      if(!await commit({type:'deliver'}))return;
      earning=c.trips>previous.trips;
      replay=!earning&&paid(t.route);
      xp=c.xp-previous.xp;
      coins=c.coins-previous.coins;
      streak=Math.min(3,c.streak)*5;
      bonus=earning?coins-(fee-5*t.errors+streak+(t.extra?5:0)):0;
    }else{
      if(earning){
        c.paidCities.push(t.route);
        c.trips++;c.visits[t.route]++;
        c.streak=t.errors?0:c.streak+1;c.best=Math.max(c.streak,c.best);
        streak=Math.min(3,c.streak)*5;
        coins=fee-5*t.errors+streak+(t.extra?5:0);
        bonus=earn(xp,coins);
        coins+=bonus;
      }else if(!replay)c.streak=0;
      c.trip=null;
      save();
    }
    const unlock=earning?routes.filter(r=>r.need===c.trips).map(r=>r.city):[];
    const row=(label,value)=>`<span class="cr-row"><span>${label}</span><b>${value}</b></span>`;
    const dest=city==='Los Ángeles'?'Los Angeles':city;
    frame(`<div class="rc-feature">${scene(t.route,city,earning?c.visits[t.route]===1?'¡Nuevo sello!':'Entrega completada':'Práctica terminada')}
      <section class="rc-bill"><div class="eyebrow">${t.count-t.errors} de ${t.count} al primer intento</div>
        ${earning?`<h2>+${xp} XP · +${coins} monedas</h2>
        ${row('Pago base',fee)}${t.errors?row(advanced?'Paradas para repasar':'Paradas corregidas','−'+5*t.errors):row('Racha perfecta de '+c.streak,'+'+streak)}
        ${t.extra?row('Aviso de despacho','+5'):''}${bonus?row('Reto semanal','+25'):''}`:
        replay?'<h2>Destino ya cobrado</h2><p>Este viaje fue de práctica. Elige otra ciudad para ganar monedas o vuelve el lunes.</p>':
          `<h2>Inténtalo otra vez</h2><p>Para cobrar necesitas ${Math.ceil(t.count*.5)} de ${t.count} al primer intento. Conservas la oportunidad de ganar las monedas de esta ciudad.</p>${action('route-'+t.route,'Reintentar viaje','btn solid')}`}
        ${before<level()?'<b>¡Subiste al nivel '+level()+'!</b>':''}
        ${unlock.length?`<p>Ya puedes viajar a ${unlock.join(' y ')}.</p>`:''}
        ${action('atlas','Elegir otra entrega','btn primary')}${action('garage','Ir al taller','rc-link')}</section></div>
      <div class="cr-grid"><section class="cr-card"><h2>Cierra el viaje en inglés</h2>
        <p>Imagina que llamas a despacho. Di para quién trabajas, qué entregaste y en qué ciudad. Luego compara tu versión.</p>
        <details><summary>Ver un ejemplo</summary><p lang="en" class="cr-answer">This is ${esc(c.unit||'the driver')}${c.company?' with '+esc(c.company):''}. ${advanced&&t.route===11?"I just delivered the guitars in Memphis. The drums are scheduled for Friday.":"I just delivered "+esc(r.load)+" in "+esc(dest)+"."}</p>
        <p>“I just delivered” sirve para confirmar una entrega que acabas de hacer. Cambia a “I’m delivering” si está en curso.</p></details>
        ${missing().length?action('study','Repasar mis errores'):''}</section>
        <section class="cr-card"><h2>${esc(r.landmark)}</h2><p>${esc(r.local)}</p><b>${stamps()} de ${routes.length} sellos</b>${progress(stamps(),routes.length)}</section></div>`,true);
    selected=order.find(i=>!c.visits[i]&&routes[i].need<=c.trips)??t.route;
  }

  function play(){
    const t=c.trip, item=t.queue[0], card=cards[item.id];
    if(card.scenario)return scenario(t,item,card);
    const {q,line,parts,hint,where,why,decoy}=card;
    const stage=item.retry?'Repaso':`Parada ${t.count-t.queue.filter(x=>!x.retry).length+1} de ${t.count}`;
    const title=routes[t.route].city;
    const event=item.dispatch&&!item.retry&&!paid(t.route);
    const typed=!item.retry&&!item.help&&(!hard&&item.dispatch==='radio'||(c.skills[item.id]||0)>=1);
    const words=line.split(' '), missing=words.length<=3?words.length-1:words.length-2;
    const options=shuffle(decoy&&!parts.includes(decoy)?[...parts,decoy]:parts);
    const intents=hard?shuffle(card.choices):[];
    let meaning='';
    const selected=[];
    const radio=`<section class="cr-radio"><div class="cr-row"><b>Laredo → ${title}</b><span class="cr-stage">${stage}</span></div>
      <div class="cr-stops" aria-hidden="true">${Array.from({length:t.count},(_,i)=>`<i class="${i<t.done?'done':i===t.done?'here':''}"></i>`).join('')}</div>
      <div class="eyebrow">${esc(item.where||where)}${hard?' · Sesión '+esc(card.session):''}</div>
      <h1 lang="en">${esc(q)}</h1>
      <div class="actions">${action('listen',icon('speaker')+'Escuchar','btn primary')}${action('slow','Más lento')}</div>
    </section>`;
    const blank=`<div class="cr-blank" lang="en">${esc(words.slice(0,missing).join(' '))} <input id="cr-word" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="35" aria-label="Palabra que falta"> ${esc(words.slice(missing+1).join(' '))}</div>`;
    frame(`<div class="cr-game">${radio}
      ${hard&&card.ref?g3Reference(card.ref):''}
      <section class="cr-card cr-work">
       ${event?`<p class="cr-event">${item.dispatch==='radio'?'El despacho pide confirmación por escrito.':'El despacho necesita una respuesta prioritaria.'} <b>+5 monedas al primer intento.</b></p>`:''}
       ${hard?`<h3>1. ¿Qué debes identificar?</h3>
         <div class="cr-choices">${intents.map((x,i)=>action('intent'+i,esc(x),'btn outline')).join('')}</div>
         <h3>2. Responde en inglés</h3>`:`<h3>${esc(hint)}</h3>`}
       <p class="small">${typed?'Escribe la palabra que falta.':'Toca las piezas en orden. Toca de nuevo para quitar.'+(decoy?' Sobra una.':'')}</p>
       ${typed?blank:`<div class="cr-parts cr-built" lang="en" aria-live="polite"></div><div class="cr-parts cr-pool" lang="en">${options.map((word,i)=>action('add'+i,esc(word),'')).join('')}</div>`}
       <div class="cr-row">${typed?action('help','Usar piezas','textbtn'):'<span class="small">Di la frase en voz alta.</span>'}${action('check','Comprobar','btn primary',true)}</div>
      </section></div>`,true);
    const check=find('[data-cr="check"]'), input=find('#cr-word');
    const ready=()=>{check.disabled=(hard&&!meaning)||(input?!input.value.trim():selected.length!==parts.length)};
    if(input){
      input.oninput=ready;
      input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check.click()};
    }
    function build(){
      find('.cr-built').innerHTML=selected.map((n,i)=>action('drop'+i,esc(options[n]),'')).join('')||'<span class="small" lang="es">Tu respuesta</span>';
      find('.cr-pool').querySelectorAll('button').forEach((b,i)=>b.disabled=selected.includes(i)||selected.length>=parts.length);
      ready();
    }
    function selectIntent(i){
      meaning=intents[i]||'';
      find('.cr-choices').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
      ready();
    }
    if(hard)selectIntent(intents.indexOf(item.choice));
    if(!typed)build();
    let answered=false;
    handle=async (id,b)=>{
      if(['listen','slow','model'].includes(id))return speaker(id==='model'?line:q,id==='slow',b);
      if(id==='next'&&answered){
        if(c.trip.queue.length)return play();
        return deliver(c.trip);
      }
      if(answered)return;
      if(id.startsWith('intent'))return selectIntent(+id.slice(6));
      if(id==='help'){item.help=true;item.choice=meaning;return play()}
      if(id.startsWith('add')){selected.push(+id.slice(3));return build()}
      if(id.startsWith('drop')){selected.splice(+id.slice(4),1);return build()}
      if(id!=='check'||check.disabled)return;
      answered=true;
      stopVoice();
      const clean=s=>s.toLowerCase().replace(/[.,?!’'\s]/g,'');
      const sentenceOK=input?clean(input.value)===clean(words[missing]):selected.map(i=>options[i]).join(' ')===line;
      const intentOK=!hard||meaning===card.intent;
      const ok=sentenceOK&&intentOK;
      delete item.choice;
      if(cloud){
        const answer=input?words.map((w,i)=>i===missing?input.value.trim():w).join(' '):selected.map(i=>options[i]).join(' ');
        if(!await commit({type:'answer',id:item.id,answer,intent:meaning,typed:!!input}))return;
      }else{grade(t,item,ok,event);save()}
      const finished=!c.trip.queue.length;
      const box=find('.cr-work');
      box.classList.add(ok?'cr-good':'cr-miss');
      box.innerHTML=`<h2 tabindex="-1">${ok?paid(t.route)?'¡Correcto!':item.retry?'¡Corregido! · +5 XP':'¡Correcto! · +10 XP'+(event?' · +5 monedas':''):item.retry||paid(t.route)?'Practiquemos otra vez':advanced?'Revisa la respuesta · −5 monedas':'Vuelve a intentarlo · −5 monedas'}</h2>
       ${hard?`<p><b>${intentOK?'Interpretación correcta':'Revisa la interpretación'} · ${esc(card.intent)}</b></p>
       <p>${sentenceOK?'Respuesta correcta':'Revisa tu respuesta en inglés'}</p>`:''}
       <p class="cr-answer" lang="en">${esc(line)}</p><p>${esc(why)}</p>
       ${ok?'':advanced?'<p>Puedes repasar esta frase cuando termines el viaje.</p>':'<p>La frase volverá al final del viaje. Ya no se descontarán monedas por esta parada.</p>'}
       <div class="cr-row">${action('model',icon('speaker')+'Oír respuesta')}${action('next',(finished?'Ver resultado':'Continuar')+icon('arrow'),'btn primary')}</div>`;
      box.querySelector('h2').focus({preventScroll:true});
      box.scrollIntoView({block:'nearest'});
    };
  }
  dashboard();
}
