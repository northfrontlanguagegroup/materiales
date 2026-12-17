const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// First entries keep the saved model, paint, rim and accessory indices of the original garage.
const palette=[
  ['Fuego',0,'#fe492e'],['Caribe',45,'#00d7bc'],['Oro',65,'#ffb51c'],['Índigo',70,'#8275ff'],['Polar',75,'#e2f4ff'],['Grafito',85,'#536984'],
  ['Cobalto',0,'#1961bc'],['Vino',20,'#8b1738'],['Bosque',25,'#066553'],['Desierto',20,'#d9ab71'],['Medianoche',40,'#182234'],['Azalea',45,'#de4694'],
  ['Cobre',30,'#bd5127'],['Lima',35,'#a0d525'],['Cielo',25,'#49b9e9'],['Ciruela',30,'#703d9c'],['Marfil',15,'#ffeac1'],['Plata',35,'#a9bdc8']
];
const mix=base=>base.map(([name,,color])=>[name,0,color]);
const accents=i=>mix([palette[i],...palette.filter((_,n)=>i!==n)]);
const garageParts={
  Modelo:[['Peterbilt 389',0],['Kenworth T680',195],['Kenworth W900L',270],['Kenworth K100',110],['Freightliner Cascadia',225],['Volvo VNL 860',290],['Kenworth T800',160],['International LoneStar',320]],
  Pintura:palette,Diseño:[['Liso',0],['Franjas',0],['Rayo',35],['Flamas',60],['Retro',40]],Acento:accents(2),
  Rines:[['Acero',0],['Negros',95],['Dorados',130],['Cromo',70],['A juego',45]],
  Accesorios:[['De serie',0],['Faros',60],['Defensa',95],['Ambos',135]],
  Escapes:[['De serie',0],['Torres de cromo',50],['Negros',30]],
  Adorno:[['Ninguno',0],['Cuernos',45],['Estrella',15],['Bandera de México',0]],
  Luces:[['De serie',0],['Ámbar',25],['Azules',35],['Rojas',35]],
  Caja:[['Caja seca',0],['Refrigerada',75],['Pipa',95],['Plataforma',85]],Remolque:accents(4),
  Vinil:[['Liso',0],['Velocidad',0],['Estrellas',25],['Montañas',40]],Rotulación:accents(10)
};
const categories=[
  ['Tracto','cab',['Modelo','Pintura','Diseño','Acento']],
  ['Piezas','cab',['Rines','Accesorios','Escapes','Adorno','Luces']],
  ['Caja','trailer',['Caja','Remolque','Vinil','Rotulación']],
  ['Empresa','full',['Empresa']]
];
const terms={
  Modelo:['Tractor','I drive a tractor-trailer.','Manejo un tractocamión con remolque.'],
  Pintura:['Paint','The cab needs a fresh coat of paint.','La cabina necesita una nueva capa de pintura.'],
  Diseño:['Stripes','The truck has stripes on both sides.','El camión tiene franjas de los dos lados.'],
  Acento:['Trim','The trim matches the trailer.','Los detalles hacen juego con la caja.'],
  Rines:['Rims','The rims are scratched.','Los rines están rayados.'],
  Accesorios:['Bumper','There’s a dent in the front bumper.','La defensa delantera tiene una abolladura.'],
  Escapes:['Exhaust stacks','The exhaust stacks are behind the cab.','Los tubos de escape están detrás de la cabina.'],
  Adorno:['Hood ornament','I put a star on the hood.','Puse una estrella en el cofre.'],
  Luces:['Marker lights','One of my marker lights is out.','Una de mis luces de posición no enciende.'],
  Caja:['Trailer','What kind of trailer are you pulling?','¿Qué tipo de remolque llevas?'],
  Remolque:['Trailer color','What color is your trailer?','¿De qué color es tu remolque?'],
  Vinil:['Decals','The decals are peeling off.','Las calcomanías se están despegando.'],
  Rotulación:['Lettering','The lettering is hard to read.','Es difícil leer la rotulación.'],
  Empresa:['Carrier','Which company do you drive for?','¿Para qué compañía manejas?']
};
const modelInfo=['Clásico de cofre largo y camarote bajo','Cabina aerodinámica de techo alto','Clásico de cofre largo y recto','Aerodyne · Cabina sobre el motor','Líneas curvas y deflector superior','Cofre inclinado y cabina integrada','Cofre corto y eje delantero retrasado','Frente curvo y parrilla cromada'];
function garageChoice(c,k){
  const i=c.parts?.[k];return Number.isInteger(i)&&garageParts[k]?.[i]?i:0;
}
const garagePaint=(c,k)=>garageParts[k][garageChoice(c,k)][2];
const modelName=c=>garageParts.Modelo[garageChoice(c,'Modelo')][0];
function openWorkshop({c,frame,find,action,icon,save}){
  const keys=Object.keys(garageParts);
  const copy=()=>({company:c.company,unit:c.unit,parts:Object.fromEntries(keys.map(k=>[k,garageChoice(c,k)]))});
  let tab=0,key='Modelo',view='cab',draft=copy(),saved=false;
  const owns=(k,i)=>i===garageChoice(c,k)||Array.isArray(c.unlocked?.[k])&&c.unlocked[k].includes(i)||garageParts[k][i][1]===0;
  const amount=()=>keys.reduce((sum,k)=>sum+(owns(k,draft.parts[k])?0:garageParts[k][draft.parts[k]][1]),0);
  const dirty=()=>keys.some(k=>draft.parts[k]!==garageChoice(c,k))||draft.company!==c.company||draft.unit!==c.unit;
  const tabBtn=(id,label,on,cls='')=>`<button data-cr="${id}" type="button" class="${cls}" aria-pressed="${on}">${label}</button>`;
  const controls=()=>{
    const cost=amount(),changed=dirty();
    const cart=keys.filter(k=>!owns(k,draft.parts[k])).map(k=>garageParts[k][draft.parts[k]]);
    const summary=cost?`<small>${cart.map(([name,price])=>name+' · '+price).join('  /  ')}</small>`:'';
    return `${summary}${action('undo','Deshacer','textbtn',!changed)}${action('equip',!changed?saved?'Guardado ✓':'Sin cambios':!cost?'Guardar cambios':cost>c.coins?'Faltan '+(cost-c.coins)+' monedas':'Comprar y equipar · '+cost,'btn primary',!changed||cost>c.coins)}`;
  };
  function display(){
    const [term,en,es]=terms[key];
    const panel=key==='Empresa'?`<div class="wk-form">
      <label>Nombre de la compañía<input maxlength="32" id="wk-company" placeholder="Tu compañía" autocomplete="off" value="${esc(draft.company)}"></label>
      <label>Número económico<input maxlength="9" id="wk-unit" placeholder="NF-01" autocomplete="off" value="${esc(draft.unit)}"></label>
      <p class="small">Se verá en tu unidad. Usa un nombre ficticio si compartes el navegador.</p></div>`:
      `<div class="wk-options ${garageParts[key][0][2]?'wk-paints':''}">${garageParts[key].map(([name,price,color],i)=>{
        const cost=owns(key,i)?i===garageChoice(c,key)?'En uso':'Disponible':price+' monedas';
        return tabBtn('opt'+i,`${color?`<i style="background:${color}"></i>`:''}<span>${name}</span><small>${cost}</small>`,draft.parts[key]===i);
      }).join('')}</div>`;
    find('.wk-main').innerHTML=`<section class="wk-left">
      <div class="wk-studio">
        <div class="wk-info"><b>${esc(modelName(draft))}</b><small>${modelInfo[draft.parts.Modelo]}</small></div>
        <div class="wk-render wk-${view}">${truckSVG(draft,view)}</div>
        <div class="wk-views">${[['cab','Tracto'],['full','Completo'],['trailer','Caja']].map(([v,title])=>tabBtn('view'+v,title,v===view)).join('')}</div>
      </div>
      <div class="wk-vocab"><span class="eyebrow">Inglés de taller</span><strong lang="en">${term}</strong>
        <p lang="en">${en}</p><p>${es}</p>
        ${key==='Caja'?`<b lang="en">I’m pulling a ${['dry van','reefer','tanker','flatbed'][draft.parts.Caja]}.</b>`:''}
        ${key==='Empresa'?'<b id="wk-phrase" lang="en"></b>':''}
      </div>
    </section>
    <section class="wk-tools">
      <div class="wk-primary">${categories.map(([name],i)=>tabBtn('tab'+i,name,tab===i)).join('')}</div>
      ${tab===3?'':`<div class="wk-tabs">${categories[tab][2].map(k=>tabBtn('part'+k,k==='Remolque'?'Pintura':k==='Rotulación'?'Letras':k,k===key)).join('')}</div>`}
      ${panel}
      <div class="wk-cost" aria-live="polite">${controls()}</div>
    </section>`;
    if(key==='Empresa'){
      const phrase=()=>find('#wk-phrase').textContent=draft.company?'I drive for '+draft.company+'.':'';
      phrase();
      for(const prop of ['company','unit']){
        const input=find('#wk-'+prop);
        input.oninput=()=>{
          draft[prop]=input.value.trim();saved=false;
          find('.wk-render').innerHTML=truckSVG(draft,view);
          find('.wk-cost').innerHTML=controls();phrase();
        };
      }
    }
  }
  function act(id){
    saved=false;
    if(id.startsWith('tab')){
      tab=+id.slice(3);view=categories[tab][1];key=categories[tab][2][0];
    }else if(id.startsWith('view'))view=id.slice(4);
    else if(id.startsWith('part')){
      key=id.slice(4);view=key==='Acento'?'full':categories[tab][1];
    }else if(id.startsWith('opt'))draft.parts[key]=+id.slice(3);
    else if(id==='undo')draft=copy();
    else if(id==='equip'){
      const charge=amount();
      if(charge>c.coins||!dirty())return;
      const unlocked={...c.unlocked};
      for(const k of keys){
        if(!owns(k,draft.parts[k]))unlocked[k]=[...(Array.isArray(unlocked[k])?unlocked[k]:[]),draft.parts[k]];
      }
      Object.assign(c,{...draft,parts:{...draft.parts},unlocked,coins:c.coins-charge});
      save();saved=true;
    }else return;
    display();
    find(`[data-cr="${id}"]`)?.focus({preventScroll:true});
  }
  frame(`<div class="cr-row"><h1>Mi taller</h1><span class="small">Prueba las piezas sin costo. Guarda antes de salir.</span></div><div class="wk-main"></div>`,true,act);
  display();
}


