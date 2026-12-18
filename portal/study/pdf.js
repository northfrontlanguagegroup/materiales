// Self-contained vector booklet. All page graphics and internal links are local.
// PDF's standard Helvetica faces use WinAnsi; ASCII octal escapes keep byte offsets stable.
const W=468,H=744,edge=24,wide=W-2*edge;
const ink='102B44',teal='08766D',pale='D8F3EC',gold='FFBE3F',paper='FFFFFF',muted='425D76',rule='D8E4ED';
const two=n=>String(n).padStart(2,'0');
const chars='€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ';
const text=s=>String(s??'').normalize('NFC').replace(/[\s\u00a0]+/g,' ').trim().replace(/[→←−‐‑]/gu,c=>
  c==='→'?'->':c==='←'?'<-':'-');
const code=c=>c.charCodeAt(0)<=255?c.charCodeAt(0):chars.includes(c)?128+chars.indexOf(c):63;
const literal=s=>'('+Array.from(text(s),c=>{
  const n=code(c);
  return n<32||n>126||'()\\'.includes(c)?'\\'+n.toString(8).padStart(3,'0'):c;
}).join('')+')';
// Standard character advances, in thousandths of an em, indexed from space.
const widths=[
  [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,
   584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,
   667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,
   278,556,500,722,500,500,500,334,260,334,584,761,556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,
   0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,
   584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,
   667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,
   556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],
  [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,
   584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,
   667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,
   333,611,556,778,556,556,500,389,280,389,584,761,556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,
   0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,
   584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,
   667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,
   556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],
];
function width(s,size,bold){
  let total=0;
  for(const c of text(s))total+=widths[bold?1:0][code(c)-32]??556;
  return total*size/1000;
}
function lines(s,w,size,bold){
  let line='';
  const all=[];
  for(const word of text(s).split(' ')){
    const next=line?line+' '+word:word;
    if(width(next,size,bold)<=w){line=next;continue}
    if(line)all.push(line);
    line='';
    for(const c of word){
      if(width(line+c,size,bold)>w){all.push(line);line=''}
      line+=c;
    }
  }
  if(line)all.push(line);
  return all;
}
const round=x=>Math.round(x*100)/100;
const colors=new Map();
function rgb(hex){
  if(!colors.has(hex))colors.set(hex,hex.match(/../g).map(v=>Math.round(parseInt(v,16)*1000/255)/1000).join(' '));
  return colors.get(hex);
}
// Draw in points from the top left. Text uses an upright local transform.
function drawing(){
  const out=[],links=[];
  const put=(...args)=>out.push(args.join(' '));
  const point=(x,y)=>round(x)+' '+round(y);
  function rect(x,y,w,h,color,r=0){
    if(!r){put(rgb(color),'rg',point(x,y),point(w,h),'re f');return}
    r=Math.min(w/2,h/2,r);
    const k=r*.448;
    put(rgb(color),'rg',point(x+r,y),'m',point(x+w-r,y),'l',point(x+w-k,y),point(x+w,y+k),point(x+w,y+r),'c',
      point(x+w,y+h-r),'l',point(x+w,y+h-k),point(x+w-k,y+h),point(x+w-r,y+h),'c',
      point(x+r,y+h),'l',point(x+k,y+h),point(x,y+h-k),point(x,y+h-r),'c',
      point(x,y+r),'l',point(x,y+k),point(x+k,y),point(x+r,y),'c f');
  }
  const dot=(x,y,r,color)=>rect(x-r,y-r,2*r,2*r,color,r);
  const line=(x1,y1,x2,y2,color=rule,t=1)=>put(rgb(color),'RG',round(t),'w',point(x1,y1),'m',point(x2,y2),'l S');
  function shape(color,...points){
    put(rgb(color),'rg',point(points[0],points[1]),'m');
    for(let i=2;i<points.length;i+=2)put(point(points[i],points[i+1]),'l');
    put('h f');
  }
  function label(value,x,y,size,color=ink,bold=false,align='left',scale=1){
    if(align!=='left')x-=width(value,size,bold)*scale*(align==='center'?.5:1);
    put('BT',rgb(color),'rg',bold?'/B':'/R',round(size),'Tf',round(scale),'0 0 -1',point(x,y+size*.8),'Tm',literal(value),'Tj ET');
  }
  function block(value,x,y,w,size,color=ink,bold=false,leading=1.25){
    for(const part of lines(value,w,size,bold)){
      label(part,x,y,size,color,bold);
      y+=size*leading;
    }
    return y;
  }
  function fit(value,x,y,w,size,count,color=ink,bold=true){
    while(lines(value,w,size,bold).length>count&&size>9)size-=.5;
    return block(value,x,y,w,size,color,bold,1.13);
  }
  const link=(x,y,w,h,page)=>links.push({bounds:[x,H-y-h,x+w,H-y].map(round).join(' '),page});
  const place=(name,y,height)=>put('q 1 0 0',round(height/168),'0',round(y),'cm /'+name+' Do Q');
  return {out,links,put,rect,dot,line,shape,label,block,fit,link,place};
}

