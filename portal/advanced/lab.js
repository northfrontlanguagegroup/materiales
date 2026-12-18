// Mapa esquemático de práctica. Cada curva enlaza dos ciudades y tiene seis unidades de distancia.
const axStops=[
  [124,409,'Laredo',-1,8],[182,356,'San Antonio',-1,-8],[229,306,'Austin',1,38],
  [257,257,'Waco',-1,-5],[300,210,'Dallas',1],[273,157,'Oklahoma City',-1],
  [409,77,'Kansas City',-1,-4],[521,139,'St. Louis',1,38],[577,42,'Chicago',1]
];
const axBends=[
  [148,412,165,382],[184,323,219,339],[244,272,257,293],[257,228,294,246],
  [313,173,266,197],[277,115,361,135],[465,43,460,157],[568,128,541,73]
];
const axCount=n=>Math.min(48,Math.max(0,Number(n)||0));
function axLeg(j,t=1){
  const [x,y]=axStops[j], [a,b,c,d]=axBends[j], [u,v]=axStops[j+1];
  const mix=(p,q)=>p+(q-p)*t;
  const x1=mix(x,a), y1=mix(y,b), x2=mix(a,c), y2=mix(b,d);
  const x3=mix(x1,x2), y3=mix(y1,y2);
  const px=mix(x3,mix(x2,mix(c,u))), py=mix(y3,mix(y2,mix(d,v)));
  return {px,py,d:`M${x},${y}C${x1},${y1} ${x3},${y3} ${px},${py}`};
}
function axTrace(value){
  const done=axCount(value), j=Math.min(Math.floor(done/6),7);
  const {px,py,d}=axLeg(j,done/6-j);
  return {road:axBends.slice(0,j).map((_,k)=>axLeg(k).d).join('')+d,at:`translate(${px} ${py})`};
}
let axMapSequence=0;
function advancedMap(done=0){
  done=axCount(done);
  const id='axAtlas'+(++axMapSequence), pos=axTrace(done);
  const ink='#112d40', cream='#fff9dc', coral='#e45731', teal='#057d72', sage='#b9cf9f', river='#73babb';
  const place=(x,y,s,html)=>`<g transform="translate(${x} ${y}) scale(${s})">${html}</g>`;
  const line=(d,color,width=1,dash='')=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const road=axTrace(48).road;
  const sideRoads='M0 130L86 201Q126 228 170 216L300 210L404 254L521 229L720 226M0 298L125 323Q170 332 182 356L342 367Q390 374 414 350L526 312L655 345L720 344M0 72L118 121L273 157L396 169L521 139L720 185M115 0L247 73L286 87L409 77L476 25L500 0M197 0L179 164Q178 201 200 224L257 257L392 307L555 272L720 284M89 450L67 404L78 296L150 221L154 133L124 85L13 0M209 450Q191 386 182 356L150 298L89 236L15 214M293 450L339 375L412 293L435 180L409 77L394 0M273 157L286 87L343 42L339 0M720 80L632 115L521 139L521 229L543 268L579 357M386 0L389 34L577 42L681 90L720 98M0 416L124 409L188 414L252 450M113 0L170 101L230 107L273 157';
  const gulf='M328 457Q342 408 388 394T471 355L483 362Q519 339 533 364L556 348L575 352L593 371L633 351Q661 333 720 357V450Z';
  const rivers='M416-8Q408 18 442 24T476 58Q510 81 508 117T524 169Q516 184 493 220T490 264Q507 286 497 304T546 366M521 148Q566 181 620 144T725 130M77 359Q101 366 117 393L153 419L186 415L245 459M281 185Q311 189 321 177T357 183Q396 189 410 183T463 212L475 254M268 219Q307 220 333 255T365 327Q380 335 386 397M413 84Q447 83 457 111L488 115Q499 133 521 139';
  const cactus=(x,y,s)=>place(x,y,s,'<path d="M0 0V-30M0-14Q-10-14-10-22M0-8Q11-8 11-19" stroke="#39766a" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cy="3" rx="17" ry="3" fill="#bd935a" opacity=".5"/>');
  const forest=(x,y,s)=>place(x,y,s,'<path fill="#76a080" d="M-24 0L-14-18L-4 0M1 0L11-22L23 0"/><path fill="#467c6a" d="M-14 4L-6-11H-10L-2-26L6-11H2L11 4Z"/><path d="M-2 3V9" stroke="#8f7450" stroke-width="3"/>');
  const mill=(x,y,s)=>place(x,y,s,'<path d="M-3 0L0-44L3 0Z" fill="#62888a"/><path d="M0-44L4-70L6-61ZM0-44L19-29L11-30ZM0-44L-25-34L-21-41Z" fill="#466871"/><circle cy="-44" r="4" stroke="#537477" fill="#fff2cb" stroke-width="2"/>');
  const shield=(x,y,n)=>place(x,y,.9,`<path d="M-18-16Q-10-13 0-17Q10-13 18-16Q25 13 0 21Q-25 13-18-16Z" fill="#355378" stroke="#fff" stroke-width="3"/><path d="M-17-15Q-10-12 0-16Q10-12 17-15L18-7H-18Z" fill="#c14b38"/><text text-anchor="middle" font-size="18" font-weight="800" y="10" fill="white">${n}</text>`);
  const markers=axStops.map(([x,y,city,dir,offset=8],j)=>place(x,y,1,`
    ${offset>24?line('M0 0L20 28H29','#596154',1.8):''}
    <circle class="ax-pin" r="11" fill="${j*6<=done?teal:ink}" stroke="#fffcef" stroke-width="3"/>
    <circle r="4" fill="${j*6<=done?cream:'#ffcc67'}"/>
    <text x="${dir*37}" y="${offset}" text-anchor="${dir>0?'start':'end'}" fill="${ink}" stroke="#fff8de" stroke-width="7" stroke-linejoin="round" paint-order="stroke" font-size="23" font-weight="800" letter-spacing="-.65">${city}</text>`)).join('');
  const rig=`<g class="ax-truck" transform="${pos.at}">
    <ellipse cx="1" cy="14" rx="31" ry="7" fill="#18364a" opacity=".28"/>
    <path d="M-29-16H6V-10H17L24 1L29 3V12H-29Z" fill="${cream}" stroke="white" stroke-width="7" stroke-linejoin="round"/>
    <path d="M-29-16H4V6H-29Z" fill="#ffd15f" stroke="${ink}" stroke-width="2.8"/>
    <path d="M-26-4H-2M-26 0H-10" stroke="#db8125" stroke-width="2.5"/>
    <path d="M-4 9H-26M7 9V-12H17L23 0L29 2V10H2" fill="${coral}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M11-8H16L19-2H11Z" fill="#dff9fb"/>
    <path d="M25 5H28" stroke="white" stroke-width="3"/>
    <path d="M2 9H-22" stroke="${ink}" stroke-width="4"/>
    ${[-21,-8,18].map(x=>`<circle cx="${x}" cy="11" r="6.3" fill="${ink}" stroke="#fffced" stroke-width="1.3"/><circle cx="${x}" cy="11" r="2.1" fill="#c5d9d9"/>`).join('')}
  </g>`;
  const leg=Math.min(7,Math.floor(done/6));
  return `<svg xmlns="http://www.w3.org/2000/svg" class="ax-map" viewBox="0 0 720 450" style="width:100%;height:auto;display:block" role="img" aria-label="Mapa esquemático. ${done===48?'Llegada a Chicago':axStops[leg][2]+' a '+axStops[leg+1][2]}. ${Math.floor(done/4)} de 12 preguntas." font-family="Arial, sans-serif">
    <defs>
      <linearGradient id="${id}land" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#f3d395"/><stop offset=".45" stop-color="#f7eac8"/><stop offset="1" stop-color="#c4dcad"/></linearGradient>
      <pattern id="${id}grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" stroke="#546a51" stroke-width="1" opacity=".24" fill="none"/><circle r="2" fill="#546a51" opacity=".22"/></pattern>
    </defs>
    <rect width="720" height="450" fill="url(#${id}land)"/>
    <path fill="${sage}" opacity=".72" d="M0 0H222Q202 38 171 41T124 81L38 76L0 99ZM227 0H375L363 28L306 29L251 56L211 33ZM358 263L374 210L426 187L529 204L608 168L720 190V285L671 325L620 300L569 253L534 267L511 239L453 257L382 239ZM375 340L425 323L482 322L480 361L399 404L353 407Z"/>
    <path fill="#d4ad75" opacity=".42" d="M0 221L48 229L65 253L153 295L109 326H0ZM0 338L48 343L84 375L116 425L161 450H0ZM201 450L196 432L266 433L303 389L333 396L317 450Z"/>
    <path d="M164 0V117H202V175H238L255 190L284 180L309 191L345 187L383 201L425 192L444 256L428 280L440 313L417 369M195 115H383L407 76L385 48H211M381 114V166L399 183H475L489 149M485 6L510 54H579V125L532 165L542 204H718M465 219H720M445 299H621L643 334M595 222V307" stroke="#92754c" opacity=".45" stroke-width="2" stroke-dasharray="6 5" fill="none"/>
    ${line(sideRoads,'#bc9b6c',6)}${line(sideRoads,'#fffaf0',4)}
    ${line(rivers,'#ebf4d9',8)}${line(rivers,river,5)}
    <path d="${gulf}" fill="#a8d8d5" stroke="#75b6b7" stroke-width="4"/>
    <path d="M596-15Q579 13 597 30Q621 50 650 21L653-8M720 43Q682 39 671 57L720 64" fill="#9bcfcc" stroke="#74b9bd" stroke-width="4"/>
    <path d="M396 432q8 7 16 0t16 0t16 0M441 407q8 7 16 0t16 0M539 430q8 7 16 0t16 0t16 0M625 388q8 7 16 0t16 0M663 426q8 7 16 0t16 0" fill="none" stroke="#589eae" stroke-width="3"/>
    <rect width="720" height="450" fill="url(#${id}grid)"/>
    <g fill="#795c46" opacity=".62" text-anchor="middle" font-size="16" font-weight="700" letter-spacing="4">
      <text x="147" y="292" transform="rotate(-16 147 292)">TEXAS</text><text x="290" y="40">KANSAS</text><text x="567" y="283">ARKANSAS</text>
    </g>
    <g transform="translate(62 68)" text-anchor="middle">
      <circle r="36" fill="#fff9e7" stroke="#718b7b" stroke-width="2"/><circle r="28" fill="none" stroke="#b89d73" stroke-width="2" stroke-dasharray="2 5"/>
      <path d="M-26 0L0-6L26 0L0 6Z" fill="#607669"/>
      <path d="M0-35L12 0L0 34L-12 0Z" fill="#1e4b54"/><path d="M0-35V0H-12Z" fill="#e35838"/><path d="M0 0V34L12 0Z" fill="#afccb0"/>
      <circle r="5" fill="#fffbea" stroke="#234f5e" stroke-width="2"/><text y="-43" fill="#20414a" font-size="18" font-weight="800">N</text>
    </g>
    ${mill(145,92,.81)}${mill(105,111,.6)}${mill(173,87,.53)}
    ${cactus(47,302,1.1)}${cactus(82,310,.69)}${cactus(30,397,.85)}
    ${forest(453,214,.82)}${forest(664,207,1.04)}${forest(614,251,.77)}${forest(206,52,.74)}${forest(403,345,.78)}${forest(681,314,1.1)}${forest(470,336,.84)}
    <g transform="translate(404 193)">
      <path fill="#58747f" d="M-47 0V-23H-36V-12H-32V-34L-21-45V0H-14L-11-29H-5L-2 0H4V-23H11V-14H17V-30H27V0Z"/>
      <path d="M-49 0H33M-8-19V-35" stroke="#193f50" stroke-width="3"/><circle cx="-8" cy="-36" r="9" fill="#f5c05c" stroke="#274953" stroke-width="3"/>
      <path d="M-26-30V-7M22-24V-4" stroke="#fff0a4" stroke-width="3" stroke-dasharray="3 4"/>
    </g>
    <g transform="translate(636 105)">
      <path fill="#768e86" d="M-46 0V-17H-37V-12H-32V-25H-19V0M12 0V-21H24V-34H32V-22H42V0Z"/>
      <path d="M-25 0C-16-60 16-60 25 0Q0-72-25 0" fill="#fbfbe5" stroke="#426672" stroke-width="2"/><path d="M-47 0H47" stroke="#315563" stroke-width="3"/>
    </g>
    <g transform="translate(495 49)">
      <path fill="#3c5964" d="M-42 0V-17H-31V-29H-24V-20H-20V-40H-6V-26H2V-15H8L11-32H20L23-11H28V-21H37V0Z"/>
      <path d="M-18-39V-48M-8-39V-48M14-33V-40M19-33V-40M-47 0H42" stroke="#335567" stroke-width="2"/>
      <path d="M-16-37V-8M-9-37V-8M15-26V-6M31-17V-5" stroke="#ffe69a" stroke-width="3" stroke-dasharray="4 4"/>
    </g>
    <path d="M66 242L79 228L84 212H109L112 224L127 241Z" fill="#c88a55"/><path d="M68 240L78 228L85 212H94L89 230L79 233Z" fill="#e6af6c"/>
    ${shield(233,198,35)}${shield(451,140,70)}${shield(582,92,55)}
    <g stroke-linecap="round" stroke-linejoin="round">
      ${line(road,'#fffbe6',22)}${line(road,ink,16)}${line(road,'#526677',11)}
      <path class="ax-distance" d="${pos.road}" stroke="${teal}" stroke-width="12" fill="none"/>
      ${line(road,'#fff8c7',2.4,'5 9')}
    </g>
    ${markers}${rig}
  </svg>`;
}
function moveTruck(root,from,to){
  const svg=root?.matches?.('.ax-map')?root:root?.querySelector('.ax-map');
  if(!svg)return;
  const rig=svg.querySelector('.ax-truck'), path=svg.querySelector('.ax-distance');
  if(!rig||!path)return;
  const start=axCount(from), end=axCount(to);
  const render=n=>{
    const {road,at}=axTrace(n);
    path.setAttribute('d',road);
    rig.setAttribute('transform',at);
  };
  if(svg.axMoving)cancelAnimationFrame(svg.axMoving);
  const leg=Math.min(7,Math.floor(end/6));
  svg.setAttribute('aria-label',`Mapa esquemático. ${end===48?'Llegada a Chicago':axStops[leg][2]+' a '+axStops[leg+1][2]}. ${Math.floor(end/4)} de 12 preguntas.`);
  svg.querySelectorAll('.ax-pin').forEach((pin,j)=>{
    pin.setAttribute('fill',j*6<=end?'#057d72':'#112d40');
    pin.nextElementSibling.setAttribute('fill',j*6<=end?'#fff9dc':'#ffcc67');
  });
  if(start===end||typeof requestAnimationFrame!=='function'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return render(end);
  render(start);
  const began=performance.now(), duration=Math.min(1800,460+Math.abs(end-start)*80);
  function step(now){
    if(!svg.isConnected)return;
    const t=Math.min(1,Math.max(0,(now-began)/duration));
    render(start+(end-start)*t*t*(3-2*t));
    svg.axMoving=t<1?requestAnimationFrame(step):0;
  }
  svg.axMoving=requestAnimationFrame(step);
}

function advancedPractice({lab,route,state,profile,record,esc,icon,toast,progress,shuffle,exitLab,onRelease,goLab,group,buildAdvanced,storageKey='nf.av.practice.1'}){
  let local=true,voice=null;
  const el=selector=>lab.querySelector(selector);
  const btn=(id,label,style='btn outline')=>`<button type="button" class="${style}" data-ax="${id}">${label}</button>`;
  const listen=(id,label='Escuchar')=>btn(id,icon('speaker')+label,'ax-audio');
  let data;
  try{data=buildAdvanced(group)}catch{data=null}
  if(!data){
    lab.innerHTML='<section class="ax-card"><h1>Faltan materiales de Avanzado</h1><p>Revisa tu conexión y recarga el aula para descargar las guías y los exámenes. Tu avance se conserva.</p>'+btn('retry','Recargar el aula','btn primary')+btn('exit','Volver al aula')+'</section>';
    lab.onclick=e=>{
      const action=e.target.closest('[data-ax]')?.dataset.ax;
      if(action==='retry')window.location.reload();
      if(action==='exit')exitLab();
    };
    onRelease(()=>{lab.onclick=null});
    return;
  }
  const {topics,cases:workCases,classCases,normalCases,normalClasses}=data;
  const norm=s=>String(s).trim().toLowerCase().normalize('NFKC').replace(/[’‘]/g,"'").replace(/[.,?!:;"]/g,'').replace(/[-–—\s]+/g,' ');
  const mask=s=>s.replace(/[A-Za-z][A-Za-z']*/g,w=>w[0]+'·'.repeat(w.length-1));
  const levels=['Esencial','Intermedio','Avanzado'];
  const stagesByTopic=topics.filter((_,i)=>i%2===0).map(({name},i)=>name+' / '+topics[2*i+1].name);
  const stops=['Laredo','San Antonio','Austin','Waco','Dallas','Oklahoma City','Kansas City','St. Louis','Chicago'];
  if(!profile&&!state.advanced){
    try{state.advanced=JSON.parse(localStorage.getItem(storageKey)||'null')}catch{local=false}
  }
  const a=state.advanced={...state.advanced};
  const valid=x=>Number.isInteger(x)&&x>=0&&x<48;
  if(!a.words||typeof a.words!=='object'||Array.isArray(a.words))a.words={};
  const terms=new Map();
  topics.forEach(topic=>topic.words.forEach((word,i)=>terms.set(topic.id+'.'+i,{word,topic,i})));
  // Conservar las marcas anteriores por separado. Los índices cambiaron de contenido.
  if(a.materialVersion!==2){
    const old=Object.entries(a.words).filter(([key])=>!terms.has(key)&&/^[a-z]+\.\d+$/.test(key));
    if(old.length)a.previousWords=Object.fromEntries(old);
    for(const track of [a,a.course]){
      if(track?.round?.done&&Array.isArray(track.round.ids))track.priorIds=track.round.ids.slice(0,track.round.done);
    }
    a.materialVersion=2;
  }
  for(const [k,v] of Object.entries(a.words))if(!terms.has(k)||![-1,1,2].includes(v))delete a.words[k];
  const missed=()=>Object.keys(a.words).filter(k=>a.words[k]===-1);
  const known=()=>Object.values(a.words).filter(v=>v===2).length;
  const previousMastered=Object.values(a.previousWords||{}).filter(v=>v===2).length;
  if(!a.course||typeof a.course!=='object'||Array.isArray(a.course))a.course={};
  for(const track of [a,a.course]){
    if(!Number.isInteger(track.best)||track.best<0||track.best>48)delete track.best;
    const trip=track.trip;
    if(!trip||!Array.isArray(trip.queue)||!trip.queue.every((k,i)=>valid(k)&&Math.floor((48-trip.queue.length+i)/6)===Math.floor(k/6))||new Set(trip.queue).size!==trip.queue.length||
        !Array.isArray(trip.errors)||!trip.errors.every(valid)||new Set(trip.errors).size!==trip.errors.length)track.trip=null;
  }
  const size=12;
  const uniqueIds=ids=>Array.isArray(ids)&&ids.every(valid)&&new Set(ids).size===ids.length;
  // Keep prior 48-case results separate. A new cycle will prioritize its unfinished cases.
  for(const track of [a,a.course]){
    const r=track.round;
    if(!r||!uniqueIds(r.ids)||r.ids.length!==size||!Number.isInteger(r.done)||r.done<0||r.done>size||
       ![r.errors,r.hardIds].every(list=>uniqueIds(list)&&list.every(id=>r.ids.slice(0,r.done).includes(id))))track.round=null;
    if(!track.round||!uniqueIds(track.pool)||track.pool.length%size||track.pool.some(id=>track.round.ids.includes(id)))track.pool=[];
    if(!Number.isInteger(track.best12)||track.best12<0||track.best12>size)delete track.best12;
  }
  a.hard=a.hard===true;
  let academic,track,stages;
  function selectTrack(course){
    academic=course;
    track=academic?a.course:a;
    stages=stagesByTopic;
  }
  selectTrack(a.selected!=='work'&&!(a.trip&&!a.selected));
  const bank=hard=>academic?(hard?classCases:normalClasses):(hard?workCases:normalCases);
  const labelFor=(k,hard=a.hard)=>bank(hard)[k].slice(8,10).map(esc).join(' · ');
  const tabs=()=>`<div class="ax-tracks" role="group" aria-label="Tipo de recorrido">
    <button data-ax="course" aria-pressed="${academic}">Mis 19 sesiones<small>Libros y exámenes</small></button>
    <button data-ax="work" aria-pressed="${!academic}">Inglés en ruta<small>Más casos de clase</small></button></div>`;

  const save=()=>{
    if(profile){record();return}
    try{localStorage.setItem(storageKey,JSON.stringify(a));local=true}catch{local=false;toast('Solo podemos conservar tu avance durante esta sesión.')}
  };
  const silence=()=>{
    if(voice){voice.onerror=null;window.speechSynthesis?.cancel();voice=null}
  };
  function speak(text,rate=1){
    silence();
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('Tu navegador no ofrece lectura de voz. Puedes seguir con el texto.');
    const line=voice=new SpeechSynthesisUtterance(text);
    line.rate=rate;line.lang='en-US';
    line.onerror=()=>{if(voice===line)toast('No hay voz disponible en este dispositivo. Puedes leer el texto.')};
    line.onend=()=>{if(voice===line)voice=null};
    window.speechSynthesis.speak(line);
  }
  const cleanup=silence;
  onRelease(cleanup);
  function page(content,handler,back=exitLab,label='Volver al aula'){
    cleanup();
    lab.innerHTML=`<div class="ax">
      <div class="ax-row">${btn('back',icon('back')+label,'textbtn')}<span class="ax-level">Avanzado</span></div>
      ${content}
      <p class="ax-foot">Práctica sin calificación. Usa el audio con el vehículo estacionado. ${profile?.cloud?'Avance en tu cuenta de NorthFront.':profile?'Avance en tu perfil local.':local?'Los invitados de Avanzado comparten el progreso en este navegador.':'El progreso se conservará solo durante esta sesión.'}</p></div>`;
    lab.onclick=e=>{
      const b=e.target.closest('[data-ax]');
      if(!b||b.disabled||!lab.contains(b))return;
      const id=b.dataset.ax;
      if(id==='back')return back();
      if(id==='course'||id==='work'){selectTrack(id==='course');a.selected=id;save();return road()}
      if(id==='map')return road();
      if(id==='life')return library();
      if(id==='career')return goLab('career');
      handler?.(id,b);
    };
    const h=el('h1');
    if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
    window.scrollTo(0,0);
  }
  const results=(label,count,total)=>`<div class="ax-row"><b>${label}</b><strong>${count} / ${total}</strong></div>${progress(count,total)}`;
  const option=(id,i,value)=>btn(id+i,`<b>${'ABC'[i]}</b><span lang="en">${esc(value)}</span>`,'ax-option');
  const checkpoint=()=>track.round?.done||0;
  const legAt=done=>Math.min(7,Math.floor(done*8/size));
  const position=done=>done*48/size;
  const destination=done=>done===size?'Llegaste a Chicago':stops[legAt(done)]+' → '+stops[legAt(done)+1];
  const difficulty=()=>`<div class="ax-row ax-mode"><b>${a.hard?'Reto extra':'Nivel normal'}</b>${btn('expert',a.hard?'Volver a normal':'Más reto','textbtn')}</div>`;
  let chosen=0;
  function startRound(){
    if(!track.pool.length){
      // Four rounds visit each topic every time and cover each case exactly once.
      const pending=new Set(!track.round?track.trip?.queue:[]);
      const groups=stages.map((_,i)=>shuffle(Array.from({length:6},(_,j)=>6*i+j))
        .sort((x,y)=>Number(pending.has(y))-Number(pending.has(x))));
      for(let n=0;n<4;n++){
        groups.forEach((group,i)=>track.pool.push(...group.splice(0,1+(n+i)%2)));
      }
    }
    delete track.priorIds;
    track.round={ids:track.pool.splice(0,size),done:0,errors:[],hardIds:[]};
    save();runCase();
  }
  function road(){
    const t=track.round,done=checkpoint(),resume=t&&done<size;
    const legacy=track.trip?48-track.trip.queue.length:0;
    page(`${tabs()}<section class="ax-board">
      <div class="ax-mapframe">${advancedMap(position(done))}
        <div class="ax-readout">${results('Laredo → Chicago',done,size)}<small>${resume?'En ruta · '+destination(done):'Una vuelta por ocho tramos'}</small></div>
      </div>
      <div class="ax-side"><div class="eyebrow">12 preguntas por vuelta</div>
        <h1>En ruta con el oficial</h1>
        <p>${academic?'Combina temas de distintas clases, desde entrevistas hasta cocina y vida diaria.':'Repasa más diálogos de los mismos libros y exámenes de clase.'} Cada ejercicio muestra su sesión de origen. Elige una respuesta y revisa la explicación. Cada pregunta cuenta una sola vez.</p>
        ${difficulty()}
        ${resume?btn('resume','Continuar · Pregunta '+(done+1)+' de 12'+icon('arrow'),'btn primary'):btn('mixed',(t?'Nueva vuelta':'Empezar')+' · 12 preguntas'+icon('arrow'),'btn primary')}
        ${done===size?btn('results','Ver mi última vuelta'):''}
        <small>${a.hard?'Completa frases en inglés sin traducción.':'Mensajes breves con pistas en español.'} Puedes cambiar el nivel durante la vuelta.</small>
        ${Number.isInteger(track.best12)?`<b>Mejor vuelta · ${track.best12} de ${size}</b>`:''}
        ${legacy||track.best!=null?`<details><summary>Historial del recorrido anterior</summary><p>${legacy?legacy+' casos resueltos. ':''}${track.best!=null?'Mejor resultado anterior · '+track.best+' aciertos.':''}</p></details>`:''}
      </div></section>
      ${academic?`<section class="ax-card ax-choose"><label for="ax-lesson">Practicar una clase sin cambiar el avance del mapa</label>
       <div class="ax-row"><select id="ax-lesson">${normalClasses.map((_,k)=>`<option value="${k}" ${chosen===k?'selected':''}>${labelFor(k)}</option>`).join('')}</select>${btn('one','Practicar esta clase','btn solid')}</div></section>`:''}
      <div class="ax-row"><h2>Temas del recorrido</h2>${btn('life','Inglés cotidiano'+icon('next'),'textbtn')}</div>
      <div class="ax-stages">${stages.map((s,i)=>{
        const ids=t?.ids.filter(k=>Math.floor(k/6)===i)||[];
        return `<section class="ax-card"><div class="ax-row"><span class="ax-num">${String(i+1).padStart(2,'0')}</span>
          ${ids.length?`<small>${ids.filter(k=>t.ids.indexOf(k)<done).length} de ${ids.length}</small>`:''}</div><b lang="en">${s}</b></section>`;
      }).join('')}</div>`,id=>{
      if(academic)chosen=Number(el('#ax-lesson').value);
      if(id==='one'&&academic)return runCase(chosen);
      if(id==='expert'){a.hard=!a.hard;save();return road()}
      if(id==='mixed'&&!resume)return startRound();
      if(id==='results')return arrival();
      if(id==='resume'&&resume)runCase();
    });
  }
  function runCase(practiceIndex=null,review=false){
    const single=practiceIndex!==null,t=track.round,done=checkpoint(),k=single?practiceIndex:t.ids[done];
    if(!valid(k))return arrival();
    const back=review?arrival:road;
    const hard=review?t.hardIds.includes(k):a.hard;
    const [q,log,line,wrong,other,why,word,hint]=bank(hard)[k],choices=shuffle([line,wrong,other]);
    const tag=single?(review?'Repaso libre':'Práctica libre'):`Pregunta ${done+1} de ${size}`;
    const label=single?(review?'Volver al resultado':'Elegir otra clase'):done+1===size?'Ver resultados':'Continuar';
    const next=()=>btn('next',label+icon('arrow'),'btn primary');
    let phase='pick';
    page(`<div class="ax-row"><h1>${labelFor(k,hard)}</h1><span class="ax-tag">${tag}</span></div>
      <section class="ax-board ax-case">
      <div class="ax-mapframe">${advancedMap(position(done))}
        <div class="ax-readout">${results(single?'Avance de tu vuelta':destination(done),done,size)}
        ${single?'<small>Tu resultado no cambia.</small>':''}</div></div>
      <div class="ax-side">
        <div class="ax-row">${listen('read')}${listen('slow','Más lento')}</div>
        <p class="ax-question" lang="en">${esc(q)}</p>
        <div class="ax-log"><strong>${academic?'Contexto':'Notas del operador'}</strong><p lang="${hard?'en':'es'}">${esc(log)}</p></div>
        <div class="ax-stack ax-work"><div class="ax-row"><b>Elige la respuesta</b>
        ${hint?btn('hint','Ver pista','textbtn'):''}</div>
        <p class="ax-clue" hidden></p>
        ${choices.map((v,i)=>option('say',i,v)).join('')}${review?'':difficulty()}</div>
      </div></section>`,id=>{
      if(id==='read'||id==='slow')return speak(q.replace('___','blank'),id==='slow' ? .75 : 1);
      if(phase!=='pick'){
        if(id==='next')return single?back():t.done<size?runCase():arrival();
        if(id==='repeat'&&single)return runCase(k,review);
        if(id==='answer')return speak(line);
        if(id==='write'&&phase==='feedback'){
          phase='write';silence();
          el('.ax-work').innerHTML=`<label for="ax-input"><b>Completa la frase · Opcional</b></label>
            <p class="ax-gap" lang="en">${esc(line).replace(esc(word),`<mark>${esc(mask(word))}</mark>`)}</p>
            <input id="ax-input" maxlength="100" autocomplete="off" autocapitalize="off" spellcheck="false">
            <div class="ax-row">${btn('check','Comprobar','btn solid')}${next()}</div>`;
          return wireInput();
        }
        if(id==='check'&&phase==='write'){
          const input=el('#ax-input');
          if(!input.value.trim())return input.focus();
          const ok=norm(input.value)===norm(word);
          phase='written';
          el('.ax-work').innerHTML=`<div class="ax-note ${ok?'':'ax-miss'}" role="status"><h2>${ok?'¡Bien escrito!':'La expresión era “'+esc(word)+'”'}</h2><p lang="en">${esc(line)}</p></div>
            <div class="ax-row">${listen('answer','Oír modelo')}${next()}</div>`;
          el('[data-ax="next"]').focus();
        }
        return;
      }
      if(id==='expert'&&!review){a.hard=!a.hard;save();return runCase(practiceIndex)}
      if(id==='hint'&&hint){
        const clue=el('.ax-clue');
        clue.textContent=hint;clue.hidden=!clue.hidden;
        const trigger=el('[data-ax="hint"]');
        trigger.textContent=clue.hidden?'Ver pista':'Ocultar pista';
        trigger.setAttribute('aria-expanded',String(!clue.hidden));return;
      }
      if(!/^say[012]$/.test(id))return;
      const ok=choices[+id[3]]===line;
      phase='feedback';silence();
      if(!single){
        t.done++;
        if(!ok)t.errors.push(k);
        if(hard)t.hardIds.push(k);
        if(t.done===size)track.best12=Math.max(track.best12||0,size-t.errors.length);
        save();
        moveTruck(lab,position(done),position(t.done));
        el('.ax-readout').innerHTML=results(destination(t.done),t.done,size);
      }
      const box=el('.ax-work');
      box.innerHTML=`<div class="ax-note ${ok?'':'ax-miss'}">
        <h2 tabindex="-1">${ok?'¡Correcto!':'Así se responde'}</h2>
        <b lang="en">${esc(line)}</b><p>${esc(why)}</p></div>
        <div class="ax-row">${listen('answer','Oír respuesta')}${next()}</div>
        <div class="ax-row">${btn('write','Practicar por escrito','textbtn')}${single?btn('repeat','Reintentar','textbtn'):''}</div>`;
      box.querySelector('h2').focus({preventScroll:true});box.scrollIntoView({block:'nearest'});
    },back,single?review?'Volver al resultado':'Volver al mapa':'Pausar y ver mapa');
  }
  function wireInput(){
    const input=el('#ax-input');
    input.onkeydown=e=>{
      if(e.key!=='Enter'||e.isComposing)return;
      e.preventDefault();
      if(!e.repeat)el('[data-ax="check"]')?.click();
    };
    input.focus({preventScroll:true});input.scrollIntoView({block:'nearest'});
  }
  function arrival(){
    const t=track.round;
    if(t?.done!==size)return road();
    page(`${tabs()}<section class="ax-board"><div class="ax-mapframe">${advancedMap(48)}</div>
      <div class="ax-side"><span class="eyebrow">Vuelta completa · 12 preguntas</span><h1>Welcome to Chicago!</h1>
      ${results('Aciertos',size-t.errors.length,size)}
      <p>Mejor vuelta · ${track.best12} de ${size}</p>
      ${t.errors.length?`<p>Puedes repasar ${t.errors.length===1?'un error':t.errors.length+' errores'} a tu ritmo. Tu resultado se conserva.</p>`:'<p>¡Todas correctas! Prueba otra vuelta con nuevas situaciones.</p>'}
      ${btn('again','Otra vuelta · 12 preguntas','btn primary')}${btn('map','Ver mapa y temas')}${btn('life','Inglés cotidiano','textbtn')}</div></section>
      ${t.errors.length?`<h2>Repaso opcional</h2>${t.errors.map(k=>{
        if(Array.isArray(track.priorIds)&&track.priorIds.includes(k))return '<section class="ax-card">Error de la edición anterior. Se conserva en tu resultado.</section>';
        const [q,,line,,,why]=bank(t.hardIds.includes(k))[k];
        return `<section class="ax-card"><div class="ax-row"><b>${labelFor(k,t.hardIds.includes(k))}</b>${btn('redo'+k,'Reintentar','textbtn')}</div>
          <details><summary lang="en">${esc(q)}</summary><b lang="en">${esc(line)}</b><p>${esc(why)}</p></details></section>`;
      }).join('')}`:''}`,id=>{
      if(id==='again')return startRound();
      if(id.startsWith('redo')&&t.errors.includes(+id.slice(4)))return runCase(+id.slice(4),true);
    },road,'Volver al mapa');
  }

  const marks=['01','02','03','04','05','06','07','08','09','10','11','12','13','14','15','16'];
  const headings=['Señales y viajes','Cocina y recámara','Trabajo y bienestar','Historias y comunidad'];
  function library(){
    const n=missed().length;
    page(`<section class="ax-hero"><div class="eyebrow">Inglés para la vida diaria</div>
      <h1>English beyond the road</h1>
      <p>Practica con los libros y exámenes de tus sesiones. Elige un tema y cambia la dificultad cuando quieras.</p>
      <div class="actions">${btn('mix','Reto combinado · 12','btn primary')}${n?btn('fix','Repasar errores · '+Math.min(n,12)):''}${btn('map',icon('pin')+'Mapa del oficial')}</div>
      <div class="ax-track">${results('Ejercicios con dos aciertos seguidos',known(),terms.size)}</div>${previousMastered?'<p>Edición anterior · '+previousMastered+' expresiones dominadas</p>':''}</section>
      ${headings.map((heading,j)=>`<h2>${heading}</h2><div class="ax-stages">${topics.slice(j*4,j*4+4).map((topic,i)=>{
        const count=topic.words.filter((_,n)=>a.words[topic.id+'.'+n]===2).length;
        return btn('topic'+(j*4+i),`<span class="ax-row"><b class="ax-num">${marks[j*4+i]}</b>${icon('arrow')}</span>
          <strong lang="en">${esc(topic.name)}</strong><span>${esc(topic.title)}</span>
          <small>${count} de 18 dominados</small>${progress(count,18)}`,'ax-card ax-topic tone'+j);
      }).join('')}</div>`).join('')}`,id=>{
      if(id==='mix'){
        const deck=shuffle(topics).slice(0,12).map((t,i)=>t.id+'.'+(Math.floor(i/4)*6+Math.floor(Math.random()*6)));
        return quiz(deck,false,library);
      }
      if(id==='fix'&&n)return quiz(shuffle(missed()).slice(0,12),false,library);
      if(id.startsWith('topic'))return subject(topics[+id.slice(5)]);
    });
  }
  function subject(topic,level=1){
    const keys=topic.words.map((_,i)=>topic.id+'.'+i).slice(6*level,6*level+6);
    const back=()=>subject(topic,level);
    page(`<section class="ax-hero"><div class="eyebrow">${esc(topic.title)}</div>
      <h1 lang="en">${esc(topic.name)}</h1>
      <div class="actions">${levels.map((name,i)=>`<button data-ax="level${i}" class="btn ${i===level?'primary':'outline'}" aria-pressed="${level===i}">${name}</button>`).join('')}</div>
      <p>Practica estos seis ejercicios con opciones o escríbelas de memoria. Toca cada ficha para ver su uso.</p></section>
      <div class="actions">${btn('quiz','Completar en contexto','btn primary')}${btn('write','Escribir sin opciones')}${btn('talk',icon('msg')+'Conversación')}</div>
      <div class="ax-words">${keys.map((k,i)=>{
        const [word,es,example,,,why,source]=terms.get(k).word;
        return `<section class="ax-card">
          <div class="ax-row"><small>${a.words[k]===2?'Dos aciertos':a.words[k]===-1?'Para repasar':a.words[k]?'Un acierto':'Nueva'}</small>${listen('term'+i)}</div>
          <small>${esc(source)}</small><details><summary><strong lang="en">${esc(word)}</strong></summary>
          <p>${esc(es)}</p><p class="ax-example" lang="en">${esc(example).replace('___','<b>'+esc(word)+'</b>')}</p>
          <p class="small">${esc(why)}</p>${listen('example'+i,'Oír ejemplo')}</details></section>`;
      }).join('')}</div>`,id=>{
      if(id.startsWith('level'))return subject(topic,+id.slice(-1));
      if(id==='talk')return speakUp({...topic,...topic.prompts[level]},keys,back);
      if(id==='quiz'||id==='write')return quiz(shuffle(keys),id==='write',back);
      const [word,,example]=terms.get(keys[+id.slice(-1)]).word;
      speak(id.startsWith('term')?word:example.replace('___',word));
    },library,'Todos los temas');
  }
  function quiz(deck,written,back){
    const queue=[...deck],wrong=new Set();
    let done=0;
    function next(){
      if(!queue.length){
        return page(`<div class="ax-center ax-card"><span class="eyebrow">Ronda completa</span><h1>${deck.length-wrong.size} de ${deck.length} al primer intento</h1>
          <p>${wrong.size?'Puedes repasar estas expresiones cuando quieras.':'Prueba estas frases en una conversación.'}</p>
          ${[...wrong].map(k=>`<div class="ax-log"><b>${esc(terms.get(k).word[0])}</b> · ${esc(terms.get(k).word[1])}</div>`).join('')}
          <div class="actions">${wrong.size?btn('review','Repasar errores · '+wrong.size,'btn primary'):''}${btn('again','Repetir ronda')}${btn('life','Más temas')}</div></div>`,id=>{
          if(id==='review')return quiz(shuffle([...wrong]),written,back);
          if(id==='again')quiz(shuffle(deck),written,back);
        },back,'Volver');
      }
      const k=queue[0],{topic,word:[word,es,example,x,y,why,source,translated],i}=terms.get(k);
      const line=example.replace('___',word),options=shuffle([word,x,y]);
      let checked=false;
      page(`<section class="ax-card ax-center">
        ${results(esc(topic.title)+' · '+levels[Math.floor(i/6)],done,deck.length)}
        <span class="eyebrow">${esc(source)} · ${written?'Escritura':'Inglés en contexto'}</span>
        ${translated?'<p>'+esc(es)+'</p>':''}
        <h1 lang="en">${esc(example).replace('___',written?`<mark>${esc(mask(word))}</mark>`:'______')}</h1>
        <div class="ax-stack ax-work">
          ${written?`<label for="ax-input">Escribe la palabra o expresión que falta.</label>
            <input id="ax-input" maxlength="100" autocapitalize="off" spellcheck="false" autocomplete="off">
            <div class="ax-row">${btn('skip','Ver solución','textbtn')}${btn('check','Comprobar','btn primary')}</div>`:
            `${translated?'':'<details><summary>Ver pista</summary>'+esc(es)+'</details>'}${options.map((v,n)=>option('pick',n,v)).join('')}`}
        </div></section>`,id=>{
          if(checked){
            if(id==='next')return next();
            if(id==='read')return speak(line);
            return;
          }
          if(id==='check'&&!el('#ax-input').value.trim())return el('#ax-input').focus();
          const answer=id==='skip'?'':written?el('#ax-input').value:options[+id.slice(-1)];
          const ok=norm(answer)===norm(word);
          checked=true;queue.shift();done++;
          if(ok){
            a.words[k]=a.words[k]===1||a.words[k]===2?2:1;
          }else{wrong.add(k);a.words[k]=-1}
          save();
          el('.ax-work').innerHTML=`<div class="ax-note ${ok?'':'ax-miss'}"><h2 tabindex="-1">${ok?'¡Correcto!':'Para repasar'}</h2>
             <b lang="en">${esc(line)}</b><p>${esc(word)} · ${esc(es)}</p><p>${esc(why)}</p></div>
             <div class="ax-row">${listen('read')}${btn('next',queue.length?'Continuar':'Resultados','btn primary')}</div>`;
          el('.ax-work h2').focus();
        },back,'Salir de la ronda');
      if(written)wireInput();
    }
    next();
  }
  function speakUp(topic,keys,back){
    const words=keys.map(k=>terms.get(k).word[0]);
    page(`<section class="ax-card ax-center"><span class="eyebrow">Conversación · ${esc(topic.title)} · ${esc(topic.source)}</span>
      <h1 lang="en">${esc(topic.prompt)}</h1><div class="actions">${listen('prompt')}${listen('slow','Más lento')}</div>
      <p>${esc(topic.es)} Contesta en voz alta o por escrito. Agrega un detalle si puedes.</p>
      <div class="ax-tags">${words.map(w=>`<span lang="en">${esc(w)}</span>`).join('')}</div>
      <textarea aria-label="Respuesta en inglés" id="ax-text" rows="5" maxlength="3000" placeholder="I’d say…"></textarea>
      <div class="ax-row"><span class="small" id="ax-count">0 palabras</span>${btn('model','Comparar con el modelo','btn primary')}</div>
      <div class="ax-feedback" role="status"></div><p class="small">Tu texto se borra al salir. El ejercicio es de autoevaluación.</p></section>`,id=>{
      if(id==='prompt'||id==='slow')return speak(topic.prompt,id==='slow' ? .75 : 1);
      if(id==='sample')return speak(topic.model);
      if(id!=='model')return;
      el('.ax-feedback').innerHTML=`<div class="ax-note"><strong>Una forma de responder</strong><p lang="en">${esc(topic.model)}</p>
        ${listen('sample','Oír respuesta')}<p>${esc(topic.tip)}</p>
        <p>¿Contestaste lo que se preguntó? Repite tu respuesta sin mirar el modelo.</p></div>`;
      el('.ax-feedback').scrollIntoView({block:'nearest'});
    },back,'Volver al tema');
    el('#ax-text').oninput=e=>{
      const text=e.target.value.trim(),n=text?text.split(/\s+/).length:0;
      el('#ax-count').textContent=n+(n===1?' palabra':' palabras');
      el('.ax-tags').querySelectorAll('span').forEach((item,i)=>item.classList.toggle('ax-used',(' '+norm(text)+' ').includes(' '+norm(words[i])+' ')));
    };
  }
  if(route==='route')road();else library();


}


export {advancedPractice};
