// Postales de ruta. Las capas son comunes y cada silueta representa un lugar de la ciudad.
let nfCitySerial=0;
function cityScene(index){
  const id='nfCity'+(++nfCitySerial)+'-';
  const palettes=[
    '265675 ee8677 ffd276 b66967 684962 303655 19283d', // Dallas
    '124668 40aac4 fce29f 7795a1 47627c 273851 112436', // Houston
    '526094 e57e6f ffd58e c36d60 764761 353357 1c263f', // Tulsa
    '1a527c f5795f ffc870 c35b58 834264 48304e 211f37', // Albuquerque
    '236c83 f99e4e ffdb7b df7144 a74745 4e3143 21283a', // Phoenix
    '4a4586 df6893 ffbd75 b45077 743d69 3a3154 191b32', // Los Ángeles
    '28758a 75c3bf ffe099 bf8461 925052 503145 222337', // San Antonio
    '2a508e e76f51 ffbd65 d4523c 973842 4c2940 221e34', // El Paso
    '27416c 6482a8 ffb68f 9f6d7f 65495f 36304e 171b33', // Kansas City
    '175887 84c6c1 fde4b0 d68862 af4941 602e38 2e2132', // Denver
    '184480 df82a0 ffc697 a75a80 704569 373459 181c36', // Chicago
    '102952 5d5087 f68978 b35270 673a65 302d52 141d38'  // Memphis
  ];
  const i=Number.isInteger(index)&&palettes[index]?index:0;
  const [top,mid,light,far,rock,shade,ink]=palettes[i].split(' ').map(s=>'#'+s);
  const cream='#fff0ba', gold='#ffbe55', white='#fff9db';
  const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
  const p=(d,f)=>`<path fill="${f}" d="${d}"/>`;
  const line=(d,s,w=2,dash='')=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="none"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const r=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const dot=(x,y,a,f)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${f}"/>`;
  const at=(x,y,z,art)=>`<g transform="translate(${x} ${y}) scale(${z})">${art}</g>`;
  const color=name=>'url(#'+id+name+')';
  const grad=(name,c,attr='x2="0" y2="1"')=>`<linearGradient id="${id+name}" ${attr}>${c.map((a,j)=>`<stop offset="${Math.round(j*100/(c.length-1))}%" stop-color="${a}"/>`).join('')}</linearGradient>`;
  const sunX=[821,555,853,820,589,568,850,543,446,834,555,829][i];
  const sunY=[142,132,140,142,159,151,127,158,148,166,135,139][i];
  function sky(){
    const cloud=(x,y,s)=>at(x,y,s,
      p('M-99 0L-62-3Q-51-13-39-10Q-35-25-16-23Q5-55 27-25Q49-25 53-12L63-11L68-4L105 0Z',white)+
      p('M-47 7H72L32 10Z M-102 13H-21L-55 16Z',cream));
    return r(0,0,1000,366,color('sky'))+
      dot(sunX,sunY,212,color('halo'))+dot(sunX,sunY,65,'#fff7ae24')+
      dot(sunX,sunY,57,white)+
      `<g opacity=".37">${cloud(176+i*9,90+(27*i)%91,.8+i%4*.23)}${cloud(425-i*5,60+(i*58+114)%155,.74)}${cloud(sunX+(sunX>700?99:-99),sunY+26,1.18)}${cloud(910,51+i*5,.48)}</g>`+
      p('M0 184L300 190H0M245 114L467 110L342 118ZM766 96L1000 82V90ZM803 217L961 221L890 224ZM40 42L274 60L120 43Z','#fff9cb40')+
      at((sunX>700?528:871)-i%4*24,57+(i*17+14)%62,.9,line('M-36 1q9-3 15 4q3-8 12-9M-2 22q6-2 11 3q2-7 9-8M12-11q6-1 10 4q4-6 10-6',shade,2.6))+
      ((i===8||i===11)?repeat(30,j=>dot((j*287)%997,8+(j*107)%117,1+j%2*.55,cream)):'');
  }
  function skyline(y,base,seed,colors,windows=false){
    // Horizontes reproducibles, incluso si se vuelve a abrir una ruta.
    let shape='',bars='',x=-5;
    for(let n=1;x<1000;n++){
      const k=(n*n*97+53*n+seed*39)%181;
      const w=13+(k%36), h=Math.round(base*(.16+k/210)), yy=y-h;
      shape+=r(x,yy,w,h,colors)+r(x+4,yy-5,w-10,6,colors);
      if(k%3===0)shape+=line(`M${x+7} ${yy}v-17`,colors,2);
      if(windows){
        bars+=r(x,yy,4,h,'#ffd68344');
        if(k%2)bars+=line(`M${x+9} ${yy+6}v${h-8}m6 0v-${h-8}`,k%3?'#ffdc8582':'#fff6c138',3,'3 6');
      }
      x+=w-1;
    }
    return shape+bars;
  }
  const palm=(x,y,s)=>at(x,y,s,
    p('M-6 0Q7-73-2-140Q13-94 3 0ZM0-137Q-27-162-54-136Q-25-145-13-132Q-45-139-51-102Q-36-123-12-124Q-38-113-27-79Q-22-108 1-124Q29-115 32-88Q43-116 19-128Q37-129 55-114Q48-142 14-138Q35-152 49-140Q31-167 8-148Q8-163-11-174Q-2-151 0-137Z',ink));
  const shrubs=(y,f)=>p('M0 380V'+y+repeat(50,j=>'q10 -'+(7+(j*37)%22)+' 20 '+(j%2===0?-5:5))+'V380Z',f);
  function dallas(){
    const globe=at(707,110,1,
      dot(0,0,48,shade)+dot(0,0,44,rock)+dot(8,5,37,shade)+
      repeat(8,j=>`<ellipse rx="23" ry="46" transform="rotate(${22.5*j})" stroke="${j%2?light:gold}" stroke-width="1.35" fill="none"/>`)+
      repeat(8,j=>`<g transform="rotate(${45*j})">${line('M0-23L9-10L0 0L-9-10Z',gold,1.4)}${dot(0,-14,2.6,white)}</g>`)+
      repeat(24,j=>`<g transform="rotate(${15*j})">${dot(0,-45,3.1,white)}${dot(0,-33,1.9,cream)}</g>`)+dot(0,0,4,cream));
    return skyline(354,127,3,far)+
      p('M343 361V218L384 169H435V361M510 361V144H530V117H547V144H568V361M837 361V199H867V178H882V199H900V361',rock)+
      line('M349 220L386 176H429V290M356 221L390 182H422V290M363 224L394 188H415V290',light,2)+
      line('M510 152H566V337M520 161H564M539 117V84M865 178V156',light,3)+
      skyline(354,97,4,rock,true)+
      p('M676 355L696 137H718L738 355Z',shade)+
      line('M684 348L699 143M712 350V149M727 347L715 150',light,5)+
      p('M668 135L684 158H730L746 135Z',shade)+line('M678 146H737',gold,4)+globe+
      skyline(360,65,8,shade,true)+
      line('M0 329Q284 318 495 342T1000 316',ink,12);
  }
  function houston(){
    const carrier=p('M-184 24L-213-48H-183L-127 9H104Q125 9 135 18Q188 22 187 37Q186 53 126 54H-96L-184 37Z',white)+
      p('M-205-30H-186L-146 10L-173 8ZM-184 25Q53 42 187 32L184 42Q52 54-124 41Z',top)+
      p('M-111 41H121L182 37Q177 53 118 54H-96Z','#91afbb')+
      line('M-132 22H88',shade,4,'5 5')+p('M107 15H127L135 20H109Z',shade)+
      p('M22 36L-102 72L-139 70L-32 34Z',shade)+
      p('M19 34L-104 66H-130L-35 33Z','#becbd0')+
      repeat(2,j=>at(-86+54*j,58,1,p('M-11 0H21V21H-11L-20 17V5Z',white)+r(16,0,7,21,ink)+r(-13,15,28,6,'#92a4ad')));
    const shuttle=p('M-102-12V-37H-83L-107-105H-86L-42-40H38Q59-40 79-24L116-9Q126-3 108 0H-94Z',white)+
      p('M-102-11L-27-12L101-14L116-9Q126-3 108 0H-94ZM-107-105H-99L-74-39H-83ZM52-35L66-32L75-24H55Z',ink)+
      p('M-53-22L-99-4H-18L8-20Z','#a1b9c2')+
      p('M-101-32L-121-37V-22H-101ZM-100-16L-128-19V-4H-100Z',shade)+line('M-56-33H40',far,2)+dot(-23,-25,5,'#2475a3');
    return skyline(358,83,11,far)+
      p('M0 341L225 274H490V343H810V294L896 260H1000V358H0Z',rock)+
      line('M16 344L225 282H489M810 305L896 268H1000',cream,5)+
      line('M623 236V348M766 234V348',shade,13)+
      at(708,177,1.06,line('M-72-2V14M62-2V13',shade,6)+carrier+shuttle)+
      shrubs(354,shade);
  }
  function tulsa(){
    const rig=at(783,74,1,
      p('M-7 0H8L44 253H-43ZM-3 22L-34 246H35Z',shade)+
      repeat(7,j=>{
        const a=7+5*j;
        return line(`M${-a} ${j*35}h${2*a}l-${2*a+5} 35h${2*a+10}l-${2*a+5}-35`,shade,3);
      })+r(-19,0,39,8,ink)+r(-37,73,73,9,ink)+line('M3 0L-72 247M3 0L82 247',shade,1.5));
    const driller=at(668,80,1,
      p('M-29 21L-22 17Q-20-1 0-2Q15 0 18 16L28 21V25H-29ZM-20 28H15L11 45L7 51L20 57L41 60L58 79L93 65L105 66L108 76L99 83L57 103L40 95L28 80L22 132L34 169L38 260H5L0 187L-10 263H-49L-38 210L-35 146L-27 131L-35 89L-51 105L-33 125L-35 141L-49 137L-70 111L-69 96L-47 65L-19 57L-14 49Z','#8d412c')+
      p('M-29 21L-22 17Q-19 0 1-2Q-9 5-8 16L21 20ZM-17 28H4L0 35L4 39L-5 45L4 49L-12 49ZM-15 53L-1 66L15 57L35 63L50 78L44 89L25 74L17 93L-3 97L-27 91L-34 76L-45 92L-65 104L-44 69L-19 60ZM53 82L91 68L102 69L94 77L56 95ZM-65 109L-54 110L-39 128L-43 133ZM-25 97L-6 105L13 99L18 128L-22 127ZM-25 141L-2 142L-18 184L-30 242H-41L-33 184ZM3 142L19 141L28 191L17 242L10 205Z',gold)+
      p('M-16 0L-10-2L-13 15L-19 15ZM-46 70L-20 62L-39 77ZM-28 80L-9 85L-13 89L-25 88ZM-30 145L-24 145L-31 179Z',cream)+
      line('M-27 133H21M-5 73V91M-8 29V39',shade,3)+r(-9,128,13,11,cream));
    return skyline(354,132,9,far)+p('M363 360V218H374V171H395V145H415V171H439V218H453V360Z',rock)+
      line('M405 150V115M390 182V290M400 172V290M411 172V290M421 182V290',light,3)+
      skyline(356,79,15,rock,true)+rig+driller+r(583,326,271,36,ink)+r(583,326,271,4,gold)+shrubs(361,shade);
  }
  function tram(){
    const gondola=at(711,140,1,
      line('M-18-5L14-17M0-10L-14 39H10Z',ink,7)+
      p('M-56 34H56L65 92L46 111H-45L-65 92Z','#c74135')+
      p('M-56 34H56L61 73H-61Z',ink)+
      p('M-50 40H28L33 67H-55ZM35 40H50L55 67H40Z','#91c4ce')+
      p('M-50 40H-19L-48 67H-55ZM0 40H18L-11 67H-29Z',cream)+
      line('M-30 37L-35 70M-3 37L-3 70',ink,4)+line('M-63 81H62',cream,5)+p('M-64 83H64L47 110H-47Z','#cb412c')+line('M-45 111H46',ink,5));
    return p('M0 234L142 135L229 193L323 167L401 205L476 197L593 249L691 212L741 242L805 193L1000 86V365H0Z',far)+
      p('M0 300L137 193L343 287L421 271L519 297L798 248L845 185L892 174L951 118L1000 111V364H0Z',rock)+
      p('M826 245L845 185L893 174L861 192L855 235ZM927 223L951 118L1000 110L964 133Z',light)+
      line('M0 356Q600 201 1000 10M0 364Q600 209 1000 18',ink,3)+gondola+
      p('M0 272L224 290L376 330L561 316L781 347L890 277L1000 223V369H0Z',shade)+
      repeat(17,j=>at(800+13*j,342-5*j,.58+(j%4)*.28,p('M0-63L-12-29L-7-32L-20-5H18L8-32L13-28Z',ink)));
  }
  const cactus=(x,y,s,f)=>at(x,y,s,`<path d="M0 0V-175M0-85Q-39-85-39-116V-131M0-53Q45-53 45-90V-109" fill="none" stroke="${f}" stroke-linecap="round" stroke-width="20"/>`+
    `<path d="M-5-122V-174M-45-132V-117M39-110V-86" fill="none" stroke="${light}" stroke-linecap="round" stroke-width="3"/>`);
  function phoenix(){
    return p('M0 304L98 211L219 260L284 204L345 173L396 197L449 195L569 257L742 230L780 255L941 166L1000 197V364H0Z',far)+
      p('M0 364V308L290 240L460 293L578 270L755 297L902 226L1000 212V364Z',rock)+
      cactus(551,329,.65,rock)+cactus(624,326,.38,shade)+cactus(819,325,.82,shade)+cactus(940,364,1.09,shade)+
      p('M0 270Q122 238 358 307T762 322L1000 287V367H0Z',shade)+
      cactus(717,334,1.37,ink)+cactus(333,327,1.04,ink)+cactus(213,342,.79,ink)+
      repeat(12,j=>at(44+89*j,362,.4+j%4*.23,p('M0 0L-65-22L-23-18L-59-51L-21-30L-32-72L-5-37L9-83L11-35L39-63L21-26L68-40L34-14L72-20L38 0Z',ink)));
  }
  function griffith(){
    const dome=(x,y,z)=>at(x,y,z,
      r(-64,0,128,77,'#cb857a')+r(-62,0,91,77,cream)+
      p('M-59 0A59 58 0 0 1 59 0Z',shade)+p('M-58-2Q-52-52-1-58Q-29-44-27-2Z','#639694')+
      line('M-4-57Q-16-27-14-2M2-57Q15-34 16-2',ink,6)+
      r(-66,-1,132,7,ink)+r(-68,6,136,5,white)+r(-64,12,128,5,shade)+
      line('M-55 43H55',shade,38,'7 13')+r(-68,70,136,8,white));
    return skyline(365,139,4,far)+
      p('M0 267L163 230L343 307L479 263L544 279L697 194L789 261L945 194L1000 235V367H0Z',rock)+
      dome(697,138,1)+dome(546,191,.62)+dome(850,191,.62)+
      r(491,217,408,67,cream)+r(491,222,408,6,shade)+r(482,214,425,6,white)+
      line('M506 250H889',rock,31,'12 7')+r(619,186,157,76,white)+r(619,192,157,6,shade)+r(632,202,130,58,shade)+
      line('M640 231H770',cream,58,'9 15')+
      p('M0 245L202 282L321 321L420 299L493 255L876 255L1000 305V365H0Z',shade)+
      shrubs(307,shade)+palm(924,363,1.7)+palm(981,365,1.28)+palm(428,366,1.34)+palm(135,364,1.6)+shrubs(357,ink);
  }
  function alamo(){
    const wall='M536 307V173H564V151Q624 151 635 133Q644 107 676 105H723Q754 107 764 133Q775 151 835 151V173H862V307Z';
    const window=(x,y)=>at(x,y,1,r(-15,0,30,49,'#c6784b')+r(-10,3,20,40,shade)+line('M-5 4V43M1 4V43M7 4V43',ink,2)+r(-19,45,38,6,cream));
    return skyline(354,101,8,far)+shrubs(251,rock)+r(381,218,601,108,'#c67248')+
      p(wall,'#d98b4f')+p('M541 303V178H570V159L620 152L653 134L677 111H720L751 118L737 305Z','#f1b96e')+
      line(wall,shade,7)+line(wall,cream,3)+
      repeat(64,j=>r(545+(j*91)%292,181+(j*j*31)%122,7+(j%5)*3,5,j%3?'#b3573438':'#ffefad78'))+
      r(646,177,108,116,'#d5884e')+r(656,170,88,11,cream)+r(656,179,88,5,rock)+
      p('M667 293V233A33 33 0 0 1 733 233V293Z',cream)+p('M673 293V234A27 27 0 0 1 727 234V293Z',ink)+
      p('M684 293V234A22 22 0 0 1 726 234V293Z',shade)+line('M705 214V288',ink,3)+
      repeat(4,j=>at([629,650,750,771][j],194,1,r(-8,0,16,100,rock)+r(-8,0,11,100,cream)+r(-13,-4,26,9,cream)+r(-10,78,20,7,cream)))+
      window(586,205)+window(810,205)+at(699,121,.8,window(0,0))+
      repeat(6,j=>r(385+j*37,247,10,48,shade))+r(382,307,605,56,shade)+palm(921,350,1.41)+palm(416,351,1.16)+shrubs(336,ink);
  }
  function franklin(){
    const star=at(733,210,1,p('M0-38L9-12L37-12L14 5L23 32L0 15L-23 32L-14 5L-37-12L-9-12Z',cream)+p('M0-22L5-7H22L8 3L14 18L0 9L-14 18L-8 3L-22-7H-5Z',rock));
    return p('M0 220L169 157L289 197L411 146L493 199L594 137L808 224L897 111L940 97L1000 132V366H0Z',far)+
      p('M0 285L182 188L234 214L277 203L416 258L490 235L569 172L609 165L627 129L657 135L697 83L714 79L741 127L781 153L807 183L862 170L933 222L1000 192V365H0Z',rock)+
      p('M409 268L569 172L609 165L627 129L657 135L697 83L714 79L692 126L661 153L675 156L631 192L585 210L606 180L552 209L513 253Z',far)+
      p('M608 167L627 129L657 135L697 83L714 79L678 130L643 149L638 139L628 158ZM530 212L569 172L583 175ZM814 196L860 170L880 186L854 185Z',light)+
      p('M0 323L281 229L435 283L514 267L597 227L567 262L675 179L700 133L686 182L636 258L732 218L749 155L756 194L822 228L899 211L1000 233V365H0Z',shade)+
      star+skyline(360,75,12,shade,true)+skyline(365,47,3,ink,true);
  }
  function union(){
    const window=(x,y)=>at(x,y,1,
      p('M-44 144V42A44 44 0 0 1 44 42V144Z',cream)+
      p('M-39 146V43A39 39 0 0 1 39 43V146Z',ink)+
      p('M-34 146V45A34 34 0 0 1 34 45V146Z',gold)+
      p('M-34 135V45A34 34 0 0 1 34 45V85Z','#ed7f5c')+
      line('M-22 18V139M-11 14V138M0 10V145M11 14V139M22 18V140M-35 45H35M-35 69H35M-35 97H35M-35 123H35',ink,4)+
      line('M-32 45L0 45L22 18M-22 18L0 45L32 45',ink,3)+r(-43,123,86,8,shade));
    return skyline(360,162,7,far)+skyline(365,122,19,rock,true)+
      r(365,192,635,171,rock)+r(352,190,648,9,cream)+line('M378 238H995',gold,41,'12 13')+
      p('M501 297V127H520L539 83H855L876 127H893V297Z',shade)+
      p('M503 120L534 92H859L890 120Z',rock)+
      r(499,121,396,199,'#c27960')+r(505,126,385,194,'#edaa70')+r(496,117,401,7,cream)+
      r(496,127,401,10,shade)+r(493,142,408,6,cream)+
      repeat(4,j=>at(517+j*120,138,1,r(-12,0,25,172,'#9c5d56')+r(-10,6,14,165,'#efa76a')+r(-12,8,4,161,cream)))+
      window(577,156)+window(697,156)+window(817,156)+
      dot(697,127,15,shade)+dot(697,127,11,cream)+line('M697 118V127L704 131',ink,2)+
      r(470,291,465,21,shade)+line('M487 329H928',gold,23,'15 13')+shrubs(353,ink);
  }
  function redRocks(){
    return p('M0 240L81 164L197 251L319 172L411 233L525 167L615 245L831 178L961 218L1000 191V363H0Z',far)+
      p('M0 299L236 237L419 301L573 217L728 304L896 268L1000 224V367H0Z',rock)+
      p('M0 274L167 210L221 254L284 174L308 170L392 236L556 282L682 261L875 298L1000 261V365H0Z',shade)+
      p('M393 334L557 198L595 185L636 113L676 84L700 93L715 172L742 194L752 252L808 324Z','#b03726')+
      p('M455 315L557 198L595 185L636 113L676 84L645 168L610 221L574 223ZM620 254L674 163L696 101L711 182L702 215Z','#eb6736')+
      p('M578 218L636 113L676 84L637 129L630 161ZM498 269L557 198L595 185L562 210Z','#ffac56')+
      p('M677 267L710 150L715 172L742 194L752 252L808 324H540L645 234L603 298ZM699 343L816 235L869 198L895 152L931 137L957 236L1000 253V370Z',shade)+
      p('M723 323L817 235L869 198L895 152L931 137L865 245L830 262ZM943 181L953 260L913 299Z','#d54427')+
      p('M0 243L133 234L235 291L355 259L507 333L777 342L881 305L1000 260V364H0Z',ink)+
      repeat(7,j=>line(`M${408+j*15} ${318+j*8}Q648 ${289+j*10} ${890-j*14} ${320+j*8}`,j%2?rock:far,4));
  }
  function chicago(){
    const bean='M512 206C482 116 619 98 689 99C789 96 889 126 883 202C880 257 802 286 777 248C751 202 650 201 615 249C579 295 524 253 512 206Z';
    return skyline(358,195,22,far)+
      p('M303 330V181H319V142H357V181H381V335ZM468 336V149H488V93H519V149H540V336ZM840 339V123L860 99L884 123V338ZM920 331L932 133H958L972 333Z',rock)+
      line('M493 93V49M513 93V57M501 103V218M857 105V57M930 153L962 184L930 212L962 239L930 267',shade,4)+
      skyline(361,92,4,shade,true)+
      p('M339 256H1000V365H285Z',shade)+line('M409 273H947M369 284H997',far,3)+
      p('M467 261Q738 242 933 261Q740 284 467 261Z',ink)+p(bean,shade)+`<clipPath id="${id}bean"><path d="${bean}"/></clipPath><g clip-path="${color('bean')}">`+
      p(bean,color('silver'))+
      p('M501 198L527 218L535 175L544 171L545 198L550 161L565 168L562 208L571 188L587 192L593 171L598 175L608 193L623 187L628 158L640 161L647 177L668 168L674 146L687 144L689 164L699 165L708 155L723 163L733 175L749 173L771 191L786 177L789 157L806 154L812 192L825 174L829 192L837 144L847 158L851 196L884 174L895 193Q803 225 758 193Q691 152 608 206Q553 233 501 198Z',shade)+
      p('M501 198Q565 244 625 197Q692 154 753 194Q830 236 891 181Q860 214 832 217Q810 235 779 211Q694 161 621 212Q540 255 501 198Z',cream)+
      p('M592 290Q688 121 793 290Z',ink)+
      p('M570 133Q657 85 799 128Q632 109 570 133Z',white)+
      line('M603 92Q545 149 584 289M734 95Q774 148 762 268M778 95Q843 136 814 278',white,1)+
      '</g>'+line(bean,white,3)+shrubs(335,shade);
  }
  function memphis(){
    return skyline(313,104,12,rock,true)+
      line('M0 294H1000M42 301V256C68 161 169 161 195 256C221 161 322 161 348 256V307',ink,9)+
      line('M44 250H347',gold,3,'3 8')+line('M41 270H350',shade,43,'4 13')+
      p('M439 301L713 66L955 301Z',shade)+
      p('M439 301L713 66L757 302Z',color('glass'))+
      p('M713 66L851 301H757Z','#4f6590')+
      repeat(11,j=>line(`M${465+j*44} 300L713 67`,j<7?'#fffbcf71':'#92acc567',2))+
      repeat(11,j=>line(`M${439+j*22} ${300-j*19}h${516-j*42}`,shade,2))+
      line('M439 301L713 66L955 301M713 66L757 301',cream,3)+dot(713,66,5,white)+
      r(0,301,1000,65,ink)+r(0,308,1000,57,shade)+
      repeat(26,j=>r(j*37,310+(j*47)%51,15+(j*13)%74,2,j%2?mid:light));
  }
  const scene=[dallas,houston,tulsa,tram,phoenix,griffith,alamo,franklin,union,redRocks,chicago,memphis][i];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      ${grad('sky',[top,mid,light])}
      <radialGradient id="${id}halo"><stop stop-color="${cream}" stop-opacity=".85"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient>
      ${grad('road',[ink,'#303b51','#242b3f'])}
      ${i===10?grad('silver',['#fffce2','#8da7c4','#334872','#ffe0b1','#c36276']):''}
      ${i===11?grad('glass',['#ffb58b','#817baf','#2b4367'],'x2="1" y2=".7"'):''}
    </defs>
    ${sky()}${scene()}
    ${r(0,361,1000,119,color('road'))}
    ${line('M0 363H1000',ink,9)}
    ${line('M0 374H1000',gold,3)}
    ${line('M0 450H1000','#f2dfb5',7,'106 82')}
  </svg>`;
}

export {cityScene};