// Illustration components are shared by all pages as PDF Form XObjects.
function truck(d,x,y,scale,body){
  const {put,rect,shape,line,dot}=d;
  put('q',scale,'0 0',scale,x,y,'cm');
  rect(0,84,306,6,'223B50',3);
  rect(13,59,276,14,'324B61');
  rect(4,3,206,59,'A9CCDA',2);
  rect(6,4,202,53,'F7FAF4');
  for(let i=13;i<208;i+=9)line(i,5,i,55,'CEE0E2',.8);
  rect(5,57,204,4,paper);
  for(let i=6;i<205;i+=20)rect(i,58,10,2,'D4553A');
  shape('0A786D',15,41,41,20,66,20,40,41);
  shape('F5A62F',47,41,72,20,85,20,60,41);
  rect(110,65,3,12,'213948');
  rect(105,76,13,3,'213948');
  rect(219,7,6,53,'8097AC');
  rect(220,6,2,54,'E2F0F5');
  rect(221,31,5,29,'273C51');
  shape(body,226,58,226,17,232,4,252,4,268,20,274,41,295,45,301,54,301,70,223,70);
  shape('FFD889',231,8,235,5,250,5,254,8);
  shape('173A51',248,22,266,22,272,40,248,40);
  shape('42738C',250,23,264,23,252,38,250,38);
  rect(228,46,39,3,'FFCE78');
  rect(247,42,6,1.6,ink);
  rect(232,55,24,13,'D6E5ED',2);
  rect(233,63,22,4,'94B8CA');
  rect(239,55,1.5,13,'698797');rect(250,55,1.5,13,'698797');
  rect(294,50,7,6,'FFF3AA');rect(299,58,5,8,'A6BFCC');
  line(276,30,276,43,ink,1.5);rect(274,28,5,8,'DCEAF0',1);
  rect(290,66,15,5,'BECED5',1);
  for(const a of [25,55,177,207,277]){
    dot(a,73,14.5,'142D40');dot(a,73,10.5,'2A4056');dot(a,73,8.5,'D9E7EB');
    dot(a,73,6,'728DA1');dot(a,73,3,'EAF3F5');
  }
  put('Q');
}
function city(d,night){
  const {rect}=d;
  for(let i=0;i<20;i++){
    const h=16+(i*19%48),x=24*i;
    rect(x,112-h,23,h,night?'28445E':'7EA7B3');
    rect(x+16,112-h,7,h,night?'203954':'638C9F');
    for(let j=0;j<h-5;j+=10)rect(x+5,118-h+j,7,3,(i+j)%3?'CADFDF':gold);
  }
}
function crate(d,x,y){
  const {rect,line}=d;
  rect(x,y,42,35,'D69953');rect(x,y,34,35,'F5C782');
  rect(x+13,y,8,12,'BC8046');rect(x+4,y+21,12,8,'FFF2D4');
  line(x+8,y+23,x+8,y+28,ink,1.5);
  line(x+11,y+23,x+11,y+28,ink,1.5);
}
function artwork(name){
  const d=drawing(),{rect,shape,dot,line}=d;
  const night=name==='Night',depot=name==='Dock',office=name==='Log',hills=name==='Road';
  rect(0,0,W,168,night?'16344F':hills?'BCE6E4':'C8E4EE');
  dot(385,41,28,night?'FDEDC3':'FFCD59');
  if(night){
    dot(374,33,24,'16344F');
    for(let i=0;i<20;i++)dot((i*81)%345,7+i*13%32,i%3?.9:1.3,'F2E3C4');
  }else{
    for(const [x,y] of [[28,23],[270,29],[162,10]]){
      dot(x+18,y+8,8,'FEF8E5');dot(x+30,y+9,6,'FEF8E5');
      rect(x,y+10,54,6,'FEF8E5',3);
    }
  }
  shape(night?'31506A':'92B9C4',0,55,37,44,92,77,144,52,172,64,227,44,302,88,386,60,468,28,468,125,0,125);
  shape(night?'28435D':'537F8D',0,78,73,65,131,94,188,65,227,87,321,59,423,78,468,54,468,128,0,128);
  if(night||office)city(d,night);
  else if(depot){
    rect(0,18,198,104,'98B7C2');rect(0,16,203,10,teal);
    for(let x=9;x<182;x+=64){
      rect(x,40,53,75,ink);
      for(let y=44;y<73;y+=6)rect(x+2,y,49,5,'8AA6B3');
      rect(x+17,30,20,6,'FFE9A4');
    }
  }else{
    shape('D28B65',0,82,60,82,95,99,180,89,232,101,384,83,434,54,468,54,468,120,0,120);
    shape('F0BC7B',0,97,105,101,256,105,373,97,468,72,468,126,0,126);
    for(const x of [17,444]){
      rect(x,76,7,37,teal,3);rect(x-8,82,5,14,teal,2);rect(x-8,92,12,5,teal,2);
      rect(x+9,84,5,17,teal,2);rect(x,98,14,5,teal,2);
    }
  }
  rect(0,112,W,14,night?'415367':'68808D');
  rect(0,116,W,3,night?'8BA1AF':'FDE7B6');
  rect(0,121,W,47,'374F64');
  for(let x=-8;x<W;x+=121)shape('FFE19B',x,158,x+12,152,x+91,152,x+79,158);
  if(depot){
    truck(d,160,56,.96,'CA4330');
    rect(8,137,144,6,ink);
    for(const [x,y] of [[14,102],[58,102],[102,102],[36,65],[80,65]])crate(d,x,y);
  }else if(office||name==='Time'){
    truck(d,220,59,.78,'DB5337');
    rect(0,144,W,25,'C28E5E');
    if(office){
      rect(34,11,144,151,ink,8);rect(43,22,126,130,'FFF9E9',2);
      rect(78,11,56,20,'7997A7',4);dot(106,15,10,'7997A7');dot(106,14,4,ink);
      for(let i=0;i<4;i++){
        const y=45+25*i;
        rect(55,y,15,15,'CEEBE7',2);
        if(i<3){line(58,y+7,63,y+11,teal,2);line(63,y+11,70,y,teal,2)}
        rect(81,y+3,74-i*5,3,'7191A6');rect(81,y+10,45+i*4,2,'B3CAD3');
      }
    }else{
      // A stopwatch avoids suggesting a particular appointment time.
      rect(102,8,8,23,ink);rect(93,4,26,8,'E6633D',3);
      line(145,47,157,32,ink,8);
      dot(106,88,64,ink);dot(106,88,56,'FFFCF1');
      for(let i=0;i<12;i++){
        const angle=i*Math.PI/6;
        dot(106+Math.cos(angle)*48,88+Math.sin(angle)*48,i%3?1.8:3,teal);
      }
      line(106,88,135,59,ink,5);dot(106,88,6,'E6633D');
    }
  }else if(name==='Crossing'){
    truck(d,5,65,.66,'0D8C89');truck(d,240,74,.73,'D74D38');
    rect(221,27,7,113,'314861');
    line(197,14,251,52,paper,12);line(197,52,251,14,paper,12);
    rect(193,60,62,29,ink,8);dot(209,74,10,'F85F48');dot(239,74,10,'863C42');
  }else if(name==='Route'){
    truck(d,158,56,.96,'D54C35');
    rect(67,73,7,65,'4A606B');rect(21,13,106,62,teal,6);
    rect(25,17,98,54,paper,4);rect(27,19,94,50,teal,3);
    shape(paper,44,61,64,26,68,26,55,61);
    shape(paper,103,61,83,26,79,26,92,61);
    rect(72,26,3,6,paper);rect(72,36,3,9,paper);rect(71,50,5,11,paper);
  }else{
    if(night)shape('B8C9B2',389,100,468,110,468,134,389,108);
    truck(d,49,33,1.24,night?'E79128':'DA4937');
  }
  return d.out.join('\n');
}
function theme(value,fallback){
  const s=text(value).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  if(/ferro|railroad/.test(s))return 'Crossing';
  if(/document|paper|insp[e]|check|licen|pape[l]|numero|direcc|address|formular|entrevista/.test(s))return 'Log';
  if(/reloj|hora|cita|tiempo|clock|appointment|time|tarde|minute/.test(s))return 'Time';
  if(/se[nñ]al|sign|letrero|cruce|izquierda|derecha|salida|turn|gira|ruta/.test(s))return 'Route';
  if(/d[eo]ck|carg|anden|warehouse|mercancia|almacen|patio|caja|deliver|load/.test(s))return 'Dock';
  if(/noche|night|evening|oscuro/.test(s))return 'Night';
  return fallback;
}

