// Vocabulary identity is shared across views, levels and cab configurations.
const front=[
[95,56,"Exhaust stack","tubo de escape","Which vertical pipe carries exhaust gases away?","The exhaust stack is rattling.","El tubo de escape está traqueteando.","Busca el tubo alto que sale detrás de la cabina."],
[300,84,"Marker light","luz de posición","One small amber lamp on the roof is out.","A roof marker light is out.","Una luz de posición del techo no enciende.","Es una de las luces pequeñas sobre el parabrisas."],
[51,152,"Side mirror","espejo lateral","Which glass shows traffic behind you?","My right side mirror is cracked.","Mi espejo lateral derecho está estrellado.","Te permite ver atrás y a un lado."],
[215,147,"Windshield","parabrisas","A stone cracked the large glass in front.","There’s a chip in my windshield.","Mi parabrisas tiene una pequeña picadura.","Es el vidrio grande al frente del conductor."],
[395,182,"Windshield wiper","limpiaparabrisas","Which moving blade clears rain from the glass?","The windshield wiper leaves streaks.","El limpiaparabrisas deja rayas.","Barre las gotas del cristal delantero."],
[300,236,"Hood","cofre","What panel covers the engine on this truck?","There’s a dent in the hood.","Hay una abolladura en el cofre.","Es la cubierta que se levanta para ver el motor."],
[109,259,"Air cleaner","filtro de aire","This cylinder filters air entering the engine.","The air cleaner housing is dented.","La carcasa del filtro de aire está abollada.","Busca el cilindro metálico al lado del cofre."],
[300,319,"Grille","parrilla","Air flows through these bars toward the radiator.","There are leaves stuck in the grille.","Hay hojas atoradas en la parrilla.","Busca las barras verticales en el centro del frente."],
[439,328,"Headlight","faro delantero","This main lamp lights up the road ahead.","The left headlight is out.","El faro delantero izquierdo no enciende.","Busca la luz principal al lado de la parrilla."],
[149,402,"Fog light","faro de niebla","Which low lamp is designed for fog?","The fog light lens is cracked.","El lente del faro de niebla está estrellado.","Busca la luz redonda en la defensa."],
[300,405,"License plate","placa de circulación","This plate shows the truck’s registration number.","The front license plate is dirty.","La placa delantera está sucia.","Busca la matrícula en la parte baja del frente."],
[389,404,"Front bumper","defensa delantera","This wide metal bar sits below the grille.","The front bumper is scratched.","La defensa delantera está rayada.","Es la barra horizontal ancha del frente."]
];
const rear=[
  [300, 35, "Identification lights", "luces de identificación", "Which three red lights sit together at the top?", "The center identification light is out.", "La luz de identificación del centro está apagada.", "Busca las tres luces rojas juntas en la parte superior."],
  [212, 94, "Rear door", "puerta trasera", "Which large panel swings open to unload freight?", "The left rear door won’t open.", "La puerta trasera izquierda no abre.", "Elige uno de los paneles grandes que se abren."],
  [451, 143, "Door hinge", "bisagra de la puerta", "The door pivots on this small metal joint.", "The top door hinge is bent.", "La bisagra superior de la puerta está doblada.", "Busca la unión de metal entre la puerta y el marco lateral."],
  [347, 127, "Locking bar", "barra de cierre", "This vertical rod keeps the trailer door shut.", "The locking bar is stuck.", "La barra de cierre está atorada.", "Busca la barra vertical que asegura la puerta."],
  [222, 241, "Door handle", "manija de la puerta", "You grab this horizontal lever to open the door.", "The door handle feels loose.", "La manija de la puerta se siente floja.", "Es la palanca horizontal que sujetas con la mano."],
  [343, 319, "Reflective tape", "cinta reflejante", "This red and white strip reflects headlights.", "The reflective tape is peeling off.", "La cinta reflejante se está despegando.", "Busca una franja de cuadros rojos y blancos."],
  [240, 344, "License plate", "placa de circulación", "This small plate displays the trailer’s registration number.", "The license plate is covered in mud.", "La placa está cubierta de lodo.", "Es la placa rectangular donde va la matrícula."],
  [444, 344, "Tail light", "luz trasera", "This round red lamp sits below the doors.", "The right tail light is out.", "La luz trasera derecha no enciende.", "Busca la lámpara roja y redonda debajo de las puertas."],
  [155, 378, "Mud flap", "lodera", "This flexible panel catches spray behind the tires.", "The left mud flap is torn.", "La lodera izquierda está rasgada.", "Es la pieza flexible que cuelga detrás de las llantas."],
  [313, 403, "Rear underride guard", "defensa trasera antiempotramiento", "Which rigid crossbar hangs below the trailer’s frame?", "There’s a dent in the rear underride guard.", "La defensa trasera antiempotramiento tiene una abolladura.", "Busca la barra metálica más baja, de lado a lado."]
];
function sideCards(c,garageChoice){
  const m=garageChoice(c,'Modelo'), aero=[1,4,5].includes(m), flat=m===3;
  const [door,ax,sleeperX,sleeperY,stackX]=[
    [183,108,339,106,272],[175,109,337,108,432],[190,101,350,122,278],[65,113,195,107,269],
    [183,108,338,130,435],[168,111,340,103,433],[162,125,316,119,254],[183,107,344,80,283]
  ][m];
  const cards=[];
  function part(x,y,en,es,hint,context,example,meaning){
    cards.push({x,y,en,es,hint,context,example,meaning});
  }
  part(door-(aero?3:6),flat?117:m===5?139:aero?132:122,
    'Side mirror','espejo lateral','Te permite ver lo que viene por un costado.',
    'Which glass shows traffic behind you?',
    'My left side mirror is cracked.','Mi espejo lateral izquierdo está estrellado.');
  part(door+45,120,'Driver’s side window','ventanilla del conductor','Es el vidrio que bajas para hablar con el oficial.',
    'Which glass rolls down beside the driver?',
    'The driver’s side window won’t roll down.','La ventanilla del conductor no baja.');
  part(door+34,176,'Driver’s door','puerta del conductor','La abres para entrar a la cabina.',
    'Which panel opens to let you into the cab?',
    'The driver’s door won’t close.','La puerta del conductor no cierra.');
  part(sleeperX,sleeperY,'Sleeper window','ventana del camarote','Es el vidrio que está junto al área de descanso.',
    'Rain leaks through the glass beside the bunk.',
    'The sleeper window is leaking.','Entra agua por la ventana del camarote.');
  part(42,266,'Front bumper','defensa delantera','Es la pieza horizontal más baja al frente de la unidad.',
    'The bar below the headlights is dented.',
    'There’s a dent in my front bumper.','Mi defensa delantera tiene una abolladura.');
  part(flat?217:m===6?216:210,aero?255:247,'Cab step','escalón de la cabina','Ahí apoyas el pie para subir al tracto.',
    'The metal foothold below the door is loose.',
    'The top cab step is loose.','El escalón superior de la cabina está flojo.');
  part(499,215,'Fifth wheel','quinta rueda','Es la placa que conecta el tracto con la caja.',
    'Which plate connects the tractor and trailer?',
    'The mechanic checked the fifth wheel.','El mecánico revisó la quinta rueda.');
  part(ax,232,'Steer tire','llanta direccional','Busca el caucho de la rueda delantera que gira al dar vuelta.',
    'The rubber on the steering axle is wearing unevenly.',
    'The left steer tire is wearing unevenly.','La llanta direccional izquierda se está desgastando de manera dispareja.');
  part(539,243,'Wheel rim','rin','Es el aro de metal donde se monta la llanta.',
    'The metal ring that holds the tire is bent.',
    'The rear wheel rim is bent.','El rin trasero está doblado.');
  if(!aero)part(m===6?336:350,245,'Fuel tank','tanque de combustible','Es el depósito de diésel que se ve debajo del camarote.',
    'Which cylinder stores diesel?',
    'There’s a leak in the fuel tank.','Hay una fuga en el tanque de combustible.');
  if(!aero||garageChoice(c,'Escapes'))part(stackX,77,'Exhaust stack','tubo de escape','Es el tubo vertical que expulsa los gases del motor.',
    'Which vertical pipe carries exhaust gases away?',
    'The exhaust stack is rattling.','El tubo de escape está traqueteando.');
  if(garageChoice(c,'Accesorios')<2)part(ax-(m===6?66:aero?52:57),aero?211:215,
    'Headlight','faro delantero','Es una luz principal que ilumina el camino.',
    'This light illuminates the road ahead.',
    'My left headlight is out.','Mi faro izquierdo no enciende.');
  return cards;
}

