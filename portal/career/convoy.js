import {lessonExamples} from './curriculum.js?v=20261217career2';

// Every classmate gets the same five prompts and options, independent of the
// order of their own lessons, profile, device or progress. The 24 examples
// rotate through three modes before a question repeats.
export function weeklyQuestions(groupKey,week){
  const deck=lessonExamples(groupKey);
  return Array.from({length:5},(_,i)=>{
    const position=week*5+i,index=position%deck.length;
    const mode=(index+Math.floor(position/deck.length))%3;
    const {source,en,es,prompt,term,gloss}=deck[index];
    const key=['es','en','gap'][mode];
    const choices=[0,7,17].map(offset=>deck[(index+offset)%deck.length][key]);
    return {source,choices,
      prompt:[en,es,prompt][mode],
      instruction:['Elige el significado en español.','Elige la frase en inglés.','Completa la frase con este significado. '+es][mode],
      tip:'En «'+en+'», «'+term+'» significa «'+gloss+'».',
      lang:mode===1?'es':'en',answerLang:mode===0?'es':'en'};
  });
}

function startConvoy({c,frame,find,action,esc,icon,progress,toast,save,profile,groupKey,level,mastery,stamps,demo,garageParts,garageChoice,modelName,truckSVG}){
  // Cards are voluntary snapshots, not trusted scores or payment instructions.
  // They contain only enumerated equipment, a random public call sign and game stats.
  const keys=['Modelo','Pintura','Diseño','Acento','Rines','Accesorios','Escapes','Adorno','Luces','Caja','Remolque','Vinil','Rotulación'];
  const names=['Águila','Lince','Tornado','Halcón','Puma','Pantera','Bisonte','Rayo','Cometa','Toro','Cóndor','Fénix','Coyote','Jaguar','Lobo','Correcaminos'];
  const group=['individual','g2','g3','g4','av'].indexOf(groupKey)+(demo?10:0);
  const size=5;
  // Start at the same Monday in Matamoros, including while drivers travel.
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Matamoros',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date());
  const local=type=>Number(parts.find(p=>p.type===type).value);
  const date=Date.UTC(local('year'),local('month')-1,local('day'));
  const monday=date-(new Date(date).getUTCDay()+6)%7*86400000;
  const week=Math.floor(monday/604800000);
  const fmt=offset=>new Date(monday+offset*86400000).toLocaleDateString('es-MX',{day:'numeric',month:'short',timeZone:'UTC'});
  const dates=fmt(0)+' – '+fmt(6);
  const safeId=n=>Number.isSafeInteger(n)&&n>0&&n<=0xffffff;
  const label=n=>names[n%16]+' '+String(Math.floor(n/16)%10000).padStart(4,'0');
  const fresh=()=>1+Math.floor(Math.random()*0xffffff);
  if(!safeId(c.convoy?.id))c.convoy={id:fresh(),cards:[]};
  const club=c.convoy;
  const validAnswer=n=>Number.isInteger(n)&&n>=0&&n<=2;
  if(club.entry?.week!==week||!Array.isArray(club.entry.picks)||club.entry.picks.length>size||!club.entry.picks.every(validAnswer))club.entry={week,picks:[]};
  const picks=club.entry.picks;
  // Older snapshots saved only correct/incorrect option indexes. Preserve
  // earned points, but don't label old picks as answers to these questions.
  if(!Number.isInteger(club.entry.previous))club.entry.previous=picks.length;
  const cases=weeklyQuestions(groupKey,week);
  const score=()=>picks.filter(n=>n===0).length;
  const my=()=>({id:club.id,week,level:Math.min(255,level()),stamps,mastery,score:picks.length===size?score():null,
    parts:Object.fromEntries(keys.map(k=>[k,garageChoice(c,k)]))});
  const check=bytes=>bytes.reduce((a,b)=>(a*31+b)%251,1);
  const prefix='NF1-';
  function encode(v){
    const bytes=[group,v.id>>16,(v.id>>8)&255,v.id&255,v.week>>8,v.week&255,v.level,v.stamps,v.mastery,v.score??255,...keys.map(k=>v.parts[k])];
    return prefix+btoa(String.fromCharCode(...bytes,check(bytes))).replaceAll('+','-').replaceAll('/','_');
  }
  function decode(raw){
    if(typeof raw!=='string'||!/^NF1-[A-Za-z0-9_-]{32}$/.test(raw))return null;
    const bytes=Array.from(atob(raw.slice(4).replaceAll('-','+').replaceAll('_','/')),s=>s.charCodeAt(0));
    const last=bytes.pop();
    if(last!==check(bytes))return null;
    const [g,a,b,d,w,h,lv,visited,learned,mark,...gear]=bytes;
    const id=(a<<16)+(b<<8)+d,stamp=w*256+h;
    if(!safeId(id)||lv<1||visited>12||learned>30||mark!==255&&mark>size||stamp>week||!stamp||
       gear.some((index,i)=>!garageParts[keys[i]][index]))return null;
    return {id,group:g,week:stamp,level:lv,stamps:visited,mastery:learned,score:mark===255?null:mark,
      parts:Object.fromEntries(keys.map((k,i)=>[k,gear[i]]))};
  }
  const rivals=new Map();
  for(const raw of (Array.isArray(club.cards)?club.cards:[]).slice(0,60)){
    const card=decode(raw);
    if(card&&card.group===group&&card.id!==club.id)rivals.set(card.id,card);
  }
  function persist(){club.cards=[...rivals.values()].map(encode);save()}
  persist();
  const me=id=>id===club.id;
  const current=v=>v.week===week&&v.score!==null;
  const ranked=v=>current(v)?v.score:-1;
  const pts=v=>current(v)?v.score+' / '+size:v.week<week?'Otra semana':'Sin marca';
  const primary='btn primary';
  const back=()=>action('cv-home',icon('back')+'Mi convoy','textbtn');
  const desc=(v,k)=>garageParts[k][v.parts[k]][0];
  const art=(v,side='cab')=>truckSVG({parts:v.parts,unit:'',company:''},side);
  const chip=(v,k)=>`<span>${k} · <b>${esc(desc(v,k))}</b></span>`;
  function show(html,handler){
    frame(`<div class="cv">${html}</div>`,true,(id,b)=>{
      if(id==='cv-home')return home();
      if(id==='cv-share')return share();
      if(id==='cv-add')return add();
      if(id==='cv-go')return contest();
      if(id==='cv-results')return results();
      if(id==='cv-mine')return compare(my());
      if(demo&&id==='cv-example'){
        const example={...my(),example:true,id:me(41223)?41224:41223,level:3,mastery:7,stamps:4,score:4};
        Object.assign(example.parts,{Modelo:2,Rines:2,Pintura:6,Diseño:2,Accesorios:3,Luces:1,Caja:1,Vinil:3});
        return compare(example);
      }
      if(id.startsWith('cv-see')){
        const rival=rivals.get(+id.slice(6));
        if(rival)return compare(rival);
      }
      handler?.(id,b);
    });
  }
  function home(){
    const self=my(),list=[self,...rivals.values()].sort((a,b)=>ranked(b)-ranked(a)||a.id-b.id);
    const entry=picks.length===size;
    show(`<section class="cv-head">
      <div><span class="cv-over">Reto semanal · ${dates}</span><h1>Mi convoy</h1>
      <p>Las mismas cinco preguntas para tu grupo. Juega a tu ritmo y comparte tu camión con quien tú quieras.</p>
      <div class="actions">${action(entry?'cv-results':'cv-go',entry?'Mi resultado · '+pts(self):picks.length?'Continuar · '+(picks.length+1)+' de 5':'Competir · 5 preguntas',primary)}
      ${action('cv-share','Mi tarjeta','btn outline')}</div></div>
      <div class="cv-focus">${art(self)}<strong>${label(club.id)} · Nivel ${self.level}</strong></div></section>
      <div class="cr-row"><h2>Clasificación de la semana</h2>${action('cv-add','＋ Agregar compañero','btn solid')}</div>
      <p class="small">Cada tarjeta muestra lo que tu compañero decidió compartir. Para actualizar su camión o su resultado, agrega su tarjeta nueva. Los empates comparten lugar.</p>
      <div class="cv-board">${list.map(v=>{
        const position=current(v)?list.findIndex(item=>ranked(item)===v.score)+1:null;
        return action(me(v.id)?'cv-mine':'cv-see'+v.id,
          `<span class="cv-rank ${position===1?'cv-gold':''}">${position?'#'+position:'–'}</span><span class="cv-mini">${art(v)}</span>
           <span class="cv-label"><strong>${label(v.id)}${me(v.id)?' · Tú':''}</strong><small>${esc(modelName(v))} · Nivel ${v.level}</small><small>Rines ${esc(desc(v,'Rines').toLowerCase())} · ${v.mastery} piezas</small></span>
           <b class="cv-score">${pts(v)}</b>${icon('next')}`,'cv-line'+(me(v.id)?' cv-me':''));
      }).join('')}</div>
      ${!rivals.size?`<section class="cv-invite"><h2>Arma tu convoy</h2><p>Comparte tu tarjeta por el chat del grupo. Pide la de un compañero y pégala en «Agregar compañero» para ver los dos camiones juntos.</p>${action('cv-share','Crear mi tarjeta','btn outline')}${demo?action('cv-example','Comparar con un camión de ejemplo','btn solid'):''}</section>`:''}
      <small>Competencia amistosa. Los resultados compartidos no se verifican en un servidor y no dan monedas, XP ni calificaciones. ${profile?'Tu lista se guarda en este perfil.':demo?'Las tarjetas de la demo solo se usan en la demo.':'Como invitado compartes lista y resultado con los invitados de este grupo en el mismo navegador. Usa tu perfil para jugar por separado.'}</small>`);
  }
  function renderTruck(v,full){
    return `<article class="cv-card"><div class="cr-row"><div><span class="eyebrow">${me(v.id)?'Tu camión':v.example?'Ejemplo ficticio de la demo':'Compañero'}</span><h2>${label(v.id)}</h2></div><strong class="cv-score">${pts(v)}</strong></div>
      <div class="cv-truck">${art(v,full?'full':'cab')}</div><strong>${esc(modelName(v))}</strong>
      <p class="small">Nivel ${v.level} · ${v.stamps} destinos · ${v.mastery} piezas dominadas</p>
      <div class="cv-specs">${keys.slice(1).map(k=>chip(v,k)).join('')}</div></article>`;
  }
  function compare(v,full=false){
    const mine=me(v.id);
    show(`<div class="cr-row">${back()}${action('cv-view',full?'Acercar tracto':'Ver con caja','btn outline')}</div>
      <h1>${mine?'Mi camión':'Frente a frente'}</h1>
      <div class="cv-compare ${mine?'cv-solo':''}">${renderTruck(my(),full)}${mine?'':renderTruck(v,full)}</div>
      <div class="actions">${action('garage','Ir a mi taller','btn solid')}${action('cv-share','Compartir mi tarjeta','btn outline')}</div>
      ${mine||v.example?'':`<details><summary>Quitar de mi lista</summary><p>Solo se quitará la tarjeta de ${label(v.id)} de tu convoy.</p>${action('cv-delete','Quitar tarjeta','textbtn')}</details>`}`,id=>{
      if(id==='cv-view')return compare(v,!full);
      if(!mine&&id==='cv-delete'){rivals.delete(v.id);persist();return home()}
    });
  }
  function share(){
    const self=my(),code=encode(self);
    show(`${back()}<section class="cv-card cv-solo"><span class="eyebrow">Tarjeta de operador · ${dates}</span><h1>${label(self.id)}</h1>
      <div class="cv-truck">${art(self)}</div><b>${esc(modelName(self))} · Nivel ${self.level} · ${pts(self)}</b>
      <p>Comparte tu código solo con tu grupo. Incluye tu apodo de juego, diseño, nivel, número de destinos y piezas dominadas, y puntaje del reto.</p>
      <p class="small">Tu nombre, compañía, número económico, monedas y calificaciones quedan fuera. Para reconocer a tus compañeros, fíjate en quién envía cada código.</p>
      <label for="cv-code">Tu código</label><input id="cv-code" readonly value="${code}" spellcheck="false">
      <div class="actions">${action('cv-copy','Copiar tarjeta',primary)}${navigator.share?action('cv-send','Compartir…','btn outline'):''}</div>
      <p class="cv-notice" role="status"></p></section>`,async id=>{
      const field=find('#cv-code'),status=find('.cv-notice');
      if(id==='cv-copy'){
        try{await navigator.clipboard.writeText(code);status.textContent='Tarjeta copiada. Pégala en el chat de tu grupo.'}
        catch{field.select();status.textContent='Copia el código seleccionado y compártelo con tu grupo.'}
      }
      if(id==='cv-send'){
        try{await navigator.share({text:`Mi camión en NorthFront · ${label(self.id)}\n${code}\nModo carrera → Mi convoy → Agregar compañero`})}
        catch(e){if(e.name!=='AbortError')status.textContent='Puedes copiar tu tarjeta y compartirla en el chat.'}
      }
    });
  }
  function add(){
    show(`${back()}<section class="cv-card cv-solo"><h1>Agregar compañero</h1>
      <p>Pega la tarjeta que te mandó un compañero del mismo grupo. Verás su camión antes de guardarlo.</p>
      <label for="cv-input">Código o mensaje con la tarjeta</label>
      <textarea id="cv-input" rows="3" maxlength="900" autocomplete="off" spellcheck="false" placeholder="NF1-…"></textarea>
      ${action('cv-preview','Ver tarjeta',primary)}<div class="cv-notice" role="status"></div></section><div class="cv-check"></div>`,id=>{
      const field=find('#cv-input'),status=find('.cv-notice'),box=find('.cv-check');
      const raw=field.value.match(/NF1-[A-Za-z0-9_-]{32}(?![A-Za-z0-9_-])/)?.[0];
      const v=decode(raw),prior=rivals.get(v?.id);
      if(id==='cv-preview'){
        box.innerHTML='';
        if(!v){status.textContent='Revisa que el código esté completo, desde NF1-.';return}
        if(v.group!==group){status.textContent='La tarjeta pertenece a otro grupo o a otra versión de la demo.';return}
        if(me(v.id)){status.textContent='Esta tarjeta es tuya. Pide la de un compañero.';return}
        if(!prior&&rivals.size>=60){status.textContent='Tu convoy tiene 60 compañeros. Quita una tarjeta antes de agregar otra.';return}
        if(prior&&(prior.week>v.week||prior.week===v.week&&prior.score!==null&&v.score===null)){status.textContent='Ya tienes una tarjeta más reciente.';return}
        status.textContent=prior?'Ya lo tienes en tu lista. Se actualizará su tarjeta.':'Verifica el apodo antes de agregarlo.';
        box.innerHTML=`<div class="cv-solo">${renderTruck(v,false)}${action('cv-accept',prior?'Actualizar tarjeta':'Agregar a mi convoy','btn solid full')}</div>`;
        const confirm=find('[data-cr="cv-accept"]');
        confirm.dataset.card=raw;
        box.scrollIntoView({block:'nearest'});
      }
      if(id==='cv-accept'&&v&&raw===find('[data-cr="cv-accept"]')?.dataset.card){
        rivals.set(v.id,v);persist();return home();
      }
    });
    find('#cv-input').oninput=()=>{find('.cv-check').innerHTML='';find('.cv-notice').textContent=''};
  }
  function contest(){
    const i=picks.length;
    if(i>=size)return results();
    const {prompt,choices,source,tip,lang,answerLang,instruction}=cases[i];
    const arrangements=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
    const order=arrangements[[...prompt].reduce((n,ch)=>(n*17+ch.charCodeAt(0))%65521,week)%6];
    let locked=false;
    show(`<div class="cr-row">${back()}<b class="pt-chip">Pregunta ${i+1} de 5</b></div>
      <section class="cv-card cv-solo">${progress(i,size)}<span class="eyebrow">${esc(source)}</span>
      <h1 lang="${lang}">${esc(prompt)}</h1><p>${esc(instruction)}</p>
      <div class="cv-answers">${order.map((n,j)=>action('cv-pick'+j,`<b>${'ABC'[j]}</b><span lang="${answerLang}">${esc(choices[n])}</span>`,'pt-choice')).join('')}</div>
      <small>Cuenta tu primera respuesta. Puedes salir y continuar esta semana.</small></section>`,id=>{
      if(id==='cv-next'&&locked)return contest();
      if(locked||!/^cv-pick[012]$/.test(id))return;
      locked=true;
      const chosen=order[+id.slice(-1)];picks.push(chosen);persist();
      const box=find('.cv-answers');
      box.innerHTML=`<div class="pt-verdict ${chosen?'pt-mistake':''}" role="status"><h2>${chosen?'Así se dice':'¡Correcto!'}</h2><b lang="${answerLang}">${esc(choices[0])}</b><p>${esc(tip)}</p></div>
        ${action('cv-next',i===4?'Ver resultado':'Siguiente',primary)}`;
      find('[data-cr="cv-next"]').focus();
    });
  }
  function results(){
    if(picks.length!==size)return home();
    show(`${back()}<section class="cv-card cv-solo"><span class="eyebrow">Reto de la semana · ${dates}</span><h1>${score()} de ${size} aciertos</h1>
      <p>Tu marca está guardada. Puedes compartirla con tu grupo. El lunes habrá un reto nuevo.</p>
      <div class="actions">${action('cv-share','Compartir mi marca',primary)}${action('cv-home','Ver clasificación')}</div>
      <h2>Repaso de respuestas</h2>${cases.map(({prompt,choices,tip,source,lang,answerLang},i)=>{
        if(i<club.entry.previous)return `<details><summary>Pregunta ${i+1} · ${picks[i]?'Para repasar':'✓ Correcta'}</summary><p>Reto anterior. Conservamos tu puntuación de esta semana.</p></details>`;
        return `<details><summary>${picks[i]?'Repasar':'✓'} · <span lang="${lang}">${esc(prompt)}</span></summary>
          <p class="small">${esc(source)}</p>
          ${picks[i]?`<p>Elegiste <span lang="${answerLang}">${esc(choices[picks[i]])}</span></p>`:''}
          <b lang="${answerLang}">${esc(choices[0])}</b><p>${esc(tip)}</p></details>`;
      }).join('')}</section>`);
  }
  home();
}


export {startConvoy};