function header(d,tag){
  d.label('NORTH',edge,19,18,paper,true,'left',.82);
  d.label('FRONT',edge+54,19,18,gold,true,'left',.82);
  d.label(tag,W-edge,23,10.5,gold,true,'right');
}
function footer(d,caption,i,total){
  const light=i===0;
  d.line(edge,H-44,W-edge,H-44,light?'33566D':rule);
  d.label(light?'Guía de estudio':'Volver al índice',edge,H-29,11,light?gold:teal,true);
  if(!light)d.link(edge,H-41,104,36,0);
  d.label(caption,W/2,H-29,11,light?'D2E7EF':muted,false,'center');
  d.label(two(i+1)+' / '+two(total),W-edge,H-29,11,light?'D2E7EF':muted,false,'right');
}
function cover(d,book,caption,names,art){
  d.rect(0,0,W,H,ink);
  header(d,book.extra?'PRÁCTICA ADICIONAL':'INGLÉS PARA OPERADORES');
  d.label(caption.toUpperCase(),edge,61,12,'9ADFD3',true);
  const titleBottom=d.fit(book.title,edge,86,wide,31,2,paper);
  const bottom=d.fit(book.goal,edge,titleBottom+8,wide,14.5,3,'DEEBF3',false);
  const artTop=Math.max(173,bottom+14);
  d.place(art,artTop,168);
  const top=artTop+190;
  d.label('Índice',edge,top,21,paper,true);
  d.label('Toca un tema para abrirlo',W-edge,top+6,11,'B4D9E7',false,'right');
  const rows=Math.ceil(names.length/2);
  const gap=(639-top-34)/rows;
  names.forEach(([title,page],i)=>{
    const x=edge+(i%2)*214,y=top+34+Math.floor(i/2)*gap;
    const h=Math.min(46,gap-6);
    d.rect(x,y,206,h,'1B415C',6);
    d.label(two(page+1),x+10,y+(h-12)/2,12,'8DE2D3',true);
    let size=12;
    while(lines(title,166,size,true).length>2&&size>8)size-=.5;
    const count=lines(title,166,size,true).length;
    d.block(title,x+33,y+(h-size*count*1.11)/2,166,size,paper,true,1.11);
    d.link(x,y,206,h,page);
  });
  d.block('Estudia con el camión estacionado. Lee cada frase en voz alta y resuelve los ejercicios antes de consultar las respuestas.',edge,655,wide,11.5,'CEE1EC');
}
function tryLayout(d,draw,limit,what){
  for(let step=0;step<=15;step++){
    const layer=drawing();
    const bottom=draw(layer,1-step*.025);
    if(bottom<=limit){
      d.out.push(...layer.out);
      d.links.push(...layer.links);
      return;
    }
  }
  // Never silently omit or crop a question if a future edition exceeds the page.
  throw Error('El contenido supera el espacio para '+what+'.');
}
function cardPage(d,c,index,choices,answerPage,art){
  d.rect(0,0,W,91,ink);
  header(d,'LECCIÓN '+two(index+1));
  d.fit(c[0],edge,47,wide,25,1,paper);
  d.place(art,91,155);
  tryLayout(d,(p,f)=>{
    const x=edge;
    let y=263;
    p.label('LEE Y REPITE',x,y,11*f,teal,true);y+=23*f;
    for(const i of [1,3]){
      p.dot(x+11,y+10*f,10*f,pale);
      p.label(i===1?'1':'2',x+11,y+4*f,12*f,teal,true,'center');
      y=p.block(c[i],x+31,y,wide-31,16.5*f,ink,true,1.17);
      y=p.block(c[i+1],x+31,y+3*f,wide-31,13.5*f,muted,false,1.23)+12*f;
      if(i===1){p.line(x,y,W-x,y);y+=12*f}
    }
    const tipSize=13.5*f;
    const h=lines(c[5],wide-30,tipSize,false).length*tipSize*1.3+23*f;
    p.rect(x,y,wide,h,'FFF2D8',7);p.rect(x,y,3.4,h,gold);
    p.block(c[5],x+15,y+12*f,wide-30,tipSize,'68420A',false,1.3);
    y+=h+19*f;
    p.label('TU TURNO',x,y,11*f,teal,true);
    p.label('Comprobar respuesta',W-x,y,11*f,teal,true,'right');
    p.link(W-x-140,y-6,140,24,answerPage);
    y=p.block(c[6],x,y+20*f,wide,15.5*f,ink,true,1.18)+10*f;
    for(const [i,value] of choices.entries()){
      const size=14*f;
      const rowH=lines(value,wide-50,size,false).length*size*1.2+16*f;
      p.rect(x,y,wide,rowH,'EEF4F8',6);
      p.label('ABC'[i],x+12,y+(rowH-size)/2,size,teal,true);
      p.block(value,x+36,y+8*f,wide-50,size,ink,false,1.2);
      y+=rowH+6*f;
    }
    return y;
  },696,c[0]);
}
function challenge(d,book,art,keyPage){
  d.rect(0,0,W,96,ink);
  header(d,'RETO ORAL');
  d.label('Ahora te toca hablar',edge,50,26,paper,true);
  d.place(art,96,168);
  tryLayout(d,(p,f)=>{
    p.label('SITUACIÓN',edge,285,11.5*f,teal,true);
    let y=p.block(book.scene,edge,285+23*f,wide,15*f,ink,false,1.32)+22*f;
    p.label('TU RETO',edge,y,11.5*f,teal,true);
    y=p.block(book.challenge,edge,y+22*f,wide,17*f,ink,true,1.26)+25*f;
    p.block('Anota las ideas clave y después responde en inglés sin leer.',edge,y,wide,13*f,muted);
    y+=38*f;
    for(let row=y;row<623;row+=35)p.line(edge,row,W-edge,row);
    return y+35*f;
  },625,'el reto oral');
  d.rect(edge,642,wide,39,teal,7);
  d.label('Ver una respuesta modelo',W/2,654,14,paper,true,'center');
  d.link(edge,642,wide,39,keyPage);
}
function solutions(d,book,items,part,total,last){
  d.rect(0,0,W,120,ink);
  header(d,'RESPUESTAS'+(total>1?'   /   '+(part+1)+' DE '+total:''));
  d.label('Revisa tus respuestas',edge,48,25,paper,true);
  d.label('Toca el número para volver a la lección.',edge,88,13,'D8E9F4');
  tryLayout(d,(p,f)=>{
    let y=143;
    const gap=(last?14:21)*f;
    for(const {index,c,letter} of items){
      p.rect(edge,y,34,34,pale,7);
      p.label(two(index+1),edge+17,y+9,15,teal,true,'center');
      const q=p.block(c[6],edge+46,y,wide-46,14*f,ink,true,1.22);
      const a=p.block(letter+') '+c[7],edge+46,q+6*f,wide-46,15*f,teal,true,1.17);
      const b=p.block(c[10],edge+46,a+5*f,wide-46,13.5*f,muted,false,1.25);
      p.link(edge,y-4,wide,b-y+9,index+1);
      y=Math.max(y+35,b)+gap;
      p.line(edge,y,W-edge,y);
      y+=gap;
    }
    if(last){
      p.label('RETO ORAL     /     RESPUESTA MODELO',edge,y,11.5*f,teal,true);
      const size=15*f;
      const h=lines(book.model,wide-28,size,true).length*size*1.25+27*f;
      y+=24*f;
      p.rect(edge,y,wide,h,'EEF4F8',7);
      p.block(book.model,edge+14,y+14*f,wide-28,size,ink,true,1.25);
      y+=h+12*f;
      p.label('Repetir el reto',edge,y,12*f,teal,true);
      p.link(edge,y-5,140,25,book.cards.length+1);
      y+=18*f;
    }else{
      if(y<520){
        p.label('PRÁCTICA LIBRE',edge,y,11.5,teal,true);
        y=p.block('Elige una de estas respuestas y úsala en una oración nueva.',edge,y+23,wide,13,muted);
        for(let row=y+32;row<615;row+=34)p.line(edge,row,W-edge,row);
      }
      y=Math.max(642,y);
      p.label('Siguiente página de respuestas',edge,y,13*f,teal,true);
      p.link(edge,y-6,230,26,book.cards.length+3+part);
      y+=20*f;
    }
    return y;
  },689,'las respuestas');
}

