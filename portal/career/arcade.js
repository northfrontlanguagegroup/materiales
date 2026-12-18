import {lessonExamples} from './curriculum.js?v=20261217career2';

// Las partidas son efímeras. Solo se registra el resultado al resolver los cuatro retos.
function careerArcade({frame,action,find,icon,esc,shuffle,speaker,stopVoice,groupKey,onReward,hub,game}){
  const titles={radio:'Radio de ruta',pairs:'Une las parejas',signs:'Busca el andén'};
  const total=4,primary='btn primary',bank=lessonExamples(groupKey);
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
    const deck=shuffle(bank).slice(0,total);
    function turn(){
      const card=deck[solved], wrong=new Set();
      let done=false;
      const sound=game==='radio';
      const key=sound?'es':'gap';
      const other=shuffle(bank.filter(x=>x!==card)).slice(0,2);
      const choices=shuffle([card,...other]).map(x=>x[key]);
      const tip='“'+card.term+'” significa “'+card.gloss+'” en esta frase.';
      const note=`<p>${esc(card.source)}</p><p lang="en"><b>${esc(card.en)}</b></p><p>${esc(card.es)}</p><p>${esc(tip)}</p>`;
      const wave=[6,10,7,20,15,25,39,12,36,48,25,16,10,32,13,21,37,51,43,21,14,6,12,28,34,25,9,12,6];
      const panel=sound?`<section class="ca-radio">
        <div class="ca-signal"><span>Canal 19</span><span>Mensaje 0${solved+1}</span></div>
        <div class="ca-wave" aria-hidden="true">${wave.map((h,i)=>`<i style="height:${h}px;animation-delay:-${(i*7)%17/10}s"></i>`).join('')}</div>
        <div class="ca-controls">${action('ca-play',icon('speaker')+'Escuchar',primary)}${action('ca-slow','Más lento','btn ca-slow')}</div>
        <details class="ca-script"><summary>Ver transcripción</summary><p lang="en">${esc(card.en)}</p></details>
      </section>`:`<div class="ca-order"><span>Completa la frase</span><p lang="en">${esc(card.prompt)}</p><p lang="es">${esc(card.es)}</p></div>`;
      const options=choices.map((text,i)=>sound?
        action('ca-option'+i,`<b aria-hidden="true">${'ABC'[i]}</b><span lang="es">${esc(text)}</span>`,'ca-choice'):
        action('ca-option'+i,dockArt(i+1,text),'ca-door')).join('');
      render(`<b class="small">${esc(card.source)}</b>${panel}
        <h2 class="ca-prompt">${sound?'Escucha y elige el significado de la frase.':'Elige la puerta con la palabra o expresión que falta.'}</h2>
        <div class="${sound?'ca-options':'ca-yard'}">${options}</div>
        <div class="ca-response" role="status"></div>`,(id,b)=>{
        if(sound&&(id==='ca-play'||id==='ca-slow'))return speaker(card.en,id==='ca-slow',b);
        if(done){if(id==='ca-next')return turn();return}
        if(!id.startsWith('ca-option'))return;
        const i=Number(id.slice(9));
        if(wrong.has(i))return;
        stopVoice();
        const ok=choices[i]===card[key];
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
          ${ok?note:'<p>'+esc(tip)+'</p>'}
          ${ok?action('ca-next','Siguiente'+icon('arrow'),primary):''}</div>`;
        const target=ok?find('[data-cr="ca-next"]'):find('.ca-note');
        if(!ok)target.tabIndex=-1;
        target.focus({preventScroll:true});
        response.scrollIntoView({block:'nearest'});
      });
    }
    turn();
  }
  function dockArt(n,label){
    const color='#193549';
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
        <text x="75" y="32" font-size="17" fill="#fff">DOCK</text>
        <text x="75" y="100" font-size="40" fill="#16324a">${n}</text>
      </g>
      <path d="M69 165v-10h-8l14-11 14 11h-8v10z" fill="#fff8e5"/>
    </svg><span lang="en" style="display:block;padding:6px 3px 10px;color:white;overflow-wrap:anywhere"><span class="ca-sr">Door ${n}, </span>${esc(label)}</span>`;
  }
  function pairs(){
    const words=shuffle(bank).slice(0,total).map(x=>[x.term,x.gloss,x.en,x.source]);
    const spanish=shuffle(words),matched=new Set(),missed=new Set();
    if(spanish.every((w,i)=>w===words[i]))spanish.push(spanish.shift());
    // Both lists stay visible and keep their positions. The student may start on either side.
    let active=null;
    const context=([en,es,line,source])=>`<p>${esc(source)}</p><p><b lang="en">${esc(en)}</b> · ${esc(es)}</p><p lang="en">${esc(line)}</p>`;
    const tile=(side,n)=>action('ca-'+side+n,`<span><span lang="${side}">${esc(side==='en'?words[n][0]:spanish[n][1])}</span>${side==='en'?'<br><small>'+esc(words[n][3])+'</small>':''}</span>`,'ca-tile');
    const cards=words.map((_,i)=>tile('en',i)+tile('es',i)).join('');
    render(`<h2 class="ca-prompt">Toca una expresión y luego su traducción.</h2>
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