// Original broadside illustrations. 20 viewBox units per foot, ground at y=296.
// Namespace the gradients so several different rigs can be on screen together.
let nfRigSeq=0;
function truckSVG(c,view='full'){
  const serial=++nfRigSeq, id=name=>'nf'+serial+'_'+name, url=name=>'url(#'+id(name)+')';
  const choice=k=>garageChoice(c,k), m=choice('Modelo'), rims=choice('Rines'),
    extra=choice('Accesorios'), trim=choice('Diseño'), pipes=choice('Escapes'),
    ornament=choice('Adorno'), lights=choice('Luces');
  const color=garagePaint(c,'Pintura'), accent=garagePaint(c,'Acento');
  const ink='#101a2b', bright='#fff8df';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const path=(d,f='none',s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const rect=(x,y,w,h,f,r=0,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
  const disc=(x,y,r,f,s='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const at=(x,y,art,transform='')=>`<g transform="translate(${x} ${y}) ${transform}">${art}</g>`;
  let definitions='';
  function gradient(name,stops,x=0,y=1){
    definitions+=`<linearGradient id="${id(name)}" x2="${x}" y2="${y}">${stops.split(' ').map(pair=>{
      const [pos,f,opacity=1]=pair.split('/');
      return `<stop offset="${pos}%" stop-color="${f}" stop-opacity="${opacity}"/>`;
    }).join('')}</linearGradient>`;
    return url(name);
  }
  function shade(f,t){
    const chunks=(f.length===4?f.slice(1).replace(/./g,x=>x+x):f.slice(1)).match(/../g);
    return '#'+chunks.map(x=>Math.round(parseInt(x,16)*(1-Math.abs(t))+(t>0?255*t:0)).toString(16).padStart(2,'0')).join('');
  }
  const paints=new Map;
  function paint(f){
    if(!paints.has(f)){
      paints.set(f,gradient('paint'+paints.size,`0/${shade(f,-.18)} 3/${shade(f,.42)} 11/${shade(f,.14)} 35/${f} 57/${shade(f,.04)} 59/${shade(f,-.08)} 87/${shade(f,-.32)} 97/${shade(f,-.16)} 100/${shade(f,-.46)}`));
    }
    return paints.get(f);
  }
  const reflection='0/#26374e 4/#edf9ff 11/#7a92a7 29/#b6d9ec 41/#f8ffff 45/#ffecd5 46/#374259 53/#1e2936 69/#7b8d9f 87/#f5fbff 96/#95a4b5 100/#202f45';
  const chrome=gradient('chrome',reflection),tube=gradient('tube',reflection,1,0);
  const steel=gradient('steel','0/#1e3148 8/#70839a 35/#a3afbd 45/#69798b 48/#28374a 65/#3d4a5c 94/#8498a5 100/#1b2c3e');
  const glass=gradient('glass','0/#0e192c 32/#274661 62/#54768a 64/#203149 93/#162338 100/#304359',.2);
  const flash=gradient('glint','0/#f6ffff/.08 18/#f6ffff/.3 22/#f6ffff/.1 47/#d8efff/0 100/#142136/.3',1,0);
  const tire=gradient('tire','0/#070e19 10/#314053 36/#212636 70/#141626 100/#050a14',.35);
  const gold=gradient('gold','0/#ffdb79 18/#fef1a3 44/#f39121 50/#704320 75/#ffe981 100/#e59e26');
  const base=paint(color), second=paint(accent), deep=shade(color,-.53);
  const led=['#ffaf32','#ffa40b','#34ceff','#ff2b2b'][lights];
  const halos=new Map;
  function halo(f){
    if(!halos.has(f)){
      const key='halo'+halos.size;
      definitions+=`<radialGradient id="${id(key)}"><stop stop-color="${f}" stop-opacity=".83"/><stop offset=".42" stop-color="${f}" stop-opacity=".28"/><stop offset="1" stop-color="${f}" stop-opacity="0"/></radialGradient>`;
      halos.set(f,url(key));
    }
    return halos.get(f);
  }
  function lamp(x,y,f=led,w=8,h=4,on=lights){
    return at(x,y,(on?disc(0,0,w*1.38,halo(f)):'')+
      rect(-w/2,-h/2,w,h,f,h/2,ink,.85)+rect(-w*.3,-h*.27,w*.55,h*.28,bright,h*.2));
  }
  const alloy=[steel,ink,gold,chrome,base][rims], lip=[chrome,steel,gold,chrome,chrome][rims];
  function wheel(x,y,front=false){
    const name='hub'+(front?'front':'rear');
    if(!definitions.includes('id="'+id(name)+'"')){
      definitions+=`<g id="${id(name)}">
       ${disc(0,0,35,tire,'#050a13',1.6)}
       <circle r="32.9" fill="none" stroke="#576675" stroke-width=".7" stroke-dasharray="1 1.25" opacity=".7"/>
       ${disc(0,0,30.8,'none','#09121f',.8)+disc(0,0,26,'none','#ffffff18',.9)+disc(0,0,23.5,ink,ink,2.5)}
       ${disc(0,0,22.8,lip)+disc(0,0,20.5,alloy,ink)+disc(0,0,19,'none','#fff8',.8)}
       ${repeat(10,i=>`<g transform="rotate(${36*i})">${disc(0,15.2,2.35,'#101729','#e4eeff9e',.7)+disc(3,9.2,1.6,lip,ink,.65)}</g>`)}
       ${disc(0,0,front?7:8,front?lip:alloy,ink,1.1)+disc(0,0,front?4.7:5.6,front?chrome:lip,'#ffffff80',.8)}
       ${path('M-21 1A21 21 0 0 1 0-21','none','#fff9',1.1)}
       </g>`;
    }
    return `<use href="#${id(name)}" x="${x}" y="${y}"/>`;
  }
  // Individual cowl, windshield, roof and sleeper profiles, from long hood to cabover.
  function tractor(){
    const flat=m===3, aero=[1,4,5].includes(m), lone=m===7, modern=aero||lone;
    const shapes=[
      ['M44 226V157L51 147L171 143L190 85Q195 80 204 80H264L272 84H283Q283 65 301 65H379Q393 65 393 79V211L386 219H156L143 225Z',
       'M188 142L205 91H250Q255 91 255 97V142Z',183,260,85,392,108],
      ['M46 240L47 199Q51 180 78 170Q113 157 157 149L197 92Q211 72 235 65Q266 33 340 29Q383 26 422 32L426 218L397 226H158L135 240Z',
       'M177 153L211 97Q213 93 219 93H261Q267 93 267 100V151Q229 153 177 153Z',175,273,91,423,109],
      ['M43 228V155L47 143L179 141L198 87Q200 80 213 80H268L273 84H285L299 44Q304 37 316 37H391Q403 37 403 52V217H164L142 228Z',
       'M196 141L212 90H260L260 141Z',190,266,85,402,101],
      ['M47 219V88Q47 74 58 72L69 56Q88 32 121 32H246Q259 32 259 47V216L247 222H46Z',
       'M67 138V83H124Q129 83 129 89V138Z',65,138,79,258,113],
      ['M45 230L49 186Q63 167 91 163L167 146L207 94Q218 78 242 78L266 46Q278 32 296 31L380 27Q397 27 406 38L427 50V214L410 226H158L147 230Z',
       'M186 149L222 95Q225 91 230 91H271Q276 91 276 97V156L229 153Z',183,283,89,426,108],
      ['M45 237L44 197L57 183L80 171L153 154L201 90Q211 79 232 72L264 43L310 28H393L412 38L425 54V211L409 228H145Z',
       'M172 157L213 98Q216 93 224 93H266L271 97V163L211 159Z',168,278,89,424,111],
      ['M45 232V171L51 162L151 144L170 95Q173 87 184 87H239L248 91H261L268 78Q271 71 284 71H363Q374 71 374 85V216H153L127 232Z',
       'M167 143L182 98H231Q236 98 236 104V143Z',162,242,93,373,125],
      ['M39 237Q42 183 70 168Q97 152 169 146L195 93Q200 80 218 80H264L285 59Q299 45 320 45H384Q398 45 398 60V204Q398 219 383 219H150Z',
       'M187 146L208 96Q211 91 216 91H256Q264 91 264 101V146Z',183,271,87,396,107]
    ];
    const [outline,windowPath,door,end,top,tail,ax]=shapes[m];
    const waist=flat?142:aero?(m===5?166:159):149, exhaust=flat?tail+11:aero?tail+9:end+12;
    const sx=flat?143:end+24;
    const clip=id('shell');
    definitions+=`<clipPath id="${clip}"><path d="${outline}"/></clipPath>`;
    function graphics(){
      const sweep=path('M34 210Q184 212 269 159T441 91V234H34Z',second)+path('M58 205Q184 205 267 152T441 84','none',accent,3);
      const start=flat?-90:0;
      const patterns=[
        '',
        path('M37 169H202L372 98H451V126H373L204 188H37Z',second)+
        path('M37 161H202L367 91H451M37 194H207L377 133H451','none',accent,3),
        path('M20 189L277 149L249 167L442 73L311 157L341 155L197 204L230 180Z',second,ink,1.2)+
        path('M32 188L266 153L243 173L427 82','none','#fff7',2.2),
        path('M25 148Q48 171 89 165T155 161Q119 161 118 171C120 194 197 135 242 169C190 152 176 202 135 186Q162 203 220 179Q291 143 331 159C295 159 261 192 222 199C257 199 288 175 315 181Q270 199 287 215Q270 200 221 214Q183 224 142 210L52 231H30Z',second,'#ffebc0',1.1)+
        path('M70 191C106 182 152 220 192 200Q147 228 88 205M157 171Q195 147 220 163Q186 156 157 179',accent),
        sweep
      ];
      return at(start,0,patterns[trim]);
    }
    function sleeper(){
      const rear=tail-(aero?38:11), width=rear-sx;
      const hatch=rect(sx+6,167,width-10,43,'#11212e0b',5,'#080d234e',1.8)+
        rect(sx+10,172,width-18,34,'none',3,'#ffffff26',1)+rect(sx+13,180,10,4,chrome,1,ink,.8);
      const window=(x,y,w,h,r=4)=>rect(x-2,y-2,w+4,h+4,ink,r+2,'#ffffff80',1)+rect(x,y,w,h,glass,r)+
        path(`M${x+5} ${y+h-1}l${h-2} -${h-2}h11l-${h-2} ${h-2}Z`,'#d4f8ff35');
      const features=[
        window(313,91,53,31,6)+rect(291,75,94,2,chrome)+repeat(3,i=>lamp(301+37*i,71,'#ffb127',6,3)),
        path('M271 66Q341 41 418 42L402 59Q342 56 279 78Z','#0003')+window(311,95,54,26,10),
        path('M292 72L307 42H396V69Z','#0002')+window(311,47,65,18)+window(321,104,58,36,6)+rect(287,78,113,3,chrome),
        window(85,44,40,21)+window(136,44,66,21)+window(161,89,72,36,8)+rect(65,72,188,2,chrome),
        window(290,46,72,20)+window(317,113,42,33,4)+path('M260 75L395 67L370 77H270Z','#0003'),
        path('M262 67L315 37H396L372 52Z',glass,ink,2)+path('M300 117L326 88H378L356 117Z',glass,ink,3)+path('M304 116L328 90H341L318 116Z','#fff3'),
        window(285,101,62,37,3)+rect(270,84,98,3,chrome)+repeat(3,i=>lamp(282+i*37,80,led,6,3)),
        window(318,65,53,29,12)+path('M308 106Q349 92 384 107M309 111Q345 98 379 111','none',deep,2)
      ];
      return path(`M${sx} 36V215M${rear+5} 34V216`,'none','#060e224d',1.8)+
        rect(sx+2,38,3,174,'#ffffff38')+rect(rear+6,27,tail-rear-3,190,flash)+features[m]+hatch+
        (aero?path(`M${rear+7} 199L${tail-3} 207V217H${rear+7}Z`,deep)+
          path(`M${rear+8} 49L${tail-5} 60V210`,'none','#ffffff5c',3):
          repeat(16,i=>disc(sx+1,86+8*i,1,'#fff8')));
    }
    function driver(){
      const wind=flat?'M47 78H56V135H47Z':`M${door-15} ${waist-9}L${door+12} ${top}H${door+(aero?31:16)}L${door-6} ${waist-9}Z`;
      const edge=`M${door-4} ${waist-6}L${door+(flat?-4:aero?33:15)} ${top}H${end-7}Q${end} ${top} ${end} ${top+10}V206Q${end} 213 ${end-8} 213H${door+4}Q${door-4} 213 ${door-4} 206Z`;
      const number=Array.from(String(c.unit||'')).slice(0,12).join('');
      return path(wind,glass,ink,2)+path(edge,flash,'#101828a8',1.7)+path(windowPath,glass,ink,4)+
        path(windowPath,'none','#afddff45',1)+
        at(door+(flat?4:aero?13:11),top+8,
          path('M0 45L30 0H43L12 45ZM17 45L47 0H50L21 45Z','#dcf6ff38')+
          (modern?'':path('M13 -1V47','none',ink,2)))+
        rect(end-27,waist+6,19,6,ink,2)+rect(end-26,waist+6,17,3.5,chrome,1.5)+disc(end-14,waist+15,1.9,chrome,ink,.8)+
        (number?`<text x="${(door+end)/2}" y="198" font-family="Arial,sans-serif" font-size="${Math.min(16,73/number.length)}" text-anchor="middle" fill="white" stroke="#132237" stroke-width="2" paint-order="stroke" font-weight="900" letter-spacing=".3">${esc(number)}</text>`:'');
    }
    function mirror(){
      const x=door+(aero?5:2);
      return at(x,waist-43,path('M7 0L-9 6V32L8 40M-9 32L8 20','none',ink,4)+
        path('M7 0L-9 6V32L8 40','none',modern?steel:chrome,2.4)+
        rect(-15,3,13,29,modern?ink:tube,4,ink,1.4)+rect(-14,6,7,21,modern?base:'#eeffff6e',2)+
        rect(-12,32,11,8,steel,3,ink,1));
    }
    function stack(x){
      const dark=pipes===2, metal=dark?ink:tube, h=pipes?16:flat||m===2?36:53;
      return at(x,0,
        path(`M-7 113V${h+6}L7 ${h}V113Z`,metal,ink,1.7)+
        (pipes?rect(-9,h+9,18,82,metal,1,ink,1.1)+rect(-10,h+15,20,4,steel,1,ink,1):'')+
        path(`M-7 ${h+6}L7 ${h}`,'none',dark?'#929fb0':'#eefcff',2)+
        rect(-10,95,20,124,metal,4,ink,1.4)+
        repeat(16,i=>rect(-6,105+6*i,12,2.5,dark?'#435267':'#11273dbb',1))+
        [83,98,202,214].map(y=>rect(-10,y,20,5,dark?steel:chrome,1,ink,.7)).join('')+
        path('M-6 217V228H8V217Z',metal,ink));
    }
    function hood(){
      if(flat){
        return rect(47,145,10,65,tube,2,ink)+repeat(7,i=>rect(48,149+i*8,6,4,ink))+
          rect(62,157,22,18,steel,2,ink)+repeat(4,i=>rect(64,160+3*i,18,1.5,ink));
      }
      if(m===6){
        return rect(42,161,17,75,tube,3,ink,1.7)+
          repeat(3,i=>rect(44+4*i,166,2,66,ink))+
          path('M58 164L150 147L149 151L58 170Z',chrome,'#0005',.8)+
          path('M80 175L135 164V179L80 183Z',steel,ink,1.2)+
          repeat(8,i=>rect(84+6*i,176-i,3,i*.4+5,ink))+
          rect(139,157,12,35,tube,2,ink)+rect(139,163,12,5,chrome)+rect(139,183,12,5,chrome);
      }
      if(aero||lone){
        const grilles=[
          '',
          'M42 233L46 195L58 183L76 177Q60 199 59 233Z','','',
          'M42 235L48 187L64 177L60 211L54 235Z',
          'M40 243L43 196L58 182L67 182L57 207L60 221L50 240Z','',
          'M35 244Q31 197 66 173L86 166Q53 193 58 234Z'
        ];
        return path(grilles[m],steel,ink,2)+path(grilles[m],'none',lone?'#e2f3fc':'#b6d2e5',3)+
          (lone?repeat(4,i=>path(`M${43+4*i} 233Q${40+4*i} 193 ${69+4*i} 173`,'none',i%2?ink:chrome,2)):
            repeat(5,i=>rect(48,192+5*i,11,2,ink)))+
          (m===5?path('M66 178L130 160L115 175L72 185Z',deep):'')+
          path('M98 181L157 162L151 177L114 182Z',ink)+
          repeat(4,i=>path(`M${124+7*i} ${174-2*i}l-4 6`,'none',chrome,2))+
          path('M72 178L150 156','none','#fffa',1.5);
      }
      const kw=m===2;
      return rect(41,143,kw?16:18,89,tube,3,ink,1.5)+
        repeat(3,i=>rect(42+4*i,148,1.8,80,ink))+
        rect(57,waist-4,113,3,chrome)+rect(60,waist,105,2,'#fff6')+
        (kw?path('M56 157H158L148 163H56Z',chrome)+rect(100,170,49,16,ink,2)+
          repeat(10,i=>rect(103+4.5*i,171,2,13,tube)):
          rect(110,161,41,16,steel,2,ink,.8)+repeat(7,i=>rect(112+5.5*i,162,3,13,tube,1))+
          rect(65,156,20,6,chrome,2,ink,.8))+
        rect(155,181,5,16,chrome,1,ink)+rect(154,186,7,4,ink)+
        at(door-15,0,rect(-12,139,25,77,tube,5,ink,1.2)+rect(-14,145,29,16,steel,2,ink)+
          repeat(5,i=>rect(-12,146+3*i,25,1.4,ink))+
          [136,162,196,211].map(y=>rect(-14,y,29,5,chrome,1.2,ink,.8)).join(''));
    }
    function axle(){
      const streamlined=aero||lone;
      const arch=m===6?'M-81 250L-82 202L-57 194L9 192L42 209L55 263H42Q35 220 0 220Q-32 220-44 257H-81Z':
        flat?'M-68 254V210H31L56 269H41A42 42 0 1 0-41 269L-68 268Z':
        lone?'M-69 250Q-68 189-16 187Q24 184 48 230Q64 260 124 262L145 276H56Q42 276 40 257A40 40 0 0 0-40 261H-68Z':
        aero?'M-60 266L-61 230Q-51 188 14 189L67 201L66 267L42 267Q40 220 0 220Q-39 220-42 263Z':
        'M-65 264Q-66 194 1 194Q41 194 53 235L62 273H43L39 252A40 40 0 0 0-40 257L-41 264Z';
      const head=m===6?'M-78 203H-44V221H-78Z':
        lone?'M-64 222L-53 206Q-45 203-36 206L-41 218Z':
        aero?(m===5?'M-65 212L-44 202H-21L-47 212L-48 226H-64Z':'M-62 211Q-46 195-24 199L-41 214L-60 222Z'):
        (m===2?'M-63 205H-39V226H-63Z':'M-66 208H-45Q-35 208-42 223H-66Z');
      return at(ax,0,disc(0,251,44,ink)+path(arch,base,ink,1.8)+
        path('M-44 258Q-41 215 0 215Q37 215 45 257','none','#ffffff75',2)+
        (streamlined?path('M-36 202Q2 183 41 211Q16 192-36 212Z','#ffffff52'):
          path('M-38 209Q11 175 44 222Q9 186-38 213Z','#ffffff5e'))+
        path(head,chrome,ink,2)+path(head,'#ecfbff88')+
        (streamlined?path('M-60 213L-43 207L-36 204','none','#fff',4):
          rect(m===6?-75:-63,m===6?206:210,m===6?18:11,10,bright,2,steel,1))+
        lamp(-49,streamlined||m===6?212:216,led,8,6)+
        rect(42,252,7,31,ink,1)+rect(43,277,6,2,chrome));
    }
    function underCab(){
      const start=flat?170:ax+59, fuel=flat?285:end+23, w=407-fuel;
      if(aero)return path('M156 222H422L404 266L367 276H160Z',base,ink,1.9)+
        path('M263 225V273M270 225V273M361 225V273','none',deep,2.2)+
        path('M264 265L399 239L372 267L264 273Z','#05153133')+
        path('M166 273L365 273L401 263','none',chrome,3)+
        rect(180,228,75,40,'#121d2c',6,'#ffffff7a',2)+
        rect(183,233,69,7,steel,2)+rect(176,252,81,6,chrome,1)+rect(172,266,88,6,chrome,1)+
        rect(283,232,25,16,deep,5)+disc(295,240,6,steel);
      return rect(fuel,221,w,50,chrome,13,ink,1.8)+
        rect(fuel+4,228,w-8,4,'#ffffff4d',2)+
        [fuel+19,fuel+w-24].map(x=>rect(x,221,8,50,steel,2,ink,1.3)+rect(x+1,222,2,47,'#ffffff86')).join('')+
        rect(fuel+24,217,15,6,steel,2,ink)+rect(fuel+1,242,w-2,2,'#ffffff4f')+
        rect(start,220,fuel-start-5,52,steel,3,ink,1.7)+
        rect(start+7,223,fuel-start-18,43,ink,3)+
        repeat(3,i=>rect(start+2,225+i*19,fuel-start-10,7,chrome,1)+
          repeat(11,j=>rect(start+8+j*(fuel-start-24)/11,226+i*19,4,2,'#071223',.5)))+
        (flat?rect(284,210,111,10,steel,1,ink)+
          rect(343,184,39,25,steel,3,ink,1.3)+
          rect(347,180,31,5,chrome,2,ink,1)+
          path('M275 171Q293 146 317 179L344 196M275 184C300 154 305 180 343 201M275 194Q301 171 315 201L342 208','none',ink,4)+
          path('M275 171Q293 146 317 179L344 196','none','#e85332',1.75)+
          path('M275 194Q301 171 315 201L342 208','none','#2b93e9',1.75):'');
    }
    function bumper(){
      return rect(28,234,ax-69,39,modern?base:chrome,4,ink,1.7)+
        (m===6?rect(20,232,55,47,steel,3,ink,2):'')+
        rect(30,238,25,5,'#ffffff4f',1)+rect(32,249,19,11,ink,2)+
        lamp(41,254,extra%2?bright:led,14,6,extra%2)+
        (extra>=2?rect(13,165,8,98,tube,3,ink,1.8)+rect(24,175,8,90,tube,2,ink,1)+
          [170,194,217,240].map((y,i)=>rect(10,y,30+i*7,7,chrome,3,ink,1.2)).join('')+
          path('M14 161H21L35 175H15Z',chrome,ink,1.4):'');
    }
    function roof(){
      const visorX=flat?52:door+(aero?16:6);
      const visor=at(visorX,top-3,path('M-9 10L-6-4L21-3L15 2Z',aero?base:chrome,ink,1.4)+lamp(-1,-2,'#ffb140',9,4));
      const horn=at(visorX+(flat?48:15),top-7,
        path('M0 0V-12L21-7H54V-3H21Z',chrome,ink,1.1)+rect(33,-4,6,7,tube,2));
      const bar=at(flat?97:aero?303:door+6,flat?31:aero?32:top-6,
        rect(-6,-5,82,7,chrome,2,ink,1.6)+
        repeat(4,i=>disc(5+19*i,-10,9,chrome,ink,1.5)+disc(4+19*i,-10,6,bright,'#bae1ff',1.5)+
          disc(3+19*i,-10,17,halo('#ffefce'))));
      return visor+(extra%2?bar:'')+(!flat&&!aero&&extra%2===0?horn:'')+
        (aero?'':path(`M${visorX+12} ${top-2}l8 -42`,'none',ink,1.7))+
        (lights?repeat(5,i=>lamp(visorX+7+11*i,top-3,led,6,3)):'');
    }
    function badge(){
      const mx=flat?51:m===6?52:aero||lone?61:51, baseY=flat?77:m===6?162:aero||lone?182:144;
      const adorn=[
        '',
        path('M8-7Q-6-4-22-36Q-19-11-9-6L-1-2H8Z','#f7ecd5',ink,1.5)+
        path('M-4-6Q14-6 24-35Q25-13 6-2H-4Z','#f4d6ac',ink,1.4)+
        rect(-6,-9,14,9,steel,3,ink),
        path('M0-32L4-21L17-20L7-13L10-1L0-8L-10-1L-7-13L-17-20L-4-21Z',gold,ink,1.5),
        rect(-1,-50,3,52,tube,1,ink,.7)+path('M2-48C18-58 29-38 49-48V-21Q40-16 26-21Q10-27 2-21Z','#fff',ink,1.2)+
          path('M2-48Q9-52 17-49V-23Q8-25 2-21Z','#008253')+
          path('M33-45Q42-44 49-48V-21Q42-17 33-19Z','#df2533')+disc(25,-34,4,'#8e6433')
      ];
      return at(mx,baseY,adorn[ornament],flat&&ornament===3?'scale(.8)':'');
    }
    const chassis=rect(96,223,486,32,ink,5)+rect(153,233,420,5,steel,2)+
      rect(576,233,8,49,ink)+rect(578,266,7,11,chrome)+rect(579,234,8,8,'#fa4335',1,ink)+
      path('M467 228L479 217H453V212H548V217H531L546 228Z',steel,ink,1.7)+
      path('M419 256Q420 218 462 218H544Q578 218 580 252H572Q563 226 541 226L462 226Q436 226 429 256Z',chrome,ink,1.4);
    const enamel=path(outline,base,ink,2)+
      `<g clip-path="url(#${clip})">`+graphics()+path(outline,'none','#ffffff3d',10)+
      rect(44,waist+1,390,1.5,'#fff6')+rect(44,211,390,3,'#0004')+sleeper()+driver()+'</g>';
    const markerX=flat?151:m===6?169:158;
    const marker=rect(markerX,214,tail-markerX-1,9,aero?deep:chrome,2,ink,1.6)+
      repeat(flat?5:10,i=>lamp(markerX+8+(tail-markerX-16)*i/(flat?4:9),218,led,9,4))+
      (lights?rect(177,273,210,3,led,2)+rect(174,275,213,6,led+'44',3)+
        repeat(6,i=>lamp(193+36*i,275,led,9,3)):'');
    return chassis+underCab()+enamel+hood()+mirror()+roof()+axle()+marker+
      ((pipes||!aero)?stack(exhaust):'')+bumper()+badge()+
      wheel(ax,261,true)+wheel(461,261)+wheel(539,261);
  }
  const tractorOnly=view==='cab', trailerOnly=view==='trailer';
  const width=tractorOnly?610:trailerOnly?1120:1560;
  const shadow=`<ellipse cx="${width/2}" cy="295" rx="${width/2-18}" ry="10" fill="#060c18" fill-opacity=".45"/>`;
  const rig=trailerOnly?'':tractor(), trailer=tractorOnly?'':at(trailerOnly?0:440,0,nfTrailerArt(c,{id,chrome,steel,paint,wheel},trailerOnly));
  const title=[trailerOnly?'':'Tractocamión',trailerOnly?'':String(c.unit||''),tractorOnly?'':['Caja seca','Caja refrigerada','Pipa','Plataforma'][choice('Caja')],tractorOnly?'':String(c.company||'')].filter(Boolean).join(' · ');
  return `<svg class="nfRig" viewBox="0 0 ${width} 310" role="img" aria-label="${esc(title)}" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><defs>${definitions}</defs>${shadow+rig+trailer}</svg>`;
}
// 53-foot trailer, local origin at the left edge of the detached view.
function nfTrailerArt(c, defs, detached){
  const {id,chrome,steel,wheel}=defs;
  const kind=garageChoice(c,'Caja'), vinyl=garageChoice(c,'Vinil');
  const reefer=kind===1, tank=kind===2, flat=kind===3;
  const base=garagePaint(c,'Remolque'), accent=garagePaint(c,'Acento'), ink=garagePaint(c,'Rotulación');
  const edge='#121f30', body=defs.paint(base), clip=id('boxClip');
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const box=(x,y,w,h,fill,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
  const line=(d,color=edge,width=1)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"/>`;
  const panel=tank?'M112 42H998C1075 42 1075 188 998 188H112C41 188 41 42 112 42Z':
    flat?'M63 202V104L81 97H187L203 71H295L301 62H826L849 83H1028L1059 104V202Z':
    'M40 26H1086Q1092 26 1092 32V207H32V34Q32 26 40 26Z';
  const pattern=[
    '',
    '<path d="M14 94H188L354 157H1096V219H983L881 177H298L131 116H14ZM14 124H126L278 179H235L122 137H14Z"/><path d="M397 164H910L989 202H950L886 171H418Z" fill="#fff" opacity=".65"/>',
    `<g transform="translate(83 0)">${repeat(11,i=>`<path transform="translate(${i*95} ${i%2?172:165}) scale(${i%2 ? .52 : 1})" d="M0-17L4-5H17L6 3L10 15L0 8L-10 15L-6 3L-17-5H-4Z"/>`)}</g>`,
    '<path d="M30 185L111 142L154 162L194 131L288 174L380 150L434 170L536 147L649 170L726 138L814 169L913 128L981 166L1033 144L1093 175V212H30Z"/><path d="M162 157L194 131L248 156L198 145L208 156L188 146ZM849 154L913 128L963 157L916 141L928 153L899 141Z" fill="#fff" opacity=".78"/>'
  ][vinyl];
  const company=String(c.company||'').trim(), length=Array.from(company).length;
  const size=Math.min(tank?62:69,(tank?736:reefer?805:855)/Math.max(length,1));
  const rgb=(ink.length===4?ink.replace(/[^#]/g,x=>x+x):ink).match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));
  const outline=rgb[0]*.3+rgb[1]*.6+rgb[2]*.1>146?edge:'#ffffff';
  const lettering=company?`<text x="562" y="${(flat?117:tank?107:100)+size*.34}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${size}" font-style="italic" font-weight="900" letter-spacing="${size*.012}" fill="${ink}" stroke="${outline}" stroke-opacity=".7" paint-order="stroke" stroke-width="${size*.046}">${esc(company)}</text>`:'';
  function walls(){
    return `<g clip-path="url(#${clip})">
      ${repeat(20,i=>box(73+51*i,32,1.5,170,'#05111f21')+box(75+51*i,32,1.5,170,'#ffffff47'))}
      ${repeat(2,i=>`<path d="M36 ${i?192:41}h1048" stroke="#07183855" stroke-width="2" stroke-dasharray="1 8"/>`)}
      <path d="M30 27H1096V31L34 73ZM1040 26H1092V201H318Z" fill="#fff" opacity=".08"/>
      </g>
      ${box(32,26,1060,8,chrome,3)+box(32,29,12,174,steel)+box(1072,28,19,179,steel)}
      ${line('M44 35V202M1071 35V202',edge,1.4)}
      ${repeat(5,i=>box(1075,42+i*36,18,11,chrome,1)+box(1088,44+i*36,5,8,steel,1))}
      ${repeat(7,i=>box(51+167*i,28,12,5,i===6?'#f33937':'#ffb533',2))}
      ${reefer?`<path d="M32 40H15Q5 40 5 53V142L17 165H32Z" fill="${chrome}" stroke="${edge}" stroke-width="2"/>
      ${box(8,50,22,47,edge,3)+repeat(9,i=>box(9,53+i*5,20,2,'#597089'))+box(15,116,14,14,edge,2)+box(19,119,7,3,'#31f2da')}
      <g stroke="${ink}" stroke-width="4" fill="none" opacity=".8">${repeat(3,i=>`<path transform="rotate(${60*i} 97 101.5)" d="M97 77V126M89 83L97 91L105 83M89 120L97 112L105 120"/>`)}</g>`:''}`;
  }
  function tankDetails(){
    return `<g clip-path="url(#${clip})">
      <path d="M57 52H1066V79Q508 62 57 78Z" fill="#fff" opacity=".26"/>
      ${box(58,136,1012,51,'#09203333')+box(58,136,1012,4,'#102b4133')+box(58,144,1012,3,'#ffffff40')}
      ${[117,186,342,499,657,816,957,1017].map(x=>box(x-4,43,9,145,chrome)+line(`M${x-5} 42v146`,'#07172977',2)).join('')}
      ${line('M114 42C70 42 70 188 114 188M993 42C1044 42 1044 188 993 188','#ffffff96',5)}
      </g>
      ${box(182,37,810,6,chrome)+box(816,23,164,4,steel)+repeat(5,i=>box(816+i*40,25,4,13,steel))}
      ${repeat(3,i=>box(263+230*i,28,56,10,steel,3)+box(259+230*i,25,64,5,chrome,2))}
      ${repeat(3,i=>box(332+212*i,182,32,16,steel,3)+box(341+212*i,195,14,36,chrome,2))}
      ${box(296,228,516,12,chrome,6)+repeat(3,i=>box(327+212*i,224,14,20,steel,3)+box(329+212*i,230,10,7,'#384865',1))}
      ${box(290,224,11,19,steel,2)+box(804,224,11,19,steel,2)}
      ${repeat(9,i=>box(950,49+i*17,36,4,chrome))+box(946,32,6,165,steel,3)+box(981,32,6,165,steel,3)}`;
  }
  function flatDetails(){
    return `<g clip-path="url(#${clip})">
      ${repeat(8,i=>`<g transform="translate(${105+i*130} 0)">
        <path d="M-45 199L-2 129L-9 207ZM-48 52L-2 126L-9 57ZM34 66L0 126L7 63ZM31 207L0 126L9 205Z" fill="#13203732"/>
        <path d="M-7 210L-2 132L-22 210ZM34 56L1 128L24 49Z" fill="#ffffff27"/>
        ${box(-4,61,8,141,edge)+box(-3,61,5,141,'#e88a39')+box(-8,178,16,19,chrome,2)+box(-6,181,12,10,edge,2)}</g>`)}
      ${line(panel,'#ffffff52',8)}</g>
      ${box(40,76,21,126,steel)+box(39,74,26,7,chrome,2)+box(44,80,4,118,chrome)}`;
  }
  const foot=detached?293:269;
  return `<g stroke-linejoin="round">
    <defs><clipPath id="${clip}"><path d="${panel}"/></clipPath></defs>
    ${box(32,208,1060,10,edge)+box(167,215,891,9,steel)+box(835,220,213,23,edge,5)}
    ${line(`M248 260L318 216M222 217L245 243`,edge,6)+box(234,215,22,45,edge,2)+box(238,258,14,foot-258,steel)+box(225,foot-4,40,7,edge,2)}
    ${box(228,226,35,7,chrome,2)+line('M231 229v18h-12',steel,4)}
    ${box(1040,217,8,69,edge)+box(1061,215,15,65,steel)+box(1054,272,33,12,chrome,2)+box(1063,275,19,5,'#dc382a')}
    ${wheel(912,261)+wheel(990,261)}
    ${tank?repeat(4,i=>box(116+280*i,176,86,28,steel,4)):''}
    <path d="${panel}" fill="${body}" stroke="${edge}" stroke-width="2"/>
    ${tank?tankDetails():''}
    <g fill="${accent}" clip-path="url(#${clip})">${pattern}</g>
    ${flat?flatDetails():tank?'':walls()}
    ${lettering}
    ${!flat&&!tank&&c.unit?`<text x="1056" y="58" text-anchor="end" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="bold" fill="${ink}" stroke="${outline}" paint-order="stroke" stroke-width=".7">${esc(c.unit)}</text>`:''}
    ${box(32,201,1061,15,chrome,1)+box(32,204,1061,7,'#e0e9ed')}
    ${repeat(23,i=>box(39+46*i,204,21,7,'#c73233'))}
    ${repeat(6,i=>box(38+207*i,208,15,8,edge,2)+box(40+207*i,209,11,5,i===5?'#fe4143':'#ffb128',2))}
    ${box(1084,194,10,38,edge,3)+box(1085,196,8,19,'#f63135',3)+box(1085,217,8,9,'#ffa738',2)}
  </g>`;
}

// The targets use the same 610 × 310 side view as the workshop. Skip hidden parts.
function partsGame({frame,action,find,icon,esc,shuffle,c,groupKey,onReward,hub}){
  const m=garageChoice(c,'Modelo'), aero=[1,4,5].includes(m), flat=m===3;
  const [door,ax,sleeperX,sleeperY,stackX]=[
    [183,108,339,106,272],[175,109,337,108,432],[190,101,350,122,278],[65,113,195,107,269],
    [183,108,338,130,435],[168,111,340,103,433],[162,125,316,119,254],[183,107,344,80,283]
  ][m];
  const advanced=groupKey==='av';
  const cards=[];
  function part(x,y,en,es,hint,context,example,meaning){
    cards.push({x,y,en,es,hint,context,example,meaning});
  }
  part(door-(aero?3:6),flat?117:m===5?139:aero?132:122,
    'Side mirror','espejo lateral','Te permite ver lo que viene por un costado.',
    'The glass that shows traffic behind you is cracked. Which part needs replacing?',
    'My left side mirror is cracked.','Mi espejo lateral izquierdo está estrellado.');
  part(door+45,120,'Driver’s side window','ventanilla del conductor','Es el vidrio que bajas para hablar con el oficial.',
    'The glass next to you won’t roll down at the gate. Which part is stuck?',
    'The driver’s side window won’t roll down.','La ventanilla del conductor no baja.');
  part(door+34,176,'Driver’s door','puerta del conductor','La abres para entrar a la cabina.',
    'The panel you open to get into the cab won’t latch. Which part are you reporting?',
    'The driver’s door won’t close.','La puerta del conductor no cierra.');
  part(sleeperX,sleeperY,'Sleeper window','ventana del camarote','Es el vidrio que está junto al área de descanso.',
    'Rain is getting in through the glass by the bunk. Where is the leak?',
    'The sleeper window is leaking.','Entra agua por la ventana del camarote.');
  part(42,266,'Front bumper','defensa delantera','Es la pieza horizontal más baja al frente de la unidad.',
    'The protective bar below the headlights has a dent. Which part is damaged?',
    'There’s a dent in my front bumper.','Mi defensa delantera tiene una abolladura.');
  part(flat?217:m===6?216:210,aero?255:247,'Cab step','escalón de la cabina','Ahí apoyas el pie para subir al tracto.',
    'The metal foothold below the door feels loose. What would you call it?',
    'The top cab step is loose.','El escalón superior de la cabina está flojo.');
  part(499,215,'Fifth wheel','quinta rueda','Es la placa que conecta el tracto con la caja.',
    'The mechanic is checking the plate that couples the tractor to the trailer. Which part is it?',
    'The mechanic checked the fifth wheel.','El mecánico revisó la quinta rueda.');
  part(ax,232,'Steer tire','llanta direccional','Busca el caucho de la rueda delantera que gira al dar vuelta.',
    'You spotted uneven wear on the rubber at the steering axle. Which part is affected?',
    'The left steer tire is wearing unevenly.','La llanta direccional izquierda se está desgastando de manera dispareja.');
  part(539,243,'Wheel rim','rin','Es el aro de metal donde se monta la llanta.',
    'The metal ring that holds the tire is bent. Which part should the shop inspect?',
    'The rear wheel rim is bent.','El rin trasero está doblado.');
  if(!aero)part(m===6?336:350,245,'Fuel tank','tanque de combustible','Es el depósito de diésel que se ve debajo del camarote.',
    'You notice a leak from the cylinder that stores diesel. Which part is leaking?',
    'There’s a leak in the fuel tank.','Hay una fuga en el tanque de combustible.');
  if(!aero||garageChoice(c,'Escapes'))part(stackX,77,'Exhaust stack','tubo de escape','Es el tubo vertical que expulsa los gases del motor.',
    'Smoke is coming from a vertical pipe beside the cab. What is that pipe called?',
    'The exhaust stack is rattling.','El tubo de escape está traqueteando.');
  if(garageChoice(c,'Accesorios')<2)part(ax-(m===6?66:aero?52:57),aero?211:215,
    'Headlight','faro delantero','Es una luz principal que ilumina el camino.',
    'One of the lights used to see the road at night is out. Which part are you reporting?',
    'My left headlight is out.','Mi faro izquierdo no enciende.');
  const total=4;
  let deck,score,solved,finished;
  const stats=()=>`<div class="ca-stats"><span>${solved} de ${total}</span>
    <div aria-hidden="true">${deck.map((_,i)=>`<i class="${i<solved?'ca-hit':i===solved?'ca-now':''}"></i>`).join('')}</div>
    <span>${score} al primer intento</span></div>`;
  function render(html,act){
    frame(`<section class="ca-game ca-parts">
      <header class="ca-head"><div><span class="ca-kicker">Inglés de taller</span><h1>Localiza la pieza</h1></div>
      ${action('ca-hub',icon('list')+'Juegos','textbtn')}</header>
      ${stats()}${html}</section>`,true,(id,b)=>{
        if(id==='ca-hub')return hub();
        if(finished){if(id==='ca-again')begin();return}
        act(id,b);
      });
  }
  function diagram(card){
    const {x,y}=card;
    return `<div class="ca-diagram">${truckSVG(c,'cab')}
      <svg viewBox="0 0 610 310" class="ca-arrow" aria-hidden="true">
        <g transform="translate(${x} ${y})" fill="#ffdf45" stroke="#081827" stroke-width="4" stroke-linejoin="round">
          <circle r="17" fill="none" stroke-width="10"/><circle r="17" fill="none" stroke="#ffdf45" stroke-width="5"/>
          <path transform="rotate(${x<305?43:-43})" d="M-9-91H9V-60H25L0-26L-25-60H-9Z"/>
        </g></svg></div>`;
  }
  function note(card){
    return `<p><b lang="en">${esc(card.en)}</b> · ${esc(card.es)}</p>
      <p lang="en">${esc(card.example)}</p><p>${esc(card.meaning)}</p>`;
  }
  function turn(){
    const card=deck[solved], wrong=new Set();
    // Keep a rim and its tire out of the same answer set at small screen sizes.
    const wheelPart=item=>item.en==='Steer tire'||item.en==='Wheel rim';
    const others=cards.filter(item=>item!==card&&!(wheelPart(card)&&wheelPart(item)));
    const options=shuffle([card,...shuffle(others).slice(0,2)]);
    let done=false;
    render(`${diagram(card)}
      <h2 class="ca-prompt" lang="en">${advanced?esc(card.context):'What part is the arrow pointing to?'}</h2>
      <span class="ca-sr">${esc(card.hint)}</span>
      <div class="ca-options">${options.map((item,i)=>action('ca-option'+i,`<b aria-hidden="true">${'ABC'[i]}</b><span lang="en">${esc(item.en)}</span>`,'ca-choice')).join('')}</div>
      <div class="ca-response" role="status"></div>`,(id,b)=>{
      if(done){if(id==='ca-next')turn();return}
      if(!/^ca-option[0-2]$/.test(id))return;
      const option=options[Number(id.slice(-1))];
      if(wrong.has(option))return;
      const response=find('.ca-response'), correct=option===card;
      if(correct){
        done=true;
        if(!wrong.size)score++;
        solved++;
        if(solved===total)return finish(card);
        find('.ca-stats').outerHTML=stats();
        b.classList.add('ca-right');
        find('.ca-options').querySelectorAll('button').forEach(el=>el.disabled=true);
      }else{
        wrong.add(option);
        b.disabled=true;b.classList.add('ca-wrong');
      }
      response.innerHTML=correct?
        `<div class="ca-note"><b>${wrong.size?'¡Corregido!':'¡Correcto!'}</b>${note(card)}${action('ca-next','Siguiente'+icon('arrow'),'btn primary')}</div>`:
        `<div class="ca-note ca-retry" tabindex="-1"><b>Inténtalo otra vez</b><p><span lang="en">${esc(option.en)}</span> significa «${esc(option.es)}».</p><p>${esc(card.hint)}</p></div>`;
      find(correct?'[data-cr="ca-next"]':'.ca-note').focus({preventScroll:true});
      response.scrollIntoView({block:'nearest'});
    });
  }
  function finish(last){
    if(finished)return;
    finished=true;
    const reward=onReward('parts',score,total);
    render(`<section class="ca-end"><h2>${score===total?'¡Ronda perfecta!':'¡Ronda completa!'}</h2>
      <p>${score} de 4 al primer intento. ${score<total?'Ya corregiste el resto.':''}</p></section>
      <div class="ca-prize">${esc(reward)}</div>
      <div class="ca-controls">${action('ca-again','Jugar otra vez','btn primary')}${action('ca-hub','Ver juegos')}</div>
      <div class="ca-review"><b>Último acierto</b>${note(last)}</div>`);
  }
  function begin(){
    score=solved=0;finished=false;
    deck=shuffle(cards).slice(0,total);
    turn();
  }
  begin();
}

export {truckSVG,openWorkshop,modelName,partsGame};