function assemble(pages,title,assets){
  const objects=[];
  const add=value=>objects.push(value);
  const ref=id=>id+' 0 R';
  const stream=(source,fields='')=>'<< '+fields+' /Length '+source.length+' >>\nstream\n'+source+'\nendstream';
  const catalog=add('<< /Type /Catalog /Pages 2 0 R /PageLayout /SinglePage >>');
  add(null);
  const font=family=>ref(add('<< /Type /Font /Subtype /Type1 /BaseFont /'+family+' /Encoding /WinAnsiEncoding >>'));
  const fonts='/Font << /R '+font('Helvetica')+' /B '+font('Helvetica-Bold')+' >>';
  const forms=Array.from(assets,name=>'/'+name+' '+ref(add(stream(artwork(name),
    '/Type /XObject /Subtype /Form /BBox [0 0 468 168] /Resources << >>')))).join(' ');
  const resources=add('<< '+fonts+' /XObject << '+forms+' >> >>');
  const ids=pages.map(()=>add(null));
  objects[1]='<< /Type /Pages /Kids ['+ids.map(ref).join(' ')+'] /Count '+pages.length+' >>';
  pages.forEach(({out,links},i)=>{
    const body=add(stream('q 1 0 0 -1 0 '+H+' cm\n'+out.join('\n')+'\nQ'));
    const annotations=links.map(({bounds,page})=>ref(add('<< /Type /Annot /Subtype /Link /Rect ['+bounds+
      '] /Border [0 0 0] /Dest ['+ref(ids[page])+' /Fit] >>')));
    objects[ids[i]-1]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources '+ref(resources)+
      ' /Contents '+ref(body)+' /Annots ['+annotations.join(' ')+'] >>';
  });
  const info=add('<< /Title '+literal(title)+' /Author (NorthFront) /Creator (NorthFront) >>');
  let pdf='%PDF-1.4\n';
  const positions=['0000000000 65535 f '];
  objects.forEach((object,i)=>{
    positions.push(String(pdf.length).padStart(10,'0')+' 00000 n ');
    pdf+=(i+1)+' 0 obj\n'+object+'\nendobj\n';
  });
  const xref=pdf.length;
  pdf+='xref\n0 '+positions.length+'\n'+positions.join('\n')+'\ntrailer\n<< /Size '+positions.length+
    ' /Root '+ref(catalog)+' /Info '+ref(info)+' >>\nstartxref\n'+xref+'\n%%EOF\n';
  return new Blob([pdf],{type:'application/pdf'});
}
export async function makeBook(book,group,n){
  const present=value=>typeof value==='string'&&value.trim().length>0;
  if(![book?.title,book?.scene,book?.goal,book?.challenge,book?.model].every(present)||
    !Array.isArray(book.cards)||!book.cards.length||
    !book.cards.every(c=>Array.isArray(c)&&c.length===11&&c.every(present)))throw Error('El libro está incompleto.');
  const count=book.cards.length;
  const seed=Array.from(book.title+group+n).reduce((h,c)=>(h*31+c.codePointAt(0))>>>0,0);
  const perPage=Math.ceil(count/Math.ceil(count/4));
  let random=seed;
  const draw=limit=>{
    random=(Math.imul(1664525,random)+1013904223)>>>0;
    return Math.floor(random/4294967296*limit);
  };
  const slots=Array.from({length:count},(_,i)=>(i+seed)%3);
  for(let i=count-1;i>0;i--){
    const j=draw(i+1);
    [slots[i],slots[j]]=[slots[j],slots[i]];
  }
  const answers=book.cards.map((c,index)=>{
    const slot=slots[index];
    const choices=draw(2)?[c[8],c[9]]:[c[9],c[8]];
    choices.splice(slot,0,c[7]);
    return {index,c,letter:'ABC'[slot],choices};
  });
  const caption=group+'  /  Sesión '+n;
  const names=answers.map(({c,index})=>[c[0],index+1]);
  names.push(['Reto oral',count+1],['Respuestas',count+2]);
  const parts=Math.ceil(count/perPage);
  const pages=Array.from({length:count+2+parts},drawing);
  const assets=new Set();
  function art(name){assets.add(name);return name}
  const lead=theme(book.title+' '+book.scene,'Road');
  cover(pages[0],book,caption,names,art(lead));
  let prev=lead;
  const cycle=['Road','Dock','Night','Log','Time','Route'];
  for(const {index,c,choices} of answers){
    let name=theme(c[0]+' '+c[1]+' '+c[3],cycle[(seed+index)%cycle.length]);
    if(name===prev)name=cycle[(cycle.indexOf(name)+1+index%4)%cycle.length];
    prev=name;
    cardPage(pages[index+1],c,index,choices,count+2+Math.floor(index/perPage),art(name));
  }
  challenge(pages[count+1],book,art(lead),pages.length-1);
  for(let i=0;i<parts;i++)solutions(pages[count+2+i],book,answers.slice(i*perPage,(i+1)*perPage),i,parts,i===parts-1);
  pages.forEach((page,i)=>footer(page,caption,i,pages.length));
  return assemble(pages,'NorthFront · '+book.title+' | '+caption,assets);
}
export async function downloadBook(book,group,n){
  const url=URL.createObjectURL(await makeBook(book,group,n));
  const a=document.createElement('a');
  a.href=url;
  a.download='NorthFront-'+text(group).replace(/[^a-z0-9]+/gi,'-')+'-Sesion-'+Number(n)+'.pdf';
  document.body.append(a);
  try{a.click()}finally{
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
}
