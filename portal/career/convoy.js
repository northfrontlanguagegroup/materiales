const convoyDeck=[
  ["Your full name is Rosa Luna. What’s your last name?", "Luna.", "Rosa.", "Rosa Luna.", "«Last name» pide solo el apellido. «Full name» pide el nombre completo."],
  ["You drive for Mesa Cargo and deliver to Pine Foods. Who’s your employer?", "Mesa Cargo.", "Pine Foods.", "Both companies.", "«Drive for» indica para quién trabajas. «Deliver to» indica a quién le entregas la carga."],
  ["Pickup 81, trailer 18, door 8. Which number identifies the trailer?", "18.", "81.", "8.", "«Trailer» es el remolque. «Pickup» identifica la recolección y «door» señala el andén."],
  ["The clerk asks, “How do you spell Reed?”", "R-E-E-D.", "It rhymes with need.", "It’s my last name.", "«Spell» significa deletrear. Di las letras una por una en lugar de explicar la pronunciación."],
  ["You’re collecting tires today. What brings you here?", "I’m here to pick up tires.", "I’m here to drop off tires.", "I’m here to buy fuel.", "«Pick up» significa recoger. «Drop off» significa dejar o entregar algo."],
  ["It’s your first visit. “Have you been here before?”", "No, I haven’t.", "Yes, I have.", "No, I won’t.", "Para responder a «Have you…?», usa «I have» o «I haven’t». Es tu primera visita."],
  ["Your badge says Ben. Your name is Dan. Correct the mistake.", "It should say Dan.", "It should say Ben.", "Both names are correct.", "«It should say» sirve para indicar qué debería decir un documento o letrero."],
  ["Born in Tulsa, raised in Austin, living in Dallas. Where’s home now?", "Dallas.", "Tulsa.", "Austin.", "«Born» indica dónde naciste y «raised» dónde creciste. «Living» indica dónde vives ahora."],
  ["The clerk needs your signature. Please ___ at the bottom.", "sign", "print your name", "write the date", "«Sign» significa firmar. «Print your name» pide escribir tu nombre con letra de molde."],
  ["You missed the clerk’s question. Ask to hear it again.", "Could you repeat that?", "Could you write it down?", "Could you spell your name?", "«Repeat» pide que lo digan otra vez. «Write it down» pide que lo anoten."],

  ["Your appointment is at a quarter past eight. What time is that?", "8:15.", "8:45.", "7:45.", "«A quarter» son quince minutos. «Past eight» los suma a las ocho."],
  ["Dispatch says, “Call me at ten to three.” When should you call?", "2:50.", "3:10.", "2:10.", "En la hora, «to» expresa los minutos que faltan para la siguiente hora."],
  ["Your 2 p.m. appointment moved up one hour. When is it now?", "1 p.m.", "3 p.m.", "2 p.m.", "«Move up» adelanta la cita. Una hora antes de las dos es la una."],
  ["They pushed your pickup back a day. It was Monday. Now it’s ___.", "Tuesday", "Sunday", "Monday", "«Push back» significa aplazar. Un día después del lunes es martes."],
  ["“We open at six.” Ask whether they mean morning or evening.", "Is that a.m. or p.m.?", "How long are you open?", "Which days are you open?", "«A.m.» indica la mañana y «p.m.» la tarde o noche en este ejemplo."],
  ["The office is closed from noon until one. When does it reopen?", "At 1 p.m.", "At noon.", "At 1 a.m.", "«Until» señala cuándo termina el cierre. «Noon» significa mediodía, así que reabren a la una de la tarde."],
  ["You arrived at 9:10 for a 9:30 appointment. Were you late?", "No, twenty minutes early.", "Yes, twenty minutes late.", "No, exactly on time.", "«Early» indica que llegaste antes de la hora acordada. «Late» indica que llegaste después."],
  ["You expect to arrive at seven. Dispatch asks for your ETA.", "Around seven.", "I left at six.", "I’ve waited an hour.", "«ETA» es la hora estimada de llegada. «Around» indica que la hora es aproximada."],
  ["The message says “by Friday.” Is Thursday too early?", "No, Thursday works.", "Yes, Friday only.", "Yes, wait until Saturday.", "«By Friday» significa a más tardar el viernes. También puedes hacerlo antes."],
  ["“Can you make it by three?” Your earliest arrival is four.", "No, four is the earliest.", "Yes, I’ll arrive by three.", "I can get there before three.", "«Make it by» pregunta si lograrás llegar a tiempo. «Earliest» marca la hora más temprana posible."],

  ["Dispatch says, “Use Gate B instead of Gate A.” Which gate?", "Gate B.", "Gate A.", "Either gate.", "«Instead of» significa en lugar de. Lo que aparece después de esa expresión se sustituye."],
  ["The dock changed from 12 to 20. Gate 8 stayed the same. Confirm both.", "Gate 8, Dock 20.", "Gate 8, Dock 12.", "Gate 20, Dock 8.", "«From… to…» muestra el cambio de andén. «Stayed the same» indica que la entrada sigue igual."],
  ["You’re delivering boxes. Which department accepts incoming goods?", "Receiving.", "Shipping.", "Billing.", "«Receiving» recibe mercancía, «shipping» gestiona los envíos y «billing» se encarga de la facturación."],
  ["They ordered twelve crates and received ten. How many are missing?", "We’re two crates short.", "We have two extra crates.", "We’re ten crates short.", "«Two crates short» significa que faltan dos cajas. «Extra» indica que sobran."],
  ["The receiver says, “We haven’t unloaded you yet.” What’s still pending?", "Taking the freight off.", "Putting the freight on.", "Booking the pickup.", "«Unload» significa descargar. Al final de una frase negativa, «yet» indica que algo sigue pendiente."],
  ["“Keep the original and leave us a copy.” What do you hand over?", "A copy.", "The original.", "Both documents.", "«Hand over» significa entregar. «Keep» indica qué documento debes conservar."],
  ["Dispatch wants you to call back once you’re empty. When is that?", "After they unload the trailer.", "Before they start unloading.", "While they load the trailer.", "«Once» aquí significa en cuanto. «Empty» describe el remolque cuando ya está vacío."],
  ["The boxes arrived wet. How do you report their condition?", "The cartons are wet.", "The cartons are missing.", "The cartons are dry.", "«Condition» pregunta por el estado de la mercancía. «Wet» significa mojado y «dry» significa seco."],
  ["The clerk says, “You’re next in line.” Who goes after the current driver?", "I do.", "The driver behind me.", "The driver two spots back.", "«Next in line» significa que te toca en cuanto termine la persona que está siendo atendida."],
  ["“The order is ready except for the chairs.” What’s missing?", "The chairs.", "Everything but the chairs.", "The entire order.", "«Except for» introduce la excepción. El resto del pedido ya está listo."],

  ["A rock cracked the glass in front of you. Which part?", "The windshield.", "The side window.", "The rearview mirror.", "«Windshield» es el parabrisas. «Side window» es la ventanilla lateral de la cabina."],
  ["“One headlight is out.” What does “out” mean here?", "It isn’t working.", "It’s too bright.", "It points too high.", "Al hablar de luces, «is out» indica que una luz no enciende."],
  ["You can’t lower the side window. It won’t ___.", "roll down", "roll up", "lock", "«Roll down» significa bajar la ventanilla. «Roll up» significa subirla."],
  ["The door closes but won’t stay shut. Which part holds it closed?", "The latch.", "The hinge.", "The step.", "«Latch» es el pestillo que mantiene cerrada la puerta. «Hinge» es la bisagra."],
  ["The mechanic asks, “When did the noise start?”", "Yesterday afternoon.", "Near the engine.", "It sounds like a whistle.", "«When» pide el momento. Para la ubicación usa «where» y para describir un sonido, «what does it sound like?»."],
  ["Which part wipes rain off the windshield?", "A wiper.", "A visor.", "A mirror.", "«Wipe» significa limpiar pasando algo sobre una superficie. «Wiper» es el limpiaparabrisas."],
  ["The metal edge of the wheel is scratched. The rubber is fine. What’s scratched?", "The rim.", "The tire.", "The mud flap.", "«Rim» es el rin de metal. «Tire» es la llanta de hule."],
  ["The heater cuts out sometimes. How often does it stop?", "From time to time.", "It never stops.", "It never starts.", "«Cut out» significa dejar de funcionar de repente. «Sometimes» indica que sucede de vez en cuando."],
  ["The shop replaced the mirror yesterday. Has the work been done?", "Yes, they installed another mirror.", "No, they only ordered it.", "No, they just checked it.", "«Replaced» significa que cambiaron la pieza. «Ordered» indicaría que solamente la pidieron."],
  ["You notice water dripping from the roof. Report what you see.", "The roof is leaking.", "The door is stuck.", "The roof is dented.", "«Leaking» indica una filtración. «Dented» describe una abolladura y «stuck» significa atorado."],

  ["“Pass me the whisk.” What is the cook asking for?", "A tool for beating eggs.", "A pan for frying eggs.", "A board for chopping onions.", "«Whisk» es un batidor de globo. «Beat the eggs» significa batir los huevos."],
  ["Keep the soup just below boiling. Let it ___.", "simmer", "freeze", "boil over", "«Simmer» significa cocinar a fuego lento. «Boil over» describe un líquido que hierve y se derrama."],
  ["The keys are on the nightstand. Where should you look?", "Beside the bed.", "Under the kitchen sink.", "Inside the oven.", "«Nightstand» es el buró o mesita de noche que suele estar junto a la cama."],
  ["“Can you set the table?” What are you being asked to do?", "Put out plates and forks.", "Move the table outside.", "Clear away the dirty plates.", "«Set the table» significa poner la mesa. «Clear the table» significa recogerla después de comer."],
  ["The game ended in a tie. Who won?", "Neither team.", "The home team.", "The visiting team.", "«A tie» es un empate. «Neither team» significa ninguno de los dos equipos."],
  ["Your brother has a daughter. She’s your ___.", "niece", "nephew", "cousin", "«Niece» significa sobrina. «Nephew» es sobrino y «cousin» puede significar primo o prima."],
  ["The cashier asks, “Would you like a receipt?” What are they offering?", "Proof of payment.", "A discount.", "A refund.", "«Receipt» es el comprobante de pago. «Refund» es un reembolso y «discount» significa descuento."],
  ["The hotel says breakfast is included. What does that mean?", "It’s part of the room rate.", "It costs extra.", "Breakfast isn’t available.", "«Included» indica que el desayuno ya forma parte de la tarifa del cuarto."],
  ["The city council postponed the meeting. What happened?", "They moved it to a later date.", "They held it early.", "They canceled it for good.", "«Postpone» significa posponer. «Cancel for good» significa cancelar definitivamente."],
  ["“The choir is rehearsing at church.” What are the singers doing?", "Practicing songs.", "Giving a speech.", "Selling tickets.", "«Choir» es un coro. «Rehearse» significa ensayar antes de una presentación."],

  ["I’ve worked for this company ___ 2021.", "since", "for", "during", "«Since» introduce el momento en que empezó algo. «For» introduce cuánto tiempo ha durado."],
  ["We’ve been waiting here ___ two hours.", "for", "since", "by", "«Two hours» expresa duración. Usa «for» para decir cuánto tiempo llevas esperando."],
  ["This route is ten miles ___ than the other one.", "shorter", "shortest", "short", "«Than» señala una comparación entre dos rutas. El comparativo de «short» es «shorter»."],
  ["“Did you ___ the office yesterday?”", "call", "called", "calling", "«Did» ya marca el pasado. Después de ese auxiliar se usa el verbo en su forma base."],
  ["The dispatcher usually ___ me before lunch.", "calls", "call", "calling", "«Usually» señala una rutina. Con un sujeto singular como «the dispatcher», «call» se convierte en «calls»."],
  ["I was checking the paperwork when the phone ___.", "rang", "ring", "ringing", "«Was checking» describe la acción en curso. «Rang» es el pasado de «ring» y señala la interrupción."],
  ["These keys belong to Maria. They’re ___.", "hers", "her", "she", "«Hers» significa de ella y sustituye al sustantivo. «Her» necesita un sustantivo en «her keys»."],
  ["If I had a bigger kitchen, I ___ cook more often.", "would", "will", "am", "Para imaginar una situación diferente en el presente, combina «if I had» con «would» y el verbo."],
  ["There isn’t ___ room in the cab for another bag.", "enough", "many", "a few", "«Room» aquí significa espacio y es incontable. «Enough room» significa suficiente espacio."],
  ["The driver ___ already left when I arrived yesterday.", "had", "has", "is", "«Had already left» expresa que la salida ocurrió antes de otra acción pasada, en este caso mi llegada."]
];
function startConvoy({c,frame,find,action,esc,icon,progress,toast,save,profile,groupKey,level,mastery,stamps,demo,garageParts,garageChoice,modelName,truckSVG}){
  // Cards are voluntary snapshots, not trusted scores or payment instructions.
  // They contain only enumerated equipment, a random public call sign and game stats.
  const keys=['Modelo','Pintura','Diseño','Acento','Rines','Accesorios','Escapes','Adorno','Luces','Caja','Remolque','Vinil','Rotulación'];
  const names=['Águila','Lince','Tornado','Halcón','Puma','Pantera','Bisonte','Rayo','Cometa','Toro','Cóndor','Fénix','Coyote','Jaguar','Lobo','Correcaminos'];
  const group=['individual','g2','g3','g4','av'].indexOf(groupKey)+(demo?10:0);
  const size=5;
  const date=new Date();
  const monday=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate()-(date.getDay()+6)%7);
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
  // Rotate through all six subjects over twelve weeks; each challenge uses five.
  const cases=Array.from({length:size},(_,n)=>{
    const pos=(week*size+n)%60;
    return convoyDeck[(pos%6)*10+Math.floor(pos/6)];
  });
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
    const [prompt,...row]=cases[i];
    const arrangements=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
    const order=arrangements[[...prompt].reduce((n,ch)=>(n*17+ch.charCodeAt(0))%65521,week)%6];
    let locked=false;
    show(`<div class="cr-row">${back()}<b class="pt-chip">Pregunta ${i+1} de 5</b></div>
      <section class="cv-card cv-solo">${progress(i,size)}<span class="eyebrow">Reto semanal · Sin reloj</span>
      <h1 lang="en">${esc(prompt)}</h1>
      <div class="cv-answers">${order.map((n,j)=>action('cv-pick'+j,`<b>${'ABC'[j]}</b><span lang="en">${esc(row[n])}</span>`,'pt-choice')).join('')}</div>
      <small>Cuenta tu primera respuesta. Puedes salir y continuar esta semana.</small></section>`,id=>{
      if(id==='cv-next'&&locked)return contest();
      if(locked||!/^cv-pick[012]$/.test(id))return;
      locked=true;
      const chosen=order[+id.slice(-1)];picks.push(chosen);persist();
      const box=find('.cv-answers');
      box.innerHTML=`<div class="pt-verdict ${chosen?'pt-mistake':''}" role="status"><h2>${chosen?'Así se dice':'¡Correcto!'}</h2><b lang="en">${esc(row[0])}</b><p>${esc(row[3])}</p></div>
        ${action('cv-next',i===4?'Ver resultado':'Siguiente',primary)}`;
      find('[data-cr="cv-next"]').focus();
    });
  }
  function results(){
    if(picks.length!==size)return home();
    show(`${back()}<section class="cv-card cv-solo"><span class="eyebrow">Reto de la semana · ${dates}</span><h1>${score()} de ${size} aciertos</h1>
      <p>Tu marca está guardada. Puedes compartirla con tu grupo. El lunes habrá un reto nuevo.</p>
      <div class="actions">${action('cv-share','Compartir mi marca',primary)}${action('cv-home','Ver clasificación')}</div>
      <h2>Repaso de respuestas</h2>${cases.map(([question,answer,b,d,tip],i)=>`<details><summary>${picks[i]?'Repasar':'✓'} · <span lang="en">${esc(question)}</span></summary>
        ${picks[i]?`<p>Elegiste <span lang="en">${esc([answer,b,d][picks[i]])}</span></p>`:''}<b lang="en">${esc(answer)}</b><p>${esc(tip)}</p></details>`).join('')}</section>`);
  }
  home();
}


export {startConvoy};