const partNames=new Set([...front,...rear].map(row=>row[2]).concat(sideCards({},()=>0).map(row=>row.en)));
function masteredParts(c){
  return [...partNames].filter(name=>c.partSkills?.[name]===3).length;
}
function openPartsLab({c,frame,find,action,icon,esc,shuffle,progress,toast,save,commit,leave,leaveLabel,onLeave,onMaster,garageChoice,garagePaint,truckSVG}){
  let nfRigSeq=0;
function nfFront(c){
  // A common teaching diagram. The painted panels, lights and roof follow the selected cab.
  const id='front'+(++nfRigSeq)+'_',ink='#102236', white='#f8fcff',paint=garagePaint(c,'Pintura'),
    trim=garagePaint(c,'Acento'),m=garageChoice(c,'Modelo'),aero=[1,4,5,7].includes(m),
    bulbs=['#ffad33','#ff8e00','#38cfff','#ff3030'][garageChoice(c,'Luces')];
  const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const rect=(x,y,w,h,r,f,s='none',b=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
  const dot=(x,y,r,f,s='none',b=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
  const pair=s=>s+`<g transform="translate(600 0) scale(-1 1)">${s}</g>`;
  let defs='';
  function grad(key,colors,across=false){
    defs+=`<linearGradient id="${id+key}" x2="${across?1:0}" y2="${across?0:1}">${colors.split(' ').map(stop=>{
      const [offset,color]=stop.split(':');return `<stop offset="${offset}%" stop-color="${color}"/>`
    }).join('')}</linearGradient>`;
    return `url(#${id+key})`;
  }
  const tint=p=>'#'+paint.slice(1).match(/../g).map(v=>Math.round(parseInt(v,16)*(1-Math.abs(p))+Math.max(0,p)*255).toString(16).padStart(2,'0')).join('');
  const reflections='0:#354c62 6:#c9ddeb 12:#ffffff 18:#879eb2 31:#dbf1ff 43:#fffde8 45:#374e63 52:#22354b 58:#8498af 74:#edf8ff 88:#8899ad 94:#d8ecf3 100:#26374f';
  const chrome=grad('c',reflections),tube=grad('t',reflections,true);
  const bar=grad('b','0:#344356 6:#f9ffff 10:#92a9bb 30:#d8ebf7 48:#fffbef 50:#728394 54:#394b5c 75:#8ba7b6 93:#cbdaea 100:#53677d');
  const panel=grad('body',`0:${tint(-.55)} 3:${paint} 9:${tint(.3)} 25:${paint} 50:${tint(.12)} 75:${paint} 91:${tint(.3)} 97:${paint} 100:${tint(-.55)}`,true);
  const fender=grad('f',`0:${tint(.24)} 4:${tint(.65)} 9:${paint} 34:${tint(-.18)} 64:${paint} 95:${tint(-.59)} 100:${paint}`);
  const glass=grad('g','0:#051221 17:#162b44 54:#48718c 78:#7095a6 79:#1b3954 96:#112134 100:#445c6f');
  const tire=grad('ty','0:#070e1d 12:#30384a 43:#202d3d 75:#142130 100:#060913',true);
  const stack=garageChoice(c,'Escapes')===2?tire:tube;
  const lamp=(x,y)=>rect(x-10,y-6,20,12,5,chrome,ink,1.4)+rect(x-8,y-4,16,8,4,bulbs,'#6c4117')+rect(x-5,y-3,10,3,1.5,'#fffbd6');
  const head=x=>rect(x-15,318,30,22,5,glass,ink,2)+rect(x-13,320,26,18,4,bar)+
    rect(x-10,322,20,12,4,'#fffce6')+times(5,i=>path(`M${x-8+4*i} 322v14`,'none','#bdbeb480',.8))+dot(x,328,4,white);
  const bottom=rect(146,348,308,80,12,'#0c1726')+rect(157,424,286,13,6,tire)+pair(
    rect(105,325,78,128,14,tire,'#091326',3)+times(6,i=>path(`M${115+i*11} 414v30l3 6`,'none','#060e16',3)+path(`M${117+i*11} 422v22`,'none','#536074',1))+
    `<g transform="translate(95 0)">${rect(-11,31,22,274,3,stack,ink,1.7)}
    ${path('M-11 31l22-14v17h-22',stack,ink,1.6)}${path('M-11 31l22-14q-8 13-22 14',ink,'#c1cfdb',2)}
    ${rect(-13,90,26,6,2,chrome,ink)}${rect(-12,102,24,150,4,tube,ink)}
    ${times(22,i=>path(`M-8 ${108+5*i}h16`,'none',ink,1.7))}</g>`
  );
  const roofShape=aero?'M135 114Q137 51 190 30Q240 10 300 11Q360 10 410 30Q463 51 465 114Z':
    'M142 112V69Q142 48 169 45L205 43L224 29H376L395 43L431 45Q458 48 458 69V112Z';
  const cab=path(roofShape,panel,ink,3)+pair(
    path(aero?'M165 68Q180 27 276 18L195 57Z':'M160 54H440L407 60H188Z','#ffffff30')+
    rect(144,26,12,42,4,tube,ink)+dot(150,35,13,tube,ink,2)+dot(150,35,10,glass,white)+dot(150,37,5,ink))+
    path('M120 306L131 104Q132 64 166 62H434Q468 64 469 104L480 306Z',panel,ink,3)+
    path('M134 105L465 105L457 121H143Z','#05162488')+
    path('M145 70Q300 58 455 70L470 87L452 105Q300 92 148 105L130 87Z',chrome,ink,2)+
    path('M139 82Q300 63 461 82L451 96Q300 82 149 96Z',ink)+
    [161,254,300,346,439].map(x=>lamp(x,78+Math.round(Math.abs(300-x)/20))).join('')+
    pair(path('M151 111Q151 104 164 104H288Q295 104 295 111V190L289 196L148 204Q140 204 141 195Z',glass,ink,5)+
    path('M157 113H212L147 185L152 125ZM229 113H244L163 197L151 198Z','#c5ecff23')+
    path('M148 170L161 167L175 169L187 160L210 166L239 157L257 160L275 155L293 163V190L147 198Z','#1224356e')+
    path('M158 112H286M147 200L286 193','none','#c3eaff7a',1.5)+
    path('M164 209L207 183L265 182M169 184L271 180','none','#091421',5)+
    path('M168 182L270 178','none','#99b6c5',1.4)+dot(166,208,5,chrome,ink)+
    path('M132 106L126 195V258','none',tint(-.56),3))+
    rect(298,104,4,97,2,tube);
  const mirrors=pair(
    path('M135 122L51 95V217L127 196M51 217L136 240','none',ink,9)+
    path('M135 121L51 94V216L127 195M51 216L136 239','none','#9bb6c5',5)+
    path('M134 119L51 92V214L126 193','none',white,1.8)+
    rect(32,104,38,88,10,tube,ink,2.5)+rect(37,109,28,77,7,glass,ink,2)+
    path('M41 118Q41 112 47 112H62L42 160Z','#dbf6ff52')+dot(52,206,17,tube,ink,2)+dot(52,206,13,glass,'#5c7180')+
    rect(87,215,45,92,10,tube,ink,2)+rect(85,215,49,11,5,chrome,ink)+rect(85,270,49,7,2,chrome,ink)+
    times(5,i=>path(`M94 ${231+3*i}h31`,'none',ink,1.5))+path('M94 248V265','none',white,2)
  );
  const body=path('M138 303L176 226Q181 211 213 211L300 205L387 211Q419 211 424 226L462 303L428 380H172Z',panel,ink,2.5)+
    path('M173 237Q180 217 208 217L300 210L392 217Q420 217 427 237Q300 194 173 237Z',tint(.52))+
    pair(path('M201 220L208 279L220 265L271 247Z','#ffffff23')+
    path('M160 260L201 227L202 296L180 319Z',tint(-.26))+
    (garageChoice(c,'Diseño')?path('M169 248L204 227L197 286L158 303Z',trim):'')+
    path(aero?'M85 378L94 321Q104 284 151 279L211 285L218 377Z':'M84 377L91 305Q92 286 115 281L194 278Q211 278 216 294V377Z',fender,ink,2.5)+
    path('M101 307Q114 283 186 288','none','#fff6',3)+
    rect(91,310,101,39,aero?17:8,chrome,ink,2)+rect(96,314,91,31,6,ink)+rect(99,318,8,22,3,bulbs)+head(125)+head(161)+
    rect(108,353,76,5,2,tint(-.6))+rect(108,360,76,2,1,tint(.2)));
  const face=rect(199,253,202,138,aero?29:14,bar,ink,3)+rect(209,262,182,117,aero?22:8,ink,'#d7e6f2',2)+
    times(21,i=>path(`M217 ${270+5*i}H383`,'none','#40586a',1.4))+
    times(aero?8:14,i=>rect(221+i*(aero?21.5:11.8),266,aero?6:4,108,1,tube))+
    (m===7?path('M214 270L300 327L386 270M214 300L300 357L386 300','none','#d3e6f0',4):'')+
    rect(295,263,10,115,2,tube,ink)+path('M277 256L300 251L323 256L300 276Z',chrome,ink,1.5)+
    path('M284 257H316L300 269Z',paint,ink);
  const bumper=path('M71 385L92 372H508L529 385V418L512 427H88L71 418Z',bar,ink,3)+
    pair(path('M85 384H191L177 419H86Z','#0b2e4a55')+
    path('M83 389H195L179 416H83Z',ink)+rect(97,395,26,12,4,bulbs,'#526678',1.5)+
    dot(149,402,14,chrome,ink,2)+dot(149,402,10,'#f8eed2',ink)+dot(149,402,7,white)+
    dot(211,386,3,tube,ink)+dot(211,413,3,tube,ink)+rect(227,394,24,9,4,ink,'#b7ccdf'))+
    rect(260,382,80,44,4,tire,ink,2)+rect(264,385,72,38,3,'#f4eedd',ink)+
    rect(266,388,68,7,1,'#277699')+times(7,i=>rect(274+i*8,398,5,15,1,ink))+
    rect(271,417,58,2,1,'#e69734');
  return `<svg viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round" style="display:block;width:100%;height:auto"><defs>${defs}</defs><ellipse cx="300" cy="449" rx="259" ry="13" fill="#0a223820"/><ellipse cx="300" cy="448" rx="203" ry="8" fill="#0a223834"/>${bottom+cab+mirrors+body+face+bumper}</svg>`;
}
// Dry van teaching diagram. All part anchors use the same 600 × 470 canvas.
function nfRear(c){
  const prefix='dry'+(++nfRigSeq)+'_',url=k=>`url(#${prefix+k})`,paint=garagePaint(c,'Remolque'),accent=garagePaint(c,'Acento');
  const steel='#25384b',ink='#0b1929';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const box=(x,y,w,h,f,r=0,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const both=svg=>svg+`<g transform="translate(600 0) scale(-1 1)">${svg}</g>`;
  let defs='';
  const grad=(key,stops,vertical=true)=>{
    defs+=`<linearGradient id="${prefix+key}" x2="${vertical?0:1}" y2="${vertical?1:0}">${stops.split(' ').map(stop=>{
      const [pos,f,a=1]=stop.split('/');
      return `<stop offset="${pos}%" stop-color="${f}" stop-opacity="${a}"/>`;
    }).join('')}</linearGradient>`;
    return url(key);
  };
  const metal='0/#152842 8/#8ba5ba 18/#e4f4fe 39/#fffef2 42/#b2cedc 52/#60788d 57/#2a4056 80/#aec1d3 95/#d8edfc 100/#1d3348';
  const chrome=grad('ch',metal),rod=grad('rod',metal,false);
  const frame=grad('fr','0/#f0faff 12/#adc3d4 59/#748fa7 72/#9fb6c8 90/#587084 100/#273d50');
  const door=grad('dr','0/#12253c/.45 6/#ffffff/.22 26/#ffffff/.05 56/#ffffff/0 92/#15283d/.22 100/#142033/.47');
  const edge=grad('ed','0/#030c20/.4 5/#ffffff/.07 18/#ffffff/.03 52/#ffffff/0 94/#102039/.07 100/#011125/.43',false);
  const red=grad('rd','0/#a50926 20/#ff6352 54/#f32739 78/#ad1333 100/#680a23');
  const rubber=grad('fl','0/#111b28 43/#324254 85/#1e3041 100/#101d2f');
  const bolt=(x,y)=>dot(x,y,1.85,steel)+dot(x,y-.5,1.3,'#e8fbff');
  const light=x=>box(x-10,29,20,11,ink,5)+box(x-8,30.4,16,8,red,4)+box(x-5,32,10,2.2,'#ffceb2',1);
  const tape=y=>box(138,y-1,324,12,'#3e5268',1)+box(139,y,322,10,'#f4fafa')+
    repeat(6,i=>box(139+i*58,y,32,10,'#df2436'))+box(139,y+1,322,2,'#ffffff52');
  const tire=box(141,342,34,102,rubber,8,ink,2)+repeat(4,i=>box(144+i*8,359,3,83,ink,1));
  const flap=box(138,352,77,77,rubber,3,ink,2)+
    repeat(8,i=>box(145+i*9,362,4,53,'#090f19a1',2)+box(145+i*9,362,1,53,'#87acc032'))+
    box(141,417,71,4,'#a6bdcd40')+box(141,422,71,1,ink);
  const hinge=`<path d="M132-9H146L170-5V6L146 9H132Z" fill="${frame}" stroke="${ink}" stroke-width="1.3"/>
    ${box(138,-11,9,22,rod,1,steel)+box(137,-12,11,3,chrome)+box(137,9,11,3,chrome)+bolt(155,0)+bolt(165,0)}`;
  const bar=x=>`<g transform="translate(${x})">${box(-2,43,10,271,'#0718285c',3)+box(-4,43,8,268,rod,2,steel)}
    ${[47,112,210,304].map((y,i)=>`<g transform="translate(0 ${y})">${
      box(-11,-5,22,10,frame,2,steel)+box(-5,-6,10,12,rod,1,steel)+bolt(-8,0)+bolt(8,0)+
      (i%3===0?box(-7,i?0:-7,14,7,chrome,1,ink):'')}</g>`).join('')}</g>`;
  const handle=(x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip} 1)">
    ${box(-4,-8,10,17,rod,2,steel)+box(0,-5,50,12,'#12243370',4)+box(0,-4,58,8,chrome,3,ink)}
    ${box(22,-11,10,22,frame,1,steel)+bolt(27,-8)+bolt(27,8)+box(20,-4,14,8,rod,1,steel)+box(40,-3,17,6,ink,2)}
    </g>`;
  const lamp=x=>`<g transform="translate(${x} 344)">
    ${dot(0,0,12.5,ink)+dot(0,0,10.5,chrome)+dot(0,0,9.2,red)+dot(0,0,2,'#ffb170')}
    ${repeat(8,i=>`<circle transform="rotate(${45*i})" cx="0" cy="5.8" r="1.4" fill="#ff9e73"/>`)}
    <path d="M-7-4Q-3-10 4-7" stroke="#ffefd8" stroke-width="1.6" fill="none"/></g>`;
  const stripes=['',`<path d="M148 157L297 113V132L148 177ZM148 183L297 138V143L148 188Z"/>`,
    repeat(3,i=>`<path transform="translate(${181+41*i} 168) scale(.75)" d="M0-18L5-6H18L8 3L12 16L0 9L-12 16L-8 3L-18-6H-5Z"/>`),
    `<path d="M148 184L185 151L198 161L225 127L275 173L297 146V193H148Z"/>
     <path d="M205 158L225 127L248 149L228 142L223 152L220 145Z" fill="white"/>`][garageChoice(c,'Vinil')];
  return `<svg viewBox="0 0 600 470" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parte trasera de una caja seca" stroke-linejoin="round">
    <defs>${defs}</defs>
    <ellipse cx="300" cy="444" rx="193" ry="11" fill="#10263923"/><ellipse cx="300" cy="443" rx="169" ry="5" fill="#0b1b3055"/>
    ${both(tire+`<g transform="translate(37 0)">${tire}</g>`)}
    ${box(183,370,234,12,rubber,4,ink,2)+both(box(212,350,38,39,rubber,9,ink,2)+flap)}
    ${both(`<path d="M219 350H236V399H218Z" fill="${frame}" stroke="${ink}" stroke-width="2"/>
      <path d="M172 352H187L228 397H212Z" fill="${chrome}" stroke="${steel}" stroke-width="2"/>
      ${box(220,366,5,26,steel)+bolt(231,390)}`)}
    ${box(134,392,332,21,chrome,2,ink,2)+tape(397)}
    ${box(128,24,344,335,frame,6,ink,3)+box(129,24,342,24,chrome,5,steel)+box(131,26,338,16,frame,3)+box(259,27,82,15,steel,5)}
    ${[273,300,327].map(light).join('')}
    ${both(light(146)+box(129,42,14,270,rod,1,ink)+box(143,43,157,268,ink,1)+box(147,48,150,258,paint,2)+box(147,48,150,258,door,2)+box(147,48,150,258,edge,2)+
      `<g fill="${accent}" opacity=".8">${stripes}</g>
       <path d="M148 50H297V73L148 157Z" fill="#ffffff1f"/>
       <path d="M149 53H293V302H149Z" stroke="#ecfaff74" stroke-width="1.2" fill="none"/>
       <path d="M153 55H290M153 299H290M153 60V295M290 60V295" stroke="#18263480" stroke-dasharray="1 11" stroke-linecap="round" stroke-width="1.5"/>
       <path d="M150 84V52H181" stroke="#fff" stroke-width="5" opacity=".95" fill="none"/>`+
      bar(173)+bar(253)+handle(173,223,1)+handle(253,241,-1)+
      repeat(4,i=>`<g transform="translate(0 ${75+i*68})">${hinge}</g>`)+
      repeat(5,i=>bolt(163+20*i,34)))}
    ${box(298,48,4,258,steel)+box(299,48,1,258,'#d3e9fb')+box(130,311,340,18,chrome,1,ink)+tape(314)}
    ${box(130,329,340,30,frame,2,ink,1.5)+both(box(142,331,58,26,steel,6)+lamp(156)+lamp(185)+bolt(135,343)+bolt(206,343))}
    ${box(212,330,56,28,ink,3)+box(215,332,50,24,'#f6efd3',2)+box(216,333,48,5,'#1c80a5',1)+box(220,351,40,2,'#e58e37')+bolt(221,335)+bolt(258,335)+box(225,328,31,5,chrome,1,ink)}
    ${box(309,334,66,20,steel,2,ink)+repeat(5,i=>box(316+i*12,338,4,12,rubber,1))}
  </svg>`;
}
  const groups=[
    ['Frente','Tracto · Vista frontal',front.map(toCard),600,470],
    ['Costado','Mi tracto · Perfil',sideCards(c,garageChoice),610,310],
    ['Parte trasera','Caja seca · Vista trasera',rear.map(toCard),600,470]
  ];
  function toCard([x,y,en,es,context,example,meaning,hint]){return {x,y,en,es,context,example,meaning,hint}}
  const levels=['Principiante','Intermedio','Avanzado'];
  const instructions=['Pista en español y tres opciones.','Escucha o lee en inglés y elige entre cuatro opciones.','Interpreta una situación de taller en inglés.'];
  const flags=card=>(c.partSkills?.[card.en]||0)&3;
  const done=card=>flags(card)===3;
  const mastered=()=>masteredParts(c);
  const primary='btn primary';
  const getPref=(n,a)=>Number.isInteger(n)&&a[n]?n:0;
  let view=getPref(c.partView,groups),level=getPref(c.partLevel,levels);
  let selected=0,voice=null,deck=[],i=0,earned=0,correct=0,errors=[],startingCoins=0,startingXP=0;
  const data=()=>groups[view][2];
  const covered=()=>data().filter(done).length;
  const button=(id,txt,on)=>`<button type="button" data-cr="pt-${id}" aria-pressed="${on}">${txt}</button>`;
  const tabs=()=>`<div class="pt-tabs" role="group" aria-label="Vista del camión">${groups.map(([title,,cards],k)=>button('view'+k,`${title}<small>${cards.filter(done).length} / ${cards.length}</small>`,k===view)).join('')}</div>`;
  function silence(){
    if(voice){voice.onerror=null;window.speechSynthesis?.cancel();voice=null}
  }
  function speak(text){
    silence();
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('El audio no está disponible en este navegador.');
    const line=voice=new SpeechSynthesisUtterance(text);
    line.rate=.86;line.lang='en-US';
    line.onerror=()=>{if(voice===line)toast('Tu navegador no tiene una voz disponible.')};
    line.onend=()=>{if(voice===line)voice=null};
    window.speechSynthesis.speak(line);
  }
  function page(html,handler){
    silence();
    frame(`<div class="pt-shell">${html}</div>`,true,(id,b)=>{
      if(id==='pt-return'){silence();return leave()}
      if(id==='pt-home')return home();
      handler(id,b);
    });
    onLeave?.(silence);
  }
  const heading=()=>`<div class="cr-row"><div><span class="eyebrow">Inglés de taller</span><h1>Partes del camión</h1></div>${leaveLabel==='Mi carrera'?'':action('pt-return',icon('back')+leaveLabel,'textbtn')}</div>`;
  function diagram(points,mode,focus,miss){
    const [,title,,width,height]=groups[view];
    const svg=view===0?nfFront(c):view===1?truckSVG(c,'cab'):nfRear(c);
    return `<div class="pt-board"><div class="pt-art" style="aspect-ratio:${width}/${height}">
      ${svg}${points.map((card,n)=>{
        const current=focus===card;
        const label=mode==='explore'?String(data().indexOf(card)+1):'ABCD'[n];
        const style=`left:${card.x*100/width}%;top:${card.y*100/height}%`;
        if(mode==='name')return `<span class="pt-target" style="${style}" aria-hidden="true"></span>`;
        return `<button class="pt-pin${current?' pt-on':''}${miss===card?' pt-off':''}" style="${style}" type="button" data-cr="pt-${mode==='explore'?'point':'answer'}${n}" aria-label="${mode==='explore'?label+' · '+esc(card.en):'Punto '+label}" ${mode==='solution'?'disabled':''}>${label}</button>`;
      }).join('')}</div><div class="pt-caption">${title}<span>${mode==='explore'?'Toca un número':mode==='name'?'Pieza marcada':mode==='solution'?'Solución':'Toca una letra'}</span></div></div>`;
  }
  const model=card=>`<div class="pt-model"><b lang="en">${esc(card.example)}</b><p>${esc(card.meaning)}</p>${action('pt-phrase',icon('speaker')+'Oír frase','textbtn')}</div>`;
  const skillLine=card=>`<div class="pt-skills"><span class="${flags(card)&1?'pt-yes':''}">${flags(card)&1?'✓':'○'} Nombrar</span><span class="${flags(card)&2?'pt-yes':''}">${flags(card)&2?'✓':'○'} Ubicar</span></div>`;
  function learn(){
    const card=data()[selected];
    return `<div class="pt-word" aria-live="polite"><div class="cr-row"><span class="eyebrow">Pieza ${selected+1} de ${data().length}</span>${action('pt-read',icon('speaker')+'Escuchar','textbtn')}</div>
      <h2 lang="en">${esc(card.en)}</h2><p>${esc(card.es)}</p>${skillLine(card)}${model(card)}</div>`;
  }
  function home(){
    page(`${heading()}<div class="pt-cols">
      <div class="pt-stack">${tabs()}<div class="pt-display">${diagram(data(),'explore',data()[selected])}</div>
      <details class="pt-index"><summary>Ver lista de piezas · ${data().length}</summary><div>${data().map((d,n)=>button('point'+n,`${n+1}. ${esc(d.en)} ${done(d)?'✓':''}`,selected===n)).join('')}</div></details></div>
      <div class="pt-stack"><div class="pt-card pt-info">${learn()}</div>
        <section class="pt-card"><div class="cr-row"><h2>Entrenamiento</h2><span class="pt-chip">${mastered()} dominadas</span></div>
        <div class="pt-tabs pt-levels" role="group" aria-label="Nivel de práctica">${levels.map((name,k)=>button('level'+k,name,k===level)).join('')}</div>
        <p class="small">${instructions[level]} Nombra y ubica cada pieza. Tus aciertos se guardan aunque salgas.</p>
        <div class="pt-practice">${action('pt-quick','Solo esta pieza · 2 preguntas','btn solid full')}
        ${action('pt-go','Tres piezas · 6 preguntas '+icon('arrow'),'btn outline full')}</div>
        <small>Cada pieza nueva vale 5 monedas y 5 XP una sola vez en todas las vistas y niveles.</small></section></div>
      </div>`,(id,b)=>{
      if(id==='pt-quick'||id==='pt-go')return start(id==='pt-quick');
      if(id==='pt-read'||id==='pt-phrase')return speak(id==='pt-read'?data()[selected].en:data()[selected].example);
      if(id.startsWith('pt-view')){view=c.partView=+id.slice(7);selected=0;save();return home()}
      if(id.startsWith('pt-level')){
        level=c.partLevel=+id.slice(8);save();
        find('.pt-levels').querySelectorAll('button').forEach((el,n)=>el.setAttribute('aria-pressed',String(n===level)));
        find('.pt-levels + p').textContent=instructions[level]+' Nombra y ubica cada pieza. Tus aciertos se guardan aunque salgas.';
        return;
      }
      if(!id.startsWith('pt-point'))return;
      silence();selected=+id.slice(8);
      find('.pt-info').innerHTML=learn();
      find('.pt-display').querySelectorAll('.pt-pin').forEach((el,n)=>{el.classList.toggle('pt-on',n===selected);el.setAttribute('aria-pressed',String(n===selected))});
      find('.pt-index').querySelectorAll('button').forEach((el,n)=>el.setAttribute('aria-pressed',String(n===selected)));
      if(b.closest('details')){find('.pt-index').open=false;find('.pt-on')?.focus({preventScroll:true})}
      if(find('.pt-info').getBoundingClientRect().top>innerHeight-115)find('.pt-display').scrollIntoView({block:'start'});
    });
  }
  function start(quick=false){
    const preferred=data()[selected];
    const priority=card=>done(card)?3:card===preferred?0:flags(card)?1:2;
    const sample=quick?[preferred]:shuffle(data()).sort((a,b)=>priority(a)-priority(b)).slice(0,3);
    if(done(preferred)&&sample.every(done)&&!sample.includes(preferred))sample[0]=preferred;
    const first=shuffle(sample),other=shuffle(sample);
    if(!quick&&first[2]===other[0])other.push(other.shift());
    deck=[...first.map(card=>({card,bit:1})),...other.map(card=>({card,bit:2}))];
    i=correct=earned=0;errors=[];
    startingCoins=c.coins;startingXP=c.xp;
    turn();
  }
  function turn(){
    if(i===deck.length)return finish();
    let graded=false;
    const {card,bit}=deck[i],name=bit===1;
    const options=[card];
    for(const option of shuffle(data())){
      if(option===card)continue;
      if(!name&&options.some(v=>Math.hypot(option.x-v.x,option.y-v.y)<99))continue;
      options.push(option);
      if(options.length===(level?4:3))break;
    }
    const choices=shuffle(options);
    const description=level===2?card.context:name?'What part is this?':'Find the '+card.en.toLowerCase()+'.';
    const prompt=`<div class="pt-question"><div class="cr-row"><span class="eyebrow">${name?'Nombra la pieza':'Ubica la pieza'}</span>${action('pt-read',icon('speaker')+'Escuchar','textbtn')}</div>
      <h2 lang="en">${esc(description)}</h2>${!level?`<p>${esc(name?card.es:'Toca el punto que corresponde a '+card.es+'.')}</p>`:`<details><summary>Pista</summary>${esc(card.hint)}</details>`}</div>`;
    page(`<div class="cr-row"><h1>${levels[level]} · ${i+1} de ${deck.length}</h1>${action('pt-home','Volver a explorar','textbtn')}</div>${progress(i,deck.length)}
      <div class="pt-cols pt-test"><div class="pt-display">${diagram(name?[card]:choices,name?'name':'choose')}</div>
      <section class="pt-card">${prompt}<div class="pt-work">${name?choices.map((v,n)=>action('pt-answer'+n,`<b>${'ABCD'[n]}</b><span lang="en">${esc(v.en)}</span>`,'pt-choice')).join(''):`<p>Toca una letra sobre el camión.</p><div class="pt-letters">${choices.map((_,n)=>action('pt-answer'+n,'ABCD'[n],'btn outline')).join('')}</div>`}</div></section></div>`,async id=>{
      if(id==='pt-read'||id==='pt-phrase')return speak(id==='pt-phrase'?card.example:description);
      if(graded){if(id==='pt-next'){i++;turn()}return}
      if(!id.startsWith('pt-answer'))return;
      const answer=choices[+id.slice(9)];
      if(!answer)return;
      silence();graded=true;
      const ok=answer===card;
      let reward='';
      if(ok){
        correct++;
        const before=flags(card);
        if(commit){
          if(!(before&bit)){
            const oldCoins=c.coins,oldXP=c.xp;
            const pair=name?{prompt:card.es,answer:answer.en}:{prompt:card.en,answer:answer.es};
            if(!await commit({type:'part',bit,...pair}))return;
            if(done(card)){
              reward=`Pieza dominada · +${c.xp-oldXP} XP y +${c.coins-oldCoins} monedas`;
              earned++;
            }
          }
        }else{
          c.partSkills={...c.partSkills,[card.en]:before|bit};
          if(before!==3&&done(card)){reward=onMaster();earned++}
          save();
        }
      }else errors.push(card);
      if(!name)find('.pt-display').innerHTML=diagram(choices,'solution',card,ok?null:answer);
      const box=find('.pt-work');
      box.innerHTML=`<div class="pt-verdict ${ok?'':'pt-mistake'}" role="status"><h3>${ok?'¡Correcto!':'Revisa la pieza'}</h3>
        ${!ok?`<p>${name?'Elegiste':'Tocaste'} <b lang="en">${esc(answer.en)}</b> · ${esc(answer.es)}</p>`:''}
        <p><strong lang="en">${esc(card.en)}</strong> · ${esc(card.es)}</p>${skillLine(card)}${reward?`<b>${esc(reward)}</b>`:''}</div>
        ${action('pt-next',i===deck.length-1?'Ver resultado':'Continuar '+icon('arrow'),primary)}${model(card)}`;
      find('[data-cr="pt-next"]').focus({preventScroll:true});
      box.querySelector('.pt-verdict').scrollIntoView({block:'nearest'});
    });
  }
  function finish(){
    const misses=[...new Set(errors)],quick=deck.length===2;
    // The weekly prize may be credited during this very round.
    const coins=c.coins-startingCoins,xp=c.xp-startingXP;
    const next=quick?data().findIndex(card=>!done(card)&&card!==deck[0].card):-1;
    const retry=quick&&!done(deck[0].card);
    const again=quick?(retry?'Reintentar esta pieza':next>=0?'Siguiente pieza':'Repetir esta pieza'):'Otra ronda';
    page(`<section class="pt-card pt-complete"><span class="eyebrow">Taller · ${groups[view][0]}</span><h1>${correct} de ${deck.length} aciertos</h1>
      <p>${earned?'Dominaste '+earned+(earned===1?' pieza nueva.':' piezas nuevas.')+' +'+coins+' monedas y +'+xp+' XP.'+(coins>xp?' Incluye el bono semanal.':''):deck.every(({card})=>done(card))?'Ya dominaste esta selección. Puedes repasar sin perder tu avance.':'Ya se guardaron tus aciertos. Puedes volver a intentarlo cuando quieras.'}</p>
      <strong>${covered()} de ${data().length} dominadas en esta vista</strong>${progress(covered(),data().length)}
      ${misses.length?`<h2>Para repasar</h2>${misses.map(card=>`<p lang="en"><b>${esc(card.en)}</b> · <span lang="es">${esc(card.es)}</span></p>`).join('')}`:''}
      <div class="actions">${action('pt-go',again,primary)}${action('pt-home','Explorar piezas')}${action('pt-return',leaveLabel)}</div></section>`,id=>{
      if(id==='pt-go'){
        if(quick&&!retry&&next>=0)selected=next;
        else if(misses.length)selected=data().indexOf(misses[0]);
        start(quick);
      }
    });
  }
  home();

}
export {openPartsLab,masteredParts};
