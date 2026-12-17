// Las partidas son efímeras. Solo se registra el resultado al resolver los cuatro retos.
function careerArcade({frame,action,find,icon,esc,shuffle,speaker,stopVoice,c,groupKey,onReward,hub,game}){
  const titles={radio:'Radio de ruta',pairs:'Une las parejas',signs:'Busca el andén'};
  const total=4, advanced=groupKey==='av'||groupKey==='g3'||c.xp>=300;
  const primary='btn primary', choose=a=>shuffle(a)[0];
  let score,solved,finished;
  const statsHTML=()=>`<div class="ca-stats"><span>${solved} de ${total}</span>
    <div aria-hidden="true">${Array.from({length:total},(_,i)=>`<i class="${i<solved?'ca-hit':i===solved?'ca-now':''}"></i>`).join('')}</div>
    <span>${score} al primer intento</span></div>`;
  const shell=body=>`<section class="ca-game">
    <header class="ca-head"><div><span class="ca-kicker">Práctica de inglés</span><h1>${titles[game]}</h1></div>
    ${action('ca-hub',icon('list')+'Juegos','textbtn')}</header>
    ${statsHTML()}${body}</section>`;
  function render(html,act){
    frame(shell(html),true,(id,b)=>{
      if(id==='ca-hub'){stopVoice();return hub()}
      if(id==='ca-again'&&finished)return begin();
      if(!finished)act(id,b);
    });
  }
  function finish(last){
    if(finished)return;
    finished=true;
    stopVoice();
    const reward=onReward(game,score,total);
    render(`<section class="ca-end">
      <svg viewBox="0 0 112 84" width="112" height="84" aria-hidden="true">
        <path d="m11 10 18 9m54 0 18-9M5 34h14m74 0h14M12 57l15-7m58 0 15 7" fill="none" stroke="#42dbc8" stroke-linecap="round" stroke-width="5"/>
        <path fill="#cd7730" d="m44 43-13 36 16-4 9 8 9-8 16 4-13-36z"/>
        <circle cx="56" cy="33" r="31" fill="#ffbd53"/><circle cx="56" cy="33" r="24" fill="#ffdc85" stroke="#b96821" stroke-width="2"/>
        <path fill="#955018" d="m56 14 6 12 14 2-10 10 2 13-12-6-12 6 2-13-10-10 14-2z"/>
      </svg>
      <h2>${score===total?'¡Ronda perfecta!':'¡Ronda completa!'}</h2>
      <p>${score} de ${total} al primer intento. ${score<total?'Ya corregiste el resto.':'¡Qué buena racha!'}</p>
    </section><div class="ca-prize">${reward}</div>
    <div class="ca-controls">${action('ca-again','Jugar otra vez',primary)}${action('ca-hub','Ver juegos')}</div>
    <div class="ca-review"><b>Último acierto</b>${last}</div>`);
  }
  function begin(){
    score=solved=0;finished=false;
    if(game==='pairs')return pairs();
    const deck=game==='radio'?radioDeck():dockDeck();
    function turn(){
      const card=deck[solved], wrong=new Set();
      let done=false;
      const sound=game==='radio';
      const explanation=sound?`<p lang="en">${esc(card.q)}<br><b>${esc(card.answer)}</b></p>`:
        `<p lang="en">${esc(card.q)} · <b>Door ${card.answer}</b></p>`;
      const note=explanation+`<p>${esc(card.tip)}</p>`;
      const wave=[6,10,7,20,15,25,39,12,36,48,25,16,10,32,13,21,37,51,43,21,14,6,12,28,34,25,9,12,6];
      const panel=sound?`<section class="ca-radio">
        <div class="ca-signal"><span>Canal 19</span><span>Mensaje 0${solved+1}</span></div>
        <div class="ca-wave" aria-hidden="true">${wave.map((h,i)=>`<i style="height:${h}px;animation-delay:-${(i*7)%17/10}s"></i>`).join('')}</div>
        <div class="ca-controls">${action('ca-play',icon('speaker')+'Escuchar',primary)}${action('ca-slow','Más lento','btn ca-slow')}</div>
        <details class="ca-script"><summary>Ver transcripción</summary><p lang="en">${esc(card.q)}</p></details>
      </section>`:`<div class="ca-order"><span>Mensaje de despacho</span><p lang="en">${esc(card.q)}</p></div>`;
      const options=sound?card.choices.map((text,i)=>action('ca-option'+i,`<b aria-hidden="true">${'ABC'[i]}</b><span lang="en">${esc(text)}</span>`,'ca-choice')).join(''):
        card.choices.map(([n,label],i)=>action('ca-option'+i,dockArt(n,label),'ca-door')).join('');
      render(`${panel}
        <h2 class="ca-prompt">${sound?'Escucha y elige la respuesta que corresponde.':'Toca la puerta que indica el mensaje.'}</h2>
        <div class="${sound?'ca-options':'ca-yard'}">${options}</div>
        <div class="ca-response" role="status"></div>`,(id,b)=>{
        if(sound&&(id==='ca-play'||id==='ca-slow'))return speaker(card.q,id==='ca-slow',b);
        if(done){if(id==='ca-next')return turn();return}
        if(!id.startsWith('ca-option'))return;
        const i=Number(id.slice(9));
        if(wrong.has(i))return;
        stopVoice();
        const ok=(sound?card.choices[i]:card.choices[i][0])===card.answer;
        const response=find('.ca-response');
        if(ok){
          done=true;
          if(!wrong.size)score++;
          solved++;
          if(solved===total)return finish(note);
          find('.ca-stats').outerHTML=statsHTML();
          b.classList.add('ca-right');
          find(sound?'.ca-options':'.ca-yard').querySelectorAll('button').forEach(el=>el.disabled=true);
        }else{
          wrong.add(i);
          b.disabled=true;b.classList.add('ca-wrong');
        }
        response.innerHTML=`<div class="ca-note ${ok?'':'ca-retry'}"><b>${ok?wrong.size?'¡Corregido!':'¡Correcto!':'Inténtalo otra vez'}</b>
          ${ok?note:'<p>'+esc(card.tip)+'</p>'}
          ${ok?action('ca-next','Siguiente'+icon('arrow'),primary):''}</div>`;
        const target=ok?find('[data-cr="ca-next"]'):find('.ca-note');
        if(!ok)target.tabIndex=-1;
        target.focus({preventScroll:true});
        response.scrollIntoView({block:'nearest'});
      });
    }
    turn();
  }
  function radioDeck(){
    // La primera opción es la respuesta modelo. Las demás responden a otras preguntas plausibles.
    const base=[
      ['Where are you coming from?','I’m coming from Laredo.','I’m going to Dallas.','I’m at the gate.','«Coming from» pregunta por el lugar de salida. Para decir el destino usarías «going to».'],
      ['Where are you headed?','I’m headed to Houston.','I loaded in Laredo.','I’m from Mexico.','«Headed to» indica hacia dónde vas. Puedes contestar también con «I’m going to…».'],
      ['Where did you load?','I loaded in Laredo.','I’m delivering in Dallas.','I weighed the load yesterday.','«Did» sitúa la carga en el pasado. Para contestar afirmativamente, cambia «load» a «loaded» y di el lugar.'],
      ['What color is your trailer?','My trailer is white.','It’s 53 feet long.','My truck is at the gate.','«What color» pide el color de la caja. «White» significa blanco.'],
      ['Do you have the seal?','No, I don’t have it.','I’m at door seven.','I loaded in Texas.','«Seal» es el sello. Si te preguntan con «do you have…?», puedes contestar «Yes, I do» o «No, I don’t».'],
      ['Can I see your CDL and your medical card?','Here are both documents.','I’ve been driving for four years.','Here is the key.','Escucha «and». Te piden dos documentos. «Both» significa ambos.'],
      ['How far is the nearest truck stop?','It’s five miles away.','I have five hours left.','It’s five feet wide.','«How far» pide una distancia. «Miles away» expresa a cuántas millas queda el lugar.'],
      ['Do you have a spare tire?','Yes, I have one.','My trailer is blue.','I’m carrying tires to Dallas.','«A spare tire» es una llanta de refacción. «One» reemplaza el objeto para no repetirlo.']
    ];
    const focus={
      g2:[
        ['What do you do?','I’m a driver.','I’m from Mexico.','I’m at the warehouse.','«What do you do?» pregunta por tu oficio. Antes de «driver» necesitas «a».'],
        ['Are you driving right now?','No, I’m parked.','I drove yesterday.','I drive a blue truck.','«Right now» significa ahora mismo. La respuesta describe tu situación actual. «Parked» significa estacionado.'],
        ['What is your nationality?','I’m Mexican.','I’m a driver.','I’m going to Mexico.','«Nationality» se responde con el gentilicio. Para México se dice «Mexican».']
      ],
      g4:[
        ['How many bottles of water?','Six bottles.','At the store.','In six minutes.','«How many» va con unidades que puedes contar. Aquí cuentan botellas de agua.'],
        ['Where are you from?','I’m from Mexico.','I’m headed to Texas.','I’m in Texas now.','Usa «from» para tu origen, «to» para tu destino e «in» para tu ubicación.'],
        ['How many hours have you driven today?','I’ve driven four hours today.','I have four hours left.','I’ve been a driver for four years.','«Have you driven today» pide las horas ya manejadas hoy. «Left» habla de las que te quedan.']
      ],
      av:[
        ['Where is your medical card?','It’s in my wallet.','It expires in June.','My insurance covers it.','«Where» asks for the location of the document. «In my wallet» places it inside your wallet.'],
        ['What do you call the money you pay for insurance?','The premium.','The deductible.','The claim.','The payment for coverage is the premium. A claim is a request for payment under the policy.'],
        ['How would you ask me to speak more slowly?','Could you speak more slowly, please?','Could you repeat that at the same speed?','Could you speak a little louder?','«More slowly» changes the pace. «Louder» changes the volume. «Could you…?» makes the request polite.']
      ],
      g3:[
        ['How long is your trailer?','My trailer is 53 feet long.','I’ve had it for three years.','My load weighs 15 tons.','«How long is» + un objeto pregunta por su longitud. Di la cantidad, la unidad y «long».'],
        ['How many hours until your appointment?','My appointment is in seven hours.','I arrived seven hours ago.','I’ve waited for seven hours.','«Until» señala lo que falta. «In» + duración ubica la cita en el futuro. «Ago» mira al pasado.'],
        ['Which gas station is closer, the one on the left or the one on the right?','The one on the right is closer.','The one on the right is cheaper.','The one on the left is bigger.','«Closer» compara distancia, «cheaper» compara precio y «bigger» compara tamaño.']
      ],
      individual:[
        ['When did you weigh your load?','I weighed it two hours ago.','It weighs 15 tons.','I weighed it in Laredo.','«When» pide el momento del pesaje. «Two hours ago» significa hace dos horas.'],
        ['How long have you been waiting?','I’ve been waiting for an hour.','I’ll come back in an hour.','I have an hour left.','«Have been waiting» describe una espera que continúa. «For» introduce la duración.'],
        ['How long have you been a driver?','I’ve been a driver for four years.','I’ve been driving for four hours today.','I’m leaving in four hours.','«Been a driver» trata de tu experiencia en el oficio. «Been driving» describe la actividad de manejar.']
      ]
    };
    const hard=[
      ['How many hours do you have left on your clock?','I have five hours left.','I started five hours ago.','I’ve driven five hours today.','«Left» aquí significa restantes. «Ago» indica hace cuánto pasó algo.'],
      ['What would you do if you could not find the correct warehouse to deliver your load?','I would call my dispatcher.','I called the warehouse yesterday.','I found it this morning.','«What would you do if…?» abre una situación hipotética. Para responder usa «I would» + verbo base.'],
      ['How long is your trailer, and how heavy is your load?','It’s 53 feet long. The load weighs 15 tons.','It’s 53 feet long. I have five hours left.','It’s 8 feet wide. The load weighs 15 tons.','Escucha las dos medidas. «Long» pide longitud, «heavy» pide peso y «wide» indicaría ancho.'],
      ['How long have you been a B1 driver?','I’ve been a B1 driver since 2021.','I trained for three months.','I drove for five hours yesterday.','Para una actividad que sigue vigente, «since» introduce la fecha de inicio y «for» la duración.']
    ];
    const rows=[...shuffle(focus[groupKey]||focus.individual).slice(0,2),choose(base)];
    rows.push(advanced?choose(hard):choose(base.filter(q=>!rows.includes(q))));
    return shuffle(rows).map(([q,answer,b,d,tip])=>({q,answer,tip,choices:shuffle([answer,b,d])}));
  }
  function dockDeck(){
    const numbers=['twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
    const doors=()=>{const n=choose([10,14,18,23,31,36]);return [n,n+1,n+2]};
    const info=(q,tip,nums,labels,i)=>({q,tip,choices:nums.map((n,k)=>[n,labels[k]||'DOCK']),answer:nums[i]});
    const a=shuffle([12,13,14,15,16,17,18,19,20]).slice(0,3), n=a[0];
    const displayed=shuffle(a);
    const number=info('Your pickup is at door '+numbers[n-12]+'.','«Pickup» es la recolección. En este mensaje «'+numbers[n-12]+'» corresponde al número '+n+'.',displayed,[],displayed.indexOf(n));
    const d=doors(), left=choose([true,false]), i=choose([0,1]);
    const direction=advanced?
      info('Use the dock immediately to the '+(left?'left':'right')+' of door '+d[i+(left?1:0)]+'.','Ubica primero la puerta de referencia. «Immediately to the '+(left?'left':'right')+'» significa justo a su '+(left?'izquierda.':'derecha.'),d,[],i+(left?0:1)):
      info('Your dock is on the far '+(left?'left':'right')+'.','«On the far '+(left?'left':'right')+'» indica la puerta del extremo '+(left?'izquierdo.':'derecho.'),d,[],left?0:2);
    const rows=[
      ['The load is ready for pickup. Find shipping.','SHIPPING','«Shipping» es el área de envíos. Ahí sale la carga que vienes a recoger.'],
      ['Where is the receiving department?','RECEIVING','«Receiving» viene de «receive», recibir. Es la zona que recibe las entregas.'],
      ['Take this return to the returns dock.','RETURNS','«Return» es una devolución. En la bodega, «returns» señala el área de devoluciones.']
    ];
    const [order,area,tip]=choose(rows), areas=shuffle(rows.map(r=>r[1]));
    const warehouse=info(order,tip,doors(),areas,areas.indexOf(area));
    const hour=choose([7,8,9,10]), times=shuffle(['15','30','45']), offset=choose([0,1,2]);
    const minute=['15','30','45'][offset];
    const word=['seven','eight','nine','ten','eleven'];
    const clock=['a quarter past '+word[hour-7],'half past '+word[hour-7],'a quarter to '+word[hour-6]][offset];
    const time=info('Your new appointment is at '+clock+' a.m.', '«'+clock+'» indica las '+hour+':'+minute+'. «Past» cuenta minutos después de la hora. «To» cuenta los que faltan para la siguiente.',
      doors(),times.map(m=>hour+':'+m+' AM'),times.indexOf(minute));
    const states=shuffle(['OPEN','CLOSED','RESERVED']);
    const state=info('Find the open dock.','«Open» significa abierto. «Closed» quiere decir cerrado y «reserved», reservado.',doors(),states,states.indexOf('OPEN'));
    const ids=doors(), codes=shuffle(['TX','AZ','CA']), code=choose(codes);
    const dispatch=info('Your shipment is bound for '+({TX:'Texas',AZ:'Arizona',CA:'California'})[code]+'. Find the matching dock.',
      '«Bound for» indica el destino del embarque. TX corresponde a Texas, AZ a Arizona y CA a California.',ids,codes,codes.indexOf(code));
    return shuffle(advanced?[direction,time,choose([number,warehouse]),dispatch]:[number,direction,warehouse,choose([state,dispatch])]);
  }
  function dockArt(n,label){
    const color=({OPEN:'#086856',CLOSED:'#a43f2b',RESERVED:'#795015'})[label]||'#193549';
    return `<svg viewBox="0 0 150 175" aria-hidden="true">
      <path fill="#bacbd1" d="M0 0h150v140H0z"/>
      <path stroke="#94aeb8" stroke-width="118" stroke-dasharray="2 6" d="M0 62h150" opacity=".5"/>
      <rect y="135" width="150" height="40" fill="#536675"/>
      <path fill="#ffcb67" d="M17 139h5l-6 36H8zm111 0h5l9 36h-8z"/>
      <rect x="10" y="12" width="130" height="28" rx="3" fill="${color}"/>
      <path fill="#647481" d="m12 47 129-1 8 90H19z"/>
      <path fill="#172d40" d="M10 135V45h130v90z"/>
      <path fill="#d8e3ea" d="M21 55h108v66H21z"/>
      <path d="M21 67h108M21 79h108M21 91h108M21 103h108M21 115h108" stroke="#a0b6c2" stroke-width="3"/>
      <path fill="#eef6f9" d="M44 63h62v46H44z"/>
      <path stroke="#0e2133" stroke-width="7" d="M24 125v13m102-13v13"/>
      <path stroke="#ffbd50" stroke-width="6" d="M9 111v28m132-28v28"/>
      <g font-family="Arial,sans-serif" font-weight="800" text-anchor="middle">
        <text x="75" y="32" font-size="17" fill="#fff">${label}</text>
        <text x="75" y="100" font-size="40" fill="#16324a">${n}</text>
      </g>
      <path d="M69 165v-10h-8l14-11 14 11h-8v10z" fill="#fff8e5"/>
    </svg><span class="ca-sr" lang="en">Door ${n}, ${label}</span>`;
  }
  function pairs(){
    const common=[
      ['Trailer','Caja','My trailer is white.'],['Driver','Operador','I’m a truck driver.'],
      ['Load','Carga','My load weighs 15 tons.'],['Seal','Sello','I don’t have the seal.'],
      ['Dock','Andén','I’m at dock twelve.'],['Warehouse','Bodega','Where is the warehouse?'],
      ['Tire','Llanta','I have a spare tire.'],['Gate','Caseta de acceso','I’m at the gate.'],
      ['Mirrors','Espejos','The mirrors are clean.'],['Windshield','Parabrisas','My windshield is dirty.'],
      ['Truck stop','Paradero','The truck stop is five miles away.'],['Cab','Cabina','My jacket is in the cab.']
    ];
    const tech=[
      ['Bill of lading','Carta de porte','Here is the bill of lading.'],['Dispatcher','Despachador','I’ll call my dispatcher.'],
      ['Loading dock','Andén de carga','The loading dock is on your left.'],['Freight','Mercancía','The freight is ready for pickup.'],
      ['Flatbed','Plataforma','The steel is on a flatbed.'],['Mudflap','Lodera','The left mudflap is missing.'],
      ['Pickup time','Hora de recolección','Has the pickup time changed?'],['Appointment','Cita','I have an appointment at seven.'],
      ['Tail lights','Luces traseras','My tail lights are working.'],['Fuel gauge','Indicador de combustible','The fuel gauge reads half full.'],
      ['Delivery receipt','Recibo de entrega','Could you sign the delivery receipt?'],['Detour','Desvío','The detour added an hour.']
    ];
    const words=shuffle(advanced?tech:common).slice(0,total);
    const spanish=shuffle(words),matched=new Set(),missed=new Set();
    if(spanish.every((w,i)=>w===words[i]))spanish.push(spanish.shift());
    // Both lists stay visible and keep their positions. The student may start on either side.
    let active=null;
    const context=([en,es,line])=>`<p><b lang="en">${esc(en)}</b> · ${esc(es)}</p><p lang="en">${esc(line)}</p>`;
    const tile=(side,n)=>action('ca-'+side+n,`<span lang="${side}">${esc(side==='en'?words[n][0]:spanish[n][1])}</span>`,'ca-tile');
    const cards=words.map((_,i)=>tile('en',i)+tile('es',i)).join('');
    render(`<h2 class="ca-prompt">Toca una palabra y luego su traducción.</h2>
      <div class="ca-board"><b>Inglés</b><b>Español</b>${cards}</div>
      <div class="ca-response" role="status"><div class="ca-note ca-guide">Empieza en cualquiera de las columnas. Toca otra palabra del mismo lado para cambiar tu selección.</div></div>`,
      (id,button)=>{
        const match=/^ca-(en|es)([0-3])$/.exec(id);
        if(!match)return;
        const side=match[1],n=+match[2],word=side==='en'?words[n]:spanish[n];
        if(matched.has(word))return;
        const response=find('.ca-response');
        const board=find('.ca-board');
        board.querySelectorAll('.ca-mismatch').forEach(b=>b.classList.remove('ca-mismatch'));
        if(!active||active.side===side){
          if(active){
            active.button.classList.remove('ca-picked');
            active.button.setAttribute('aria-pressed','false');
          }
          if(active?.button===button){
            active=null;
            response.innerHTML='<div class="ca-note ca-guide">Toca una palabra para empezar.</div>';
            return;
          }
          active={side,word,button};
          button.classList.add('ca-picked');button.setAttribute('aria-pressed','true');
          response.innerHTML=`<div class="ca-note ca-guide">Busca en ${side==='en'?'español':'inglés'} la pareja de “${esc(word[side==='en'?0:1])}”.</div>`;
          return;
        }
        if(active.word!==word){
          missed.add(active.word);
          button.classList.add('ca-mismatch');
          response.innerHTML=`<div class="ca-note ca-retry"><b>Intenta con otra palabra de la misma columna.</b>
            <p>La selección en amarillo sigue activa.</p><p lang="en">${esc(active.word[2])}</p></div>`;
          return;
        }
        matched.add(word);solved++;
        if(!missed.has(word))score++;
        if(solved===total)return finish(context(word));
        for(const b of [active.button,button]){
          b.disabled=true;b.classList.remove('ca-picked');b.classList.add('ca-found');
          b.removeAttribute('aria-pressed');b.insertAdjacentHTML('beforeend',icon('check'));
        }
        active=null;
        find('.ca-stats').outerHTML=statsHTML();
        response.innerHTML=`<div class="ca-note"><b>¡Bien! Elige otra pareja.</b>${context(word)}</div>`;
        board.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
      });
    find('.ca-board').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));

  }
  begin();
}

export {careerArcade};
