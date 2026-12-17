(() => {
'use strict';
const places = [
  ['México', 'Tu país de origen', 'Where are you from?', '¿De dónde eres?', 'I am from Mexico.', 'Soy de México.', '“Are you from” pregunta por tu origen.'],
  ['Laredo', 'Tu última salida', 'Where are you coming from?', '¿De dónde vienes?', 'I am coming from Laredo.', 'Vengo de Laredo.', '“Coming from” señala de dónde saliste en este viaje.'],
  ['Dallas', 'Tu destino', 'Where are you going to?', '¿Hacia dónde vas?', 'I am going to Dallas.', 'Voy a Dallas.', '“Going to” señala hacia dónde te diriges.']
];
const drawing = `<svg class="nfr-chart" viewBox="0 0 520 370" aria-hidden="true">
<defs>
 <pattern id="nfr-grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 44V0H44" fill="none" stroke="#c2ad8f" opacity=".36"/></pattern>
 <g id="nfr-cactus" fill="none" stroke-linecap="round"><ellipse rx="14" ry="3" fill="#ac996c" opacity=".36"/><path d="M0 0V-30M0-11Q-10-11-10-16V-21M0-18Q9-18 9-23V-25" stroke="#568a72" stroke-width="5"/></g>
 <g id="nfr-mill" stroke="#648891" stroke-width="2"><path fill="#fffef0" d="M-3 0 0-51 3 0"/><path d="M0-51 16-72M0-51-26-54M0-51 9-27" stroke-width="4" stroke-linecap="round"/><circle cy="-51" r="4" fill="#f7c061"/></g>
 <g id="nfr-w"><circle r="6" fill="#102b41"/><circle r="2.8" fill="#dddacc"/></g>
 <path id="nfr-river" d="M-5 120C35 147 50 131 67 170S62 209 89 237 88 284 140 307 166 350 240 377"/>
 <path id="nfr-road" d="M158 269H199Q221 269 233 244L257 197Q267 177 287 177H324Q353 177 363 150L376 118Q386 94 413 94H449"/>
</defs>
<rect width="520" height="370" fill="#f8f0d9"/>
<path fill="#e8eac9" d="M-7 14q69-44 111 20t87 29Q236 53 269 1h262v180q-32-16-90 11t-125 14q-73-23-78 27t-97 46L9 253z"/>
<path fill="#d1e4c7" d="M285 0h235v60q-56 39-77 0T338 58Q270 98 232 59zm18 224q36 8 77-18t83 9Q401 210 349 287T285 370h-86z"/>
<path fill="#e5c8a0" d="M-5 120C35 147 50 131 67 170S62 209 89 237 88 284 140 307 166 350 240 377H-5Z"/>
<rect width="520" height="370" fill="url(#nfr-grid)"/>
<g fill="none" stroke="#fffdf1" stroke-width="5">
<path d="M-5 72 99 92Q130 97 133 139L156 269 331 322Q368 335 422 317L528 261M145-3 170 55Q184 79 208 91L332 177 495 375M-2 342 156 269 266 298 337 177 437 94 529 76M522 201 398 201 325 177 176 148 0 200"/>
<path d="M271-2 319 83Q331 96 347 96H520M315 376 359 240 520 215" stroke-width="3"/>
<use href="#nfr-river" stroke="#fbf6df" stroke-width="14"/><use href="#nfr-river" stroke="#74bfc6" stroke-width="8"/>
</g>
<g transform="translate(47 49)" fill="#113a48" text-anchor="middle">
<circle r="26" fill="#fffbec" stroke="#366065"/><path d="M0-17 11 16 0 9-11 16z"/><path d="M0-17V9L11 16z" fill="#e1a02d"/>
<text y="-30" font-weight="bold" font-size="14">N</text></g>
<g transform="translate(207 114)" fill="#647d6b">
<text text-anchor="middle" letter-spacing="6" font-size="19" font-weight="bold">TEXAS</text>
<path d="M-46-61q6-6 12 0 6-6 12 0M-25-76q5-4 10 0 5-4 10 0" fill="none" stroke="#799588" stroke-width="2"/></g>
<use href="#nfr-mill" transform="translate(127 139) scale(.97)"/>
<use href="#nfr-mill" transform="translate(96 135) scale(.63)"/>
<use href="#nfr-cactus" transform="translate(30 245) scale(1.2)"/>
<use href="#nfr-cactus" transform="translate(58 260) scale(.72)"/>
<use href="#nfr-cactus" transform="translate(260 330) scale(.9)"/>
<use href="#nfr-cactus" transform="translate(477 264)"/>
<use href="#nfr-cactus" transform="translate(506 273) scale(.63)"/>
<g transform="translate(425 83)">
<circle cx="24" cy="-36" r="34" fill="#faca65"/>
<path fill="#629a95" d="M-59 0v-23h14v-16h17v39h30v-48l9-8 10 8v48h23v-38h15v17h9V0Z"/>
<path fill="#224658" d="M-47 0v-22h22v22h4v-56l15-13v69h6v-34h14V0h6v-21h9v-19h17V0Z"/>
<path d="M-32 0v-41M-57 1H68" stroke="#244659" stroke-width="4"/><circle cx="-32" cy="-43" r="9" fill="#f8edcb" stroke="#244659" stroke-width="3"/>
<path d="M-16-46V-5M-11-50V-6M36-34V-5" stroke-dasharray="3 5" stroke="#ffd180" stroke-width="3"/></g>
<g transform="translate(103 252)">
<path d="M0 0v-20l23-9 22 9V0Z" fill="#cb7643"/><path d="M-3-20 23-31 48-20M-6 1H53" fill="none" stroke="#334f54" stroke-width="4"/>
<path d="M7-1v-15h13V-1m5 0v-15h13V-1" fill="#153948"/></g>
<g transform="translate(411 277)" fill="#f8f9ee" text-anchor="middle" font-weight="bold">
<path d="M-29-25Q-15-23 0-28Q14-23 29-25Q37 13 0 28Q-37 13-29-25" fill="#154464" stroke="#fff" stroke-width="4"/>
<path d="M-29-25Q-15-23 0-28Q14-23 29-25L30-12H-30Z" fill="#bb4638"/><text font-size="29" y="12">35</text></g>
<g fill="none" stroke-linecap="round">
<use href="#nfr-road" stroke="#fffdf5" stroke-width="22"/>
<use href="#nfr-road" stroke="#173e51" stroke-width="15"/>
<use href="#nfr-road" stroke="#fff5d8" stroke-width="2" stroke-dasharray="8 8"/>
<use href="#nfr-road" id="nfr-trail" stroke="#029b87" stroke-width="12"/>
</g>
<g stroke="#133a48" stroke-width="4" fill="#ffbd45"><circle cx="158" cy="269" r="10"/><circle cx="449" cy="94" r="10"/></g>
<g id="nfr-truck" transform="translate(158 269)">
<ellipse cy="4" rx="46" ry="5" fill="#0b2037" opacity=".24"/>
<g stroke="#123349" stroke-width="3" stroke-linejoin="round">
<rect x="-42" y="-34" width="55" height="26" rx="2" fill="#fff"/>
<path d="M-41-13H13M-39-6H39"/>
<path d="M16-7v-26h10l8 14 9 3v9Z" fill="#ffba34"/>
<path d="M22-28h6l5 9H22Z" fill="#8cd3dc"/>
</g><path d="M-24-17l6-13h5l-6 13zm8 0 6-13h5l-6 13z" fill="#008072"/>
<use href="#nfr-w" x="-32" y="-4"/><use href="#nfr-w" x="-20" y="-4"/><use href="#nfr-w" x="11" y="-4"/><use href="#nfr-w" x="32" y="-4"/>
</g></svg>`;
window.NFRuta = function mount(element, {onFinish,onExit}) {
  element.innerHTML=`<section class="nfr" lang="es">
    <div class="nfr-head"><button type="button" data-nfr="exit">← Volver</button><span>Grupo 4 · 3 dic 2026</span></div>
    <h1>En ruta con el oficial</h1>
    <p>Practica solo con el camión estacionado.</p>
    <div class="nfr-board"><div class="nfr-view">
      <div class="nfr-map">${drawing}<div class="nfr-marks"></div></div>
      <div class="nfr-key">${places.map(x=>`<div><small>${x[1]}</small><b>${x[0]}</b></div>`).join('')}</div>
      <div class="nfr-meter"></div>
    </div>
    <div class="nfr-talk"></div></div>
  </section>`;
  const box=element.querySelector('.nfr'), $=s=>box.querySelector(s), talk=$('.nfr-talk');
  const road=$('#nfr-road'), length=road.getTotalLength();
  let pos=0, animation, voice, step=0, correct=0, mastered=0, closed=false, answered=false;
  const queue=[1,0,2,3,5,4],id=()=>queue[step]%3, initial=()=>queue[step]<3;
  function drive(){
    cancelAnimationFrame(animation);
    const start=performance.now(), from=pos, to=length*mastered/6;
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function frame(now){
      const t=still?1:Math.min(1,Math.max(0,(now-start)/850));
      pos=from+(to-from)*t*t*(3-2*t);
      const p=road.getPointAtLength(pos);
      $('#nfr-truck').setAttribute('transform',`translate(${p.x} ${p.y})`);
      $('#nfr-trail').setAttribute('stroke-dasharray',`${pos} ${length+1}`);
      if(t<1 && box.isConnected)animation=requestAnimationFrame(frame);
    }
    frame(start);
    $('.nfr-meter').innerHTML=`<span>Tramos completados <b>${mastered} de 6</b></span><progress aria-label="Tramos completados" value="${mastered}" max="6"></progress>`;
  }
  const button=(cmd,label,cls='',more='')=>`<button type="button" class="nfr-${cls}" data-nfr="${cmd}" ${more}>${label}</button>`;
  const audio=(q,k)=>`<div class="nfr-voice">${[0,1].map(s=>button('listen',s?'Lento':'<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1v14l11-7z"/></svg> Escuchar','play',`data-line="${q}" data-slow="${s}" aria-label="${s?'Escuchar lento':'Escuchar'} · ${k}"`)).join('')}</div>`;
  const note='<p class="nfr-note" role="status"></p>';
  function stop(){
    if(voice){voice=null;window.speechSynthesis?.cancel()}
    $('.nfr-saying')?.classList.remove('nfr-saying');
  }
  function speak(b){
    const fallback=()=>{$('.nfr-note').textContent='Sin voz en inglés. Lee la frase en voz alta.'};
    try{
      const synth=window.speechSynthesis;
      const u=new SpeechSynthesisUtterance(b.dataset.line);
      const voices=synth.getVoices(),en=voices.filter(v=>/^en\b/i.test(v.lang));
      if(voices.length&&!en.length)return fallback();
      u.lang='en-US';u.rate=b.dataset.slow==='1' ? .64 : 1;
      if(en.length)u.voice=en.find(v=>v.lang==='en-US')||en[0];
      u.onerror=()=>{if(voice===u){stop();fallback()}};
      u.onend=()=>{if(voice===u){voice=null;b.classList.remove('nfr-saying')}};
      voice=u;b.classList.add('nfr-saying');$('.nfr-note').textContent='';
      synth.speak(u);
    }catch{stop();fallback()}
  }
  function labels(hit=-1){
    $('.nfr-marks').innerHTML=places.map(([name,role],i)=>!answered&&initial()
      ?button(i,name,'pin',`aria-label="${name} · ${role}"`)
      :`<span class="nfr-pin ${hit===i?'nfr-hit':''}">${name}</span>`).join('');
  }
  function focus(){
    const target=talk.querySelector('[tabindex]');
    target.focus({preventScroll:true});
    if(talk.getBoundingClientRect().top<0||talk.getBoundingClientRect().bottom>innerHeight)talk.scrollIntoView({block:'nearest'});
  }
  function ask(){
    answered=false;labels();
    const p=places[id()];
    talk.innerHTML=`<div class="nfr-kicker">${step<6?'Pregunta '+(step+1)+' de 6':'Repaso · '+(queue.length-step)+' por resolver'}</div>
      <h2 tabindex="-1" lang="en-US">${p[2]}</h2>
      ${audio(p[2],'pregunta')}${note}
      <p>${initial()?'Elige el lugar en el mapa o en la lista.':'Responde en voz alta y elige la frase.'}</p>
      ${(initial()?[0,1,2]:[[1,2,0],[1,0,2],[0,2,1]][id()]).map((v,i)=>button(v,`<i>${'ABC'[i]}</i><span>${places[v][initial()?0:4]}</span>`,'answer',initial()?'':'lang="en-US"')).join('')}`;
    if(step)focus();
  }
  function answer(v){
    if(answered)return;
    answered=true;
    const q=id(), p=places[q], ok=q===v;
    if(ok){mastered++;if(step<6)correct++;drive()}else queue.push(queue[step]);
    labels(q);
    talk.innerHTML=`<div class="nfr-kicker" tabindex="-1">${ok?'✓ Respuesta correcta':'Vuelve a intentarlo en el repaso'}</div>
      <h2 lang="en-US">${p[2]}</h2><p>${p[3]}</p>
      <div class="nfr-reply"><strong lang="en-US">${p[4]}</strong><p>${p[5]}</p>
      ${audio(p[4],'respuesta')}${note}</div>
      <p>${ok?'':places[v][0]+' es '+places[v][1].toLowerCase()+'. '}${p[6]}</p>
      ${button('next',step===queue.length-1?'Ver resultado →':step===5?'Repasar →':'Siguiente →','next')}`;
    focus();
  }
  function finish(){
    talk.innerHTML=`<div class="nfr-kicker">Ruta completada</div><h2 tabindex="-1">Llegaste a Dallas</h2><p>${correct} de 6 aciertos al primer intento. ${correct<6?'Corregiste los demás en el repaso.':''}</p>
    ${places.map(p=>button('listen',`<span lang="en-US">${p[2]}<br><b>${p[4]}</b></span> ▶`,'review',`data-line="${p[2]} ${p[4]}" aria-label="Escuchar diálogo · ${p[1]}"`)).join('')}${note}
    ${button('exit','Volver a la clase','next')}`;
    focus();onFinish({correct,total:6});
  }
  box.addEventListener('click',e=>{
    const b=e.target.closest('[data-nfr]');
    if(!b||closed)return;
    stop();
    const cmd=b.dataset.nfr;
    if(cmd==='exit'){closed=true;cancelAnimationFrame(animation);onExit()}
    else if(cmd==='listen')speak(b);
    else if(cmd==='next'&&answered&&step<queue.length)++step===queue.length?finish():ask();
    else if(!answered)answer(Number(cmd));
  });
  drive();ask();
};
})();
;
(async () => {
'use strict';
// Perfiles locales. La contraseña del grupo abre el catálogo y la personal abre el progreso.
const Vault = (() => {
  const rounds = 600000;
  const utf8 = s => new TextEncoder().encode(s);
  const random = n => globalThis.crypto.getRandomValues(new Uint8Array(n));
  const decode = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  function encode(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(binary);
  }
  function webCrypto() {
    const api = globalThis.crypto?.subtle;
    if (!api) throw new Error('Este navegador no permite el cifrado. Abre el archivo en un navegador actualizado o usa la página con HTTPS.');
    return api;
  }
  async function derive(pass, salt) {
    const api = webCrypto();
    try {
      const base = await api.importKey('raw', utf8(pass), 'PBKDF2', false, ['deriveKey']);
      return await api.deriveKey(
        { name: 'PBKDF2', salt, iterations: rounds, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']
      );
    } catch {
      throw new Error('No se pudo iniciar el cifrado en este navegador. Abre la página en Chrome, Safari o Firefox actualizado.');
    }
  }
  async function readPacket(key, packet, index) {
    const params = { name: 'AES-GCM', iv: decode(packet.iv) };
    if (index) params.additionalData = utf8(index);
    const bytes = await webCrypto().decrypt(params, key, decode(packet.data));
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  function read(index) {
    try { return globalThis.localStorage.getItem(index); }
    catch { throw new Error('Tu navegador bloqueó el almacenamiento local. Permítelo para usar tu perfil.'); }
  }
  function write(index, value) {
    try { globalThis.localStorage.setItem(index, value); }
    catch { throw new Error('No se guardó el avance. Revisa el espacio disponible y los permisos de almacenamiento del navegador.'); }
  }
  const conflict = () => new Error('El perfil cambió en otra pestaña. No se sobrescribió el avance. Cierra la otra pestaña y vuelve a entrar.');
  // La comparación y la escritura quedan juntas. Se coordinan entre pestañas con Web Locks cuando está disponible.
  async function commit(index, expected, next) {
    const apply = () => {
      if (read(index) !== expected) throw conflict();
      write(index, next);
    };
    let locks;
    try { locks = globalThis.navigator?.locks; } catch { /* Origen local sin Web Locks. */ }
    if (!locks?.request) return apply();
    let entered = false, pendingError;
    try {
      await locks.request(index, () => {
        entered = true;
        try { apply(); } catch (error) { pendingError = error; }
      });
    } catch (error) {
      if (entered) throw error;
      // Algunos navegadores permiten localStorage en archivos locales pero no Web Locks.
      apply();
    }
    if (pendingError) throw pendingError;
  }
  function profile(index, key, salt, previous, data) {
    let queue = Promise.resolve();
    const name = data.name;
    async function save(progress) {
      // Tomar la instantánea ahora evita mezclar clics rápidos mientras se cifra el avance anterior.
      let bytes;
      try { bytes = utf8(JSON.stringify({ ...progress, name })); }
      catch { throw new Error('No se pudo preparar el avance para guardarlo.'); }
      const task = queue.then(async () => {
        const iv = random(12);
        let encrypted;
        try {
          encrypted = await webCrypto().encrypt({ name: 'AES-GCM', iv, additionalData: utf8(index) }, key, bytes);
        } catch { throw new Error('No se pudo cifrar el avance. Mantén la página abierta y vuelve a intentarlo.'); }
        const next = JSON.stringify({ salt: encode(salt), iv: encode(iv), data: encode(new Uint8Array(encrypted)) });
        await commit(index, previous, next);
        previous = next;
      });
      queue = task.catch(() => {});
      return task;
    }
    return { data, save };
  }
  async function open(groupId, alias, pass, create, fresh) {
    const api = webCrypto();
    const name = String(alias ?? '').normalize('NFC').trim().replace(/ +/g, ' ');
    if (!/^[\p{L}\p{N} _-]{2,28}$/u.test(name)) {
      throw new Error('Usa de 2 a 28 caracteres en tu alias. Se admiten letras, números, espacios, guion y guion bajo.');
    }
    if (typeof pass !== 'string' || !pass.trim() || [...pass].length < 8 || [...pass].length > 128) {
      throw new Error('Tu contraseña personal debe tener de 8 a 128 caracteres.');
    }
    const identity = JSON.stringify([groupId, name.toLowerCase()]);
    let index;
    try { index = 'nf-v2:' + encode(new Uint8Array(await api.digest('SHA-256', utf8(identity)))); }
    catch { throw new Error('El navegador bloqueó el cifrado del perfil.'); }
    const previous = read(index);
    if (create) {
      if (previous !== null) throw new Error('Ya existe un perfil con ese alias en este grupo y navegador. Inicia sesión o elige otro alias.');
      const salt = random(24);
      const key = await derive(pass, salt);
      const account = profile(index, key, salt, null, { ...fresh, name });
      await account.save(account.data);
      return account;
    }
    if (previous === null) throw new Error('Este alias no tiene un perfil en este grupo y navegador. Comprueba tu alias o crea un perfil.');
    let packet, salt;
    try {
      packet = JSON.parse(previous);
      salt = decode(packet.salt);
      if (salt.length !== 24) throw new Error();
    } catch { throw new Error('Los datos de este perfil están incompletos. Se conservaron sin cambios.'); }
    const key = await derive(pass, salt);
    let data;
    try { data = await readPacket(key, packet, index); }
    catch { throw new Error('No se pudo abrir el perfil. Revisa tu contraseña personal.'); }
    return profile(index, key, salt, previous, data);
  }
  return { open };
})();

// Capa independiente del HTML que Muse exporta. Si el formato cambia,
// conservamos la página original. El acceso compartido sigue siendo local.
if (new URLSearchParams(location.search).get('clasico')==='1') return;
const css=document.getElementById('nf-style');
if(!css || !window.HTMLDialogElement?.prototype.showModal || !window.crypto?.subtle ||
   !Array.isArray(window.GRUPOS)|| !window.LIBROS||!window.EXAMENES) return;
if(!css.sheet){
  await new Promise(resolve=>{
    css.addEventListener('load',resolve,{once:true});
    css.addEventListener('error',resolve,{once:true});
    setTimeout(resolve,3600);
  });
}
try{ if(!css.sheet?.cssRules?.length)return }catch{return}
if(window.activo>=0||document.querySelector('#acceso-clave')?.value)return;
const groups=window.GRUPOS;
const getId=u=>String(u).match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)(?:[/?#]|$)/)?.[1];
const photo=Array.from(document.querySelectorAll('style')).map(x=>x.textContent.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/)?.[0]).find(Boolean);
const wa=String(window.cablearExamen).match(/https:\/\/wa\.me\/(\d{10,15})\?text=/)?.[1];
const lessons=g=>[...g.grabaciones,...(g.grabacionesGrupo1||[])];
const validRow=q=>Array.isArray(q)&&q.length===5&&q.every(o=>typeof o==='string'&&o.trim())&&new Set(q.slice(1).map(o=>o.trim())).size===4;
if(!photo||!wa||!groups.length||!groups.every(g=>g.id && g.clave && Array.isArray(g.grabaciones) &&
 lessons(g).length && lessons(g).every(r=>r.f&&r.t&&getId(r.u)&&r.n&&(!r.partes||r.partes.every(p=>getId(p.u)))&&
 (!window.LIBROS[getId(r.u)]||/^[\w-]+$/.test(window.LIBROS[getId(r.u)])))))return;
const hashData=async x=>btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(x))))));
const guide29={
  "title": "¿Cuánto o cuántos? · How much or how many?",
  "sections": [
    {
      "title": "¿Cuánta arena? ¿Cuánto arroz?",
      "text": "Usa «how much» para preguntar por una cantidad en general. Con la arena y el arroz, te interesa la cantidad total sin contar cada grano.",
      "page": 4,
      "examples": [
        {
          "en": "How much sand?",
          "es": "¿Cuánta arena?"
        },
        {
          "en": "How much rice?",
          "es": "¿Cuánto arroz?"
        },
        {
          "en": "How much time?",
          "es": "¿Cuánto tiempo?"
        },
        {
          "en": "How much paper is on this load?",
          "es": "¿Cuánto papel va en esta carga?"
        }
      ],
      "exercise": "Pregunta en inglés por la cantidad de arena, arroz y tiempo. Explica qué podrías contar en cada caso."
    },
    {
      "title": "Agua o botellas de agua",
      "text": "Con «water» preguntas por la cantidad de agua. Con «bottles of water» cuentas las botellas una por una. Para contar esas unidades en plural, usa «how many».",
      "page": 5,
      "examples": [
        {
          "en": "How much water?",
          "es": "¿Cuánta agua?"
        },
        {
          "en": "How many bottles of water?",
          "es": "¿Cuántas botellas de agua?"
        }
      ],
      "exercise": "Explica por qué la pregunta cambia de «how much» a «how many» al hablar de botellas de agua."
    },
    {
      "title": "En la casa de cambio",
      "text": "Si aún no sabes qué moneda van a cambiar, pregunta por «money». En cuanto sepas que son dólares o pesos, ya puedes contar esas unidades.",
      "page": 5,
      "examples": [
        {
          "en": "How much money?",
          "es": "¿Cuánto dinero?"
        },
        {
          "en": "How many dollars?",
          "es": "¿Cuántos dólares?"
        },
        {
          "en": "How many pesos?",
          "es": "¿Cuántos pesos?"
        },
        {
          "en": "How many bills?",
          "es": "¿Cuántos billetes?"
        }
      ],
      "exercise": "Pregunta en voz alta cuántos pesos y cuántos dólares usando «how many»."
    },
    {
      "title": "El oficial pregunta por tus horas de manejo",
      "text": "Las horas se cuentan, por eso la pregunta empieza con «how many hours». «Have» va antes del sujeto «you» y funciona como auxiliar. «Have you been driving» significa «has estado manejando».",
      "page": 6,
      "examples": [
        {
          "en": "How many hours have you been driving today?",
          "es": "¿Cuántas horas has estado manejando hoy?"
        }
      ],
      "exercise": "Traduce la pregunta del oficial. Señala el sujeto y explica la función de «have» y el uso de «how many»."
    },
    {
      "title": "¿Qué harías si no encontraras la bodega?",
      "text": "El oficial plantea una situación hipotética. Si te pregunta «What would you do?», responde con «I would» y el verbo. «I would call» expresa lo que harías en ese caso.",
      "page": 2,
      "examples": [
        {
          "en": "What would you do if you could not find the correct warehouse to deliver your load?",
          "es": "¿Qué harías si no pudieras encontrar la bodega correcta para entregar tu carga?"
        },
        {
          "en": "I would call my dispatcher.",
          "es": "Yo llamaría a mi despachador."
        }
      ],
      "exercise": "Responde la pregunta de la bodega con «would» y «call». Explica por qué aquí no basta decir «I call»."
    }
  ],
  "feedbackByHash": {
    "hbg8jsmmqFTN8wbkiqgR6TOmu00NEkkGsPrWWnQqTJQ=": "Como verbo principal, «do» significa «hacer». · Guía, pág. 1",
    "53XNzCy/dfrguuuCvi9V9MLmL1a7T9NednUxYm4Ani0=": "En preguntas y negaciones, «do» ayuda al verbo principal y no se traduce por separado. · Guía, pág. 1",
    "5AlLwVHROggXcv/wpzkOmUevOw7u2SHoK2TTN3YupeY=": "«Can» significa «poder» y en esta clase expresa capacidad. · Guía, pág. 1",
    "m23/1/oMiuzAvWmeYpTuVi4LyQ5vz4RvFbh2pSeaqYg=": "Como verbo principal, «have» significa «tener». · Guía, pág. 1",
    "j4o2KUxhAQWlfCcoH4Yqa8tk7waKndgUecmu/FUt0Bw=": "«Could» significa «podría» y «should» significa «debería». · Guía, pág. 1",
    "+yMQLg7dX0ZRKkMPTzUKLIrgYvmU41b/b6tIAXeUAic=": "«Would» le da al verbo sentido condicional. «I would work» significa «yo trabajaría». · Guía, pág. 1",
    "IxPSEY1+Nj6iiAq0Fs0o9YSf8hbWpHC3TE64iafdAXA=": "En esta práctica, «may» sirve para pedir permiso y «must» expresa obligación. · Guía, pág. 1",
    "l5ltFvyxOexXs4Otp1cATianX0Hgh8S05MxQTDvCb8w=": "«I do not drive» niega la acción de manejar. Con «can» hablarías de capacidad. · Guía, pág. 2",
    "V9TTK1rIIsR1yZPsPgndltq2MZlcK8otQpqBdP8N/ds=": "«Not» niega «could». «Could not» y «couldn’t» significan «no podría». · Guía, pág. 2",
    "cy7ZnoU4flHuCHSDyOOkC6og3fo9FsqaCUaN1qyUw30=": "El oficial plantea qué harías si no encontraras la bodega correcta para entregar tu carga. · Guía, pág. 2",
    "2b2CF2vCT6+CrCOKumWf8FmtH9injVda8fJv9yM/HPg=": "«I would call my dispatcher» explica lo que harías en esa situación hipotética. · Guía, pág. 2",
    "/TLedigs/nkCwBY3hgJ19tmUEQbuO32mK8FEDtMvL8A=": "«I call» está en presente. La pregunta pide «llamaría», que se expresa con «I would call». · Guía, pág. 2",
    "Y6rgwdBtGHBkqODQ1wBRW/pPjCgFNyIzZ9wBpLT2ct4=": "«Which» significa «cuál» cuando debes escoger entre opciones. · Guía, pág. 3",
    "+wQVsyJI0sR1gIu7yX93t+gnmCFuy86BArpJn2kvSM0=": "Fíjate en la función de la expresión completa. Por ejemplo, «how much» significa «cuánto». · Guía, pág. 3",
    "3MZcWwjodGP1dOutEq+xuV16vjc+4D8wxBWPGFC5aCQ=": "Con «how much sand?» preguntas por la cantidad de arena sin contar cada grano. · Guía, pág. 4",
    "i5w+FCIMKiVAnB2gLAta3FvuMvuRXdngzFgFoR2lcZs=": "«Rice» se toma como una cantidad general de arroz, por eso se usa «how much». · Guía, pág. 4",
    "7TNm0RO5v/kxdcO7IwvXYB9iHxJINrjCs9cWCSdy6mY=": "«Money» se refiere al dinero en general. Para saber cuánto hay, usa «how much». · Guía, pág. 4",
    "Azsmw91mCKN6kLzG3EVzaVtSUtmvqBCJg/AqYz0ir0M=": "En «how many dollars?» ya conoces la unidad que vas a contar, el dólar. · Guía, pág. 5",
    "hCmRv7dY77xXqpDwZGxmLTe0ivnoqRd6xlXSGdFFzOM=": "«Time» y «water» llevan «how much». «Minutes» y «bottles» son unidades que se cuentan con «how many». · Guía, págs. 4 y 5",
    "ogCa82LFDIDjRF6bStjlg7chiCRp+XK20w4eFa/22X0=": "«Have» es el auxiliar que precede al sujeto «you». «Hours» lleva «how many» porque las horas se cuentan. · Guía, pág. 6"
  }
};
const revisions={
  "M1RB9RtFQjZM0vRfosN19oaR+N2OmfxrXNYNZwZElRc=": {
    "hold": true
  },
  "oTKwUmdBYR2kBQKow5ux2bHJYJMnlcwUcHVK/PgvaRY=": {
    "question": "En «What does this sign mean?», ¿qué función cumple «mean»?"
  },
  "TZ6c0rP3fp5Z0otYNpiLqjcxHR+Cx+Nvi2JAfCOoY2Y=": {
    "answer": 3
  },
  "zQTeumfp/AqiP6DVKVVuJRXZaLwDnQrgsgksR+6lGow=": {
    "answer": 2
  },
  "dTciK8IaHJD70MQ8TQxPj5y43E7xMQmwJ3UF0UXmOTY=": {
    "answer": 2
  },
  "VABQYXfufykzf6TF0Vjjcq+x09WnLDRPRtx3qgeeTzM=": {
    "hold": true
  },
  "ugdQQvQOiVQILXsktsW+CjBaA1V730BTCZsUp24c9bo=": {
    "hold": true
  },
  "36QkRJdSuREVuiqEhqvhpKpIVIg6QuOdKbyeiA0M67U=": {
    "hold": true
  },
  "BAoQU3EZ0LIaxt3r188GfzmFBhTeObREYBpKOdBcEb8=": {
    "question": "¿Cuál opción describe las figuras de ambos señalamientos, el de cruce de peatones y el de zona escolar?"
  },
  "uIv3agxfFSPwH886bJglAspW4G9ZZHiYhALK+tLNIk0=": {
    "answer": 2
  },
  "1LdVR9zfzaqCh98uWWwQ+ZMEBdla99eP5tBg4gqgbLA=": {
    "answer": 2
  },
  "8vKeiBEGaRBm5nuAdOrKh4ZrKwVxRaxknIX/tlXusNc=": {
    "answer": 2
  },
  "V/FbzWeDlbtLDYWI0fQhUTuUNCgAZQ8x7lk7tJ0xtsM=": {
    "answer": 2
  },
  "Kf6H7hKuIPHtURxaZKq37Cns6CqPth3g20UCg6HifFU=": {
    "answer": 2
  },
  "weLE+Mrk7FUo84fQAzPCuE5nqeT7i+d6siQV1CmCXDo=": {
    "hold": true
  },
  "NbEzIeehhibPP8BhQH+F8vfDxX23GpewqHJ9t099yI0=": {
    "hold": true
  },
  "r2oL0aB0g++d0kpF8bWf7MzhXCeYjZCA6Af7kicrWGc=": {
    "hold": true
  },
  "SDtk0MoiHiFWFA7sDO/g4LULlu7UMe7yzxT91BRKoU0=": {
    "hold": true
  },
  "a7Xx6aYNowP4jS2gQBPMDLKIPHU2OFE4wTai93WJ+0o=": {
    "question": "Un oficial pregunta «How heavy is your load?». Elige la respuesta que indica el peso de la carga."
  },
  "hGmw3ePOREH+iLl6PyxZtOZAbXxokfOxhljzsi9fFgQ=": {
    "hold": true
  },
  "Hxn3MIUn/qxo1QsJcSbSMnaxJdFIx50u00P1sjUED7c=": {
    "question": "En «I went», «you went» y «we went», ¿qué pasa con el verbo en pasado simple?"
  },
  "RV93BHMkIMNdwGg+jYVCChfoL1f/MnPxBMZ6DHtdKLQ=": {
    "question": "¿Cuál oración es correcta para decir que sí manejaste durante cinco horas usando «did»?"
  },
  "Skv1lk/xP3gbXUgz+7bwq/uPAnCy6vQhwZ6gzDOO0w8=": {
    "hold": true
  },
  "pMeGcFG1H2OvCaizUtUcQKbDubntbrG+ymk9P0L6BDM=": {
    "question": "Completa en pasado la pregunta del oficial. «___ you able to do your pre-trip?»"
  },
  "4dH2uiYJyk6xH4GVuzxvKcdkRF8RC+7+82+geLNTCpA=": {
    "question": "Completa en pasado la respuesta. «Yes, I ___ able to call the warehouse.»"
  },
  "i7Mt+y5xhkLIXCl9wIX0vhkSfwP0TP190GX8JUNnkps=": {
    "question": "¿Cuál oración expresa correctamente que ayer tuviste que manejar a Michigan?"
  },
  "k+aGCuOej+ZLbqUVmqNUxXoR96mTYV1lssH5vADg0ew=": {
    "question": "En «Did you have an accident recently?», ¿qué significa «recently»?"
  },
  "GSt4cYU5aYJAxTgEN2i3yvxnBQP3vO4LlsVsjAzwttk=": {
    "hold": true
  },
  "br5J/eadMjPiwxbtVwz/r45P9jyXQWFbNnJpfl9/nBk=": {
    "question": "En un restaurante, ¿cómo pides una hamburguesa con la forma amable que se practicó en lugar de «can»?"
  },
  "NA75rDNd1LHhGoriPC37Cz5x6Pmux+UUX2EOKdDXddM=": {
    "hold": true
  },
  "BxpP7n2NNkDwnNEwHUzrrOo3mUgFrojXtFAHFfpgeMA=": {
    "question": "En «What would you do if you can't find the address for your delivery?», ¿qué significa «if»?"
  },
  "3KdqQGJCWtqVzAUbnyzYBRVR9UwqoY0t85ghHnL0J1o=": {
    "question": "Un oficial pregunta «What would you do if you can't find the address for your delivery?». Responde con «would» que llamarías a tu despachador para que te ayude."
  },
  "hG4JUOGU+9iZ/zXWC7UfXbac9SfdaPrFtHl2i9VtoeQ=": {
    "hold": true
  },
  "s6oAJiqYlclhkJa7K94KWWdmNRZtCWcl3ZXnw90NJys=": {
    "question": "¿Cómo niegas «I could eat» para decir «Yo no podría comer»?"
  },
  "2b2CF2vCT6+CrCOKumWf8FmtH9injVda8fJv9yM/HPg=": {
    "question": "Un oficial pregunta «What would you do if you could not find the correct warehouse to deliver your load?». ¿Qué respuesta mantiene la situación hipotética?"
  },
  "/TLedigs/nkCwBY3hgJ19tmUEQbuO32mK8FEDtMvL8A=": {
    "question": "Un oficial pregunta «What would you do if you could not find the correct warehouse to deliver your load?». ¿Por qué «I call my dispatcher» no expresa la hipótesis planteada?"
  },
  "HM+9/jmaswJiQcQqn4/CJsuasxL7zyd7pG4tD6Yizng=": {
    "hold": true
  },
  "+QDEBQ3QobHvk/t+PX1bj3fCU+0oBSxVhEVVct0LtNc=": {
    "hold": true
  },
  "Z5pxZZzZZ1CLqrUwez8ujyOtGE8J40hi3bAa6L0dNJU=": {
    "hold": true
  },
  "+Q39FEHBm40NbQQkQ/m8sY9PUU3WZeiQhEIvwXHWJvc=": {
    "hold": true
  },
  "58mm5EzrHilA+U8ERYsjaE6B5pz80yFd8pg6GE6qIRg=": {
    "answer": 2
  },
  "h77zFhpCbtdB06AGzrX8AeBjsqQfArgIgxam8P+inms=": {
    "answer": 4
  },
  "k7E5CmgOhB+qS6wPDHwZ+rgYvMhBY9EiPK49vQEDMrc=": {
    "answer": 2,
    "question": "En «Have you had an accident while on the job?», ¿qué significa «while»?"
  },
  "Z6XY0XJz1vEGfEvLD+jkFTz+BxxBSLRVwEyZmqXsY5E=": {
    "answer": 2
  },
  "KxLSndaUKHEc4Hpx/AdPRbclY29ppHBFJbLSEq6iI/Q=": {
    "answer": 3
  },
  "nmn9cZBR/TxOQWdgbdo/syMJRjyiaab4kp318XhJJq8=": {
    "answer": 2
  },
  "WR4Gd7DHUgGceSQ4W6h2GdlyFa11d9lki26ZqxE3IV8=": {
    "answer": 2
  },
  "ZrkbyfdgoObXbL2VA5zI1syR6sZdI9jxA9QmwR2R6I4=": {
    "answer": 2
  },
  "DmybzlFKP20pp7TT4PxLdUfk0IywS2TkIAnS1KxXQNw=": {
    "answer": 2
  },
  "YhVxPV8q/l2DBuTOqgnye4LxAGsKdpT8W6LgpT3CSac=": {
    "answer": 2
  },
  "sqn4DhPoxnRHAe3H0y+tinJrL34CObB8b7VyYGBDNcM=": {
    "answer": 2
  },
  "3kyw9h2l141qeSpgppFEwIAp4gwghiofN0bPeZzb+UU=": {
    "question": "¿Cómo dices «Me gusta salir con mi familia» con la forma «-ing»?"
  },
  "Gcqh4TwSm+3DJthlg4CRHUfkcK1eXeYa9QnxOcUztUQ=": {
    "question": "¿Cómo se dice «cristianismo» en inglés?"
  },
  "V/PzQQXGbUhp0RNrupSZVvFiR+AgO0WY7LV1JYrpS80=": {
    "answer": 2
  }
};
async function catalog(g){
  const sessions=await Promise.all(lessons(g).map(async r=>{
    const id=getId(r.u),book=window.LIBROS[id]||null;
    const parts=(r.partes||[{u:r.u,etiqueta:'Clase completa'}]).map(p=>({id:getId(p.u),name:p.etiqueta}));
    const bank=window.EXAMENES[id]||[];
    const guide=g.id==='g4'&&r.f.startsWith('11 dic 2026')&&r.t.includes('How Much')?guide29:null;
    const quiz=(await Promise.all(bank.filter(validRow).map(async row=>{
      const fp=await hashData(row),edit=revisions[fp];
      if(edit?.hold)return null;
      return {q:edit?.question||row[0],opts:row.slice(1),key:(edit?.answer||1)-1,
        note:guide?.feedbackByHash[fp]||''};
    }))).filter(Boolean);
    return {id,n:r.n,t:r.t,f:r.f,legacy:!!g.grabacionesGrupo1?.includes(r),parts,book,quiz,
      edition:await hashData(quiz),guide,route:g.id==='g4'&&r.f.startsWith('3 dic 2026')&&r.t.includes('WH Questions')};
  }));
  return {id:g.id,nombre:g.nombre,nivel:g.nivel,wa,sessions};
}
const mount=document.createElement('div');
mount.innerHTML='<div id="root"></div><dialog id="modal" aria-labelledby="modalTitle"></dialog><div id="feedback" role="status" aria-live="polite"></div>';
const newRoot=mount.firstElementChild, newModal=newRoot.nextElementSibling;

const paths={
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 cap:'m2 8 10-5 10 5-10 5z M6 10v6q6 5 12 0v-6 M22 8v7',
 exam:'M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 14l3 3 5-6',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 7 0 0 1 16 0',
 play:'M6 4v16l13-8z',arrow:'M4 12h16m-7-7 7 7-7 7',next:'m9 5 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 exit:'M10 3H4v18h6 M9 12h12m-5-5 5 5-5 5',
 pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 eye:'M2 12Q12-4 22 12 12 28 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 hide:'M3 3l18 18M10 5Q17 4 22 12l-3 4M6 7l-4 5q5 9 14 6',
 lock:'M6 10h12q2 0 2 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 2-2M7 10V7a5 5 0 0 1 10 0v3M12 14v3',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
 mark:'M6 3h12v18l-6-4-6 4z',check:'M4 13l5 5L20 6',x:'M6 6l12 12M6 18 18 6',
 open:'M12 5H4v15h15v-8 M14 3h7v7M21 3 10 14',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 copy:'M9 9h12v12H9zM15 6V3H3v12h3',
 speaker:'M4 9v6h4l5 4V5L8 9H4 M16 8q4 4 0 8M19 5q6 7 0 14',
 video:'M3 5h13v14H3zM16 10l6-4v12l-6-4',
 msg:'M20 15a9 9 0 1 0-16 1L3 21l5-1a9 9 0 0 0 12-5M8 12h8',
 list:'M3 6h1m4 0h13M3 12h1m4 0h13M3 18h1m4 0h13'
};
const icon=(name,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const logo='<span class="brand"><span>North<b>Front</b></span></span>';
const $=s=>document.querySelector(s),root=newRoot,modal=newModal;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=x=>String(x).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const btn=(act,label,cls='btn outline',value='',extra='')=>`<button type="button" data-act="${act}" data-value="${esc(value)}" class="${cls}" ${extra}>${label}</button>`;
const external=(href,label,cls='outline')=>`<a class="btn ${cls}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const drive=(id,mode='view')=>`https://drive.google.com/file/d/${id}/${mode}`;
const pct=(a,b)=>Math.round(a*100/b);
const progress=(a,b)=>`<div class="meter" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="${b}" aria-valuenow="${a}"><div style="width:${pct(a,b)}%"></div></div>`;
const blank=()=>({name:'',stars:[],done:[],recent:'',notes:{},positions:{},results:{},drafts:{}});
let group=null,profile=null,state=blank(),current=null,view='lessons',tab='video',onlyStars=false,query='',lesson=0,run=null,summary=null,toastTimer,scrollList=0,epoch=0,saveError='';
function toast(msg){
  clearTimeout(toastTimer);$('#feedback').textContent=msg;
  toastTimer=setTimeout(()=>{$('#feedback').textContent=''},4200);
}
let pending=0;
function syncStatus(){
  const note=$('#saveError');
  if(note){note.hidden=!saveError;note.innerHTML=saveError?esc(saveError)+' '+btn('saveAgain','Reintentar guardado','textbtn'):''}
  const stamp=$('#savedStatus');
  if(stamp)stamp.textContent=!profile?'':saveError?'Hay cambios pendientes de guardar.':pending?'Guardando…':'Guardado en este navegador.';
}
function record(){
  if(!profile)return;
  const owner=profile;
  pending++;syncStatus();
  return profile.save(state).then(()=>{
    if(owner===profile)saveError='';
    return true;
  }).catch(e=>{
    if(owner!==profile)return false;
    saveError=e.message;toast(e.message);return false;
  }).finally(()=>{pending=Math.max(0,pending-1);syncStatus()});
}
function stopVoice(){window.speechSynthesis?.cancel()}
function setPage(html,focus=true){
  releaseMedia();releaseMedia=()=>{};
  stopVoice();root.innerHTML=html;syncStatus();
  if(focus){const main=$('main');main?.focus({preventScroll:true});window.scrollTo(0,0)}
}
function modalBox(title,content){
  modal.innerHTML=`<div class="dialoghead"><h2 id="modalTitle">${esc(title)}</h2>${btn('close',icon('x'),'circle','','aria-label="Cerrar ventana"')}</div>${content}`;
  if(!modal.open)modal.showModal();
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()});
function login(){
  liveLab=null;epoch++;group=profile=current=run=summary=null;state=blank();query=saveError='';view='lessons';onlyStars=false;
  modal.close();$('#feedback').textContent='';
  setPage(`<main tabindex="-1" class="entry"><section class="cover" aria-label="NorthFront">
   <div class="mast">${logo}<small>Inglés para<br>operadores B1</small></div>
   <div><p class="slogan">Su trabajo cruza la frontera.<br><span class="gold">Su inglés también puede.</span></p><p class="location">${icon('pin','small')} Nuevo Laredo, Tamaulipas</p></div>
  </section><section class="gate"><div class="gateBox">
   <div class="eyebrow">Área del alumno</div>
   <h1>Entra a tu grupo</h1>
   <p class="muted">Repasa tus clases, practica inglés en la cabina de voz y prepara tu próximo examen.</p>
   <form id="access"><label for="groupKey">Contraseña del grupo</label>
   <div class="pass"><input type="password" id="groupKey" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="Escribe tu contraseña" maxlength="150">
   </div><label class="reveal" for="showPassword"><input type="checkbox" id="showPassword">Mostrar contraseña</label>
   <div class="error" role="alert"></div><button class="btn primary full" type="submit">Entrar al aula ${icon('arrow')}</button></form>
   <div class="gateFoot">${icon('lock','small')}Si olvidaste tu contraseña, pídesela al profesor.</div>
  <a href="?clasico=1" class="classic">Abrir vista clásica</a></div></section></main>`);
}
function shell(inner){
  const label=state.name||'Mi perfil';
  return `<header class="top"><div class="wrap bar">
    ${btn('home',logo,'','','aria-label="NorthFront, inicio del grupo"')}
    <div class="label grow">${esc(group.nombre)} · ${esc(group.nivel)}</div>
    <div class="end">${btn('profile',`<span class="avatar">${state.name?esc(state.name.slice(0,1)):icon('user')}</span><span>${esc(label)}</span>`,'user')}
    ${btn('exit',icon('exit'),'circle','','title="Salir del grupo" aria-label="Salir del grupo"')}</div>
  </div></header>
  <main class="wrap main" tabindex="-1"><div id="saveError" class="notice" role="alert" ${saveError?'':'hidden'}>${esc(saveError)}</div>${inner}</main>
  <footer class="wrap footer"><span>Su trabajo cruza la frontera. Su inglés también puede.</span>${btn('exit',icon('exit','small')+'Cambiar de grupo','textbtn')}</footer>`;
}
function enter(g){
  group=g;view='lessons';state=blank();query='';onlyStars=false;scrollList=0;
  home();
}
function split(s){const [en,...es]=s.t.split(/ (?:\/|—) /);return [en,es.join(' · ')]}
function date(s){return s.f.split(' · ').filter(x=>!/\b[a-z]{3}-[a-z]{4}-[a-z]{3}\b/.test(x)).join(' · ')}
function tags(s){
  return `<span class="tagline">${(s.book||s.guide?'<span class="tag warm">'+icon('book')+(s.guide?'Guía':'Libro')+'</span>':'')+(s.quiz.length?'<span class="tag">'+icon('exam')+'Examen</span>':'')+(state.done.includes(s.id)?'<span class="tag ok">'+icon('check')+'Estudiada</span>':'')}</span>`;
}
function mark(s){
  const on=state.stars.includes(s.id);
  return btn('star',icon('mark'),'circle bookmark'+(on?' saved':''),s.n,`aria-pressed="${on}" aria-label="${on?'Quitar de guardadas':'Guardar'} sesión ${s.n}"`);
}
const matches=(s,q)=>{
  if(!q)return true;
  const n=q.match(/^(?:sesion\s*|#\s*)?(\d+)$/);
  if(n)return s.n===Number(n[1]);
  return norm([s.t,date(s),'sesión '+s.n,s.legacy?'grupo 1':'',state.notes?.[s.id]||''].join(' ')).includes(q);
};
// Práctica oral independiente de la calificación. Cada ejercicio se asocia
// a una sesión por tema y número. Las correcciones se repiten al final.
const missions={
 g2:[43,'DOT Questions','En la inspección',[
 ['What is your nationality?','Responde que eres de nacionalidad mexicana.','My nationality|is|Mexican.','am','El sujeto es «my nationality». Una sola nacionalidad se acompaña con «is».'],
 ['Are you driving right now?','Estás estacionado. Di que ahora no estás manejando.','No,|I am not|driving|right now.','I do not','La pregunta empieza con «are». Al responder con «I», usa «am» y conserva «driving».'],
 ['Do you need glasses?','Para este ejemplo, no necesitas lentes.','No,|I don’t|need|glasses.','I am not','«Do» es el auxiliar de la pregunta. En negativo se convierte en «don’t».'],
 ['How many driving hours do you have left?','Te quedan cuatro horas de manejo.','I have|four|hours|left.','ago.','Aquí «left» indica lo que te queda. «Ago» indica hace cuánto ocurrió algo.']
 ]],
 g3:[68,'Measures','En la báscula',[
 ['How heavy is your load?','Carga del ejemplo · 78,000 libras.','The weight|of the load|is|78,000 pounds.','are','«Of» conecta el peso con la carga. El sujeto es el peso, en singular. Por eso usas «is».'],
 ['How long is your trailer?','La caja mide 53 pies de largo.','My trailer|is|53 feet|long.','has','Empieza con el sujeto. En las medidas usas «is». Cierra con la dimensión, «long».'],
 ['How many hours have you been driving today?','Has estado manejando por cuatro horas.','I have|been driving|for|four hours.','since','«Have been driving» expresa que has estado manejando. «For» introduce la duración.']
 ]],
 g4:[29,'How Much','Cantidad o unidades',[
 ['Water','Pregunta cuánta agua.','How|much|water?','many','«Water» es el líquido. Aún no estás contando envases.'],
 ['Bottles of water','Ahora pregunta cuántas botellas de agua.','How|many|bottles|of water?','much','Cuentas botellas. Por eso cambias «much» por «many».'],
 ['Time','Pregunta cuánto tiempo.','How|much|time?','many','Estás preguntando por el tiempo en general.'],
 ['Minutes','Pregunta cuántos minutos.','How|many|minutes?','much','En esta pregunta ya cuentas unidades. Cada minuto es una unidad.']
 ]],
 av:[44,'Healthcare','On the road · Health',[
 ['What do you say when someone sneezes?','Give the customary two-word response.','Bless|you!','your!','Use the object pronoun “you”. “Your” would need a noun after it.'],
 ['What is the plural of tooth?','Answer with a full sentence.','The plural|of tooth|is|teeth.','tooths.','This plural changes the vowel instead of adding an ending.'],
 ['What do you call the part of your arm between your elbow and your hand?','Use the specific name for that part of the arm.','It|is called|the forearm.','the forehead.','Forearm is a single word. The forehead is part of your face.'],
 ['Do you have medical insurance?','In this role-play, you do. Answer in a full sentence.','Yes,|I have|medical insurance.','I am','“Do you have” asks about possession. Use “I have” in the affirmative.']
 ]],
 individual:[9,'Since','Carga y experiencia',[
 ['How heavy is your load?','En el ejemplo, el peso es de 15 toneladas.','The weight|of the load|is|15 tons.','are','El verbo concuerda con «the weight», el peso, en singular.'],
 ['How long have you been a driver?','Has sido operador por cuatro años.','I have been|a driver|for|four years.','since','«For» introduce la duración. «Since» necesita el punto en el que comenzaste.'],
 ['When did you get married?','Usa el ejemplo de la clase. Fue hace 15 años.','I|got married|15 years|ago.','since.','Es un evento pasado. «Ago» va después del periodo de tiempo.']
 ]]
};
const newG4=[30,'Modals','Negativos en la bodega',[
 ['The seal','Di que no tienes el sello.','I|don’t|have|the seal.','am not','Sujeto + auxiliar + not + verbo + contexto. «Do» y «not» se unen en «don’t». «Have» es el verbo.'],
 ['Sleep','Di que no duermes ocho horas.','I|don’t|sleep|eight hours.','cannot','«I don’t sleep» es «yo no duermo». Con «cannot», dirías «yo no puedo».'],
 ['Trailers','Di que las cajas no deberían quedarse en esta área.','Trailers|shouldn’t|stay|in this area.','couldn’t','«Should» da la idea de «debería». Con «not» pasa a «shouldn’t». Después va el verbo «stay».'],
 ['Permission','Di que no tienes permiso para salir del área.','I|may not|leave|the area.','would not','En esta situación «may not» niega el permiso. «Would not» expresaría «no saldría».']
]];
const training=(specific=null)=>{if(group.id==='g4'&&specific!==29&&group.sessions.some(s=>s.n===30&&s.t.includes('Modals')))return newG4;
 const m=missions[group.id]||(group.nivel==='Sesiones individuales'?missions.individual:null);return m&&group.sessions.some(s=>s.n===m[0]&&s.t.includes(m[1]))?m:null};
const roadBadge=`<svg viewBox="0 0 84 62" aria-hidden="true"><path d="M0 46 20 27l9 6L46 9l38 39" fill="#6eb1a0"/><path d="m12 30 11-10 8 6 7-7 20 19" fill="#c0dcaa"/><path d="M0 36q40-9 84 0v26H0" fill="#aed2aa"/><path d="M0 60Q89 43 40 37T60 15" stroke="white" stroke-width="10" fill="none"/><path d="M0 60Q89 43 40 37T60 15" stroke="#123654" stroke-width="6" fill="none"/><path d="M0 60Q89 43 40 37T60 15" stroke="#ffcd61" stroke-dasharray="5 4" fill="none"/><path d="M57 30C53 25 45 17 45 12a12 12 0 1 1 24 0q0 6-12 18" fill="#f6ae28" stroke="#15354f" stroke-width="2"/><circle cx="57" cy="12" r="5" fill="#fff"/></svg>`;
const soundBadge=`<svg viewBox="0 0 82 60" aria-hidden="true"><g fill="none" stroke="#48d5c4" stroke-width="4" stroke-linecap="round">${[5,12,24,12,36,23,48,31,13,24,10,5].map((h,i)=>`<path d="M${8+6*i} ${30-h/2}v${h}"/>`).join('')}</g></svg>`;
let liveLab=null, releaseMedia=()=>{};
function labDeck(){
  const m=training(), hasMap=group.sessions.some(x=>x.route);
  const cards=state.repairs||{};
  const count=group.sessions.reduce((n,s)=>n+(cards[s.id]?.edition===s.edition?cards[s.id].ids.length:0),0);
  const pick=group.sessions.find(s=>s.quiz.length);
  const tile=(a,art,title,desc,tone='')=>btn(a,`<span class="miniArt ${tone}">${art}</span><span class="grow"><strong>${title}</strong><small>${desc}</small></span>${icon('next')}`,'nfTile');
  return `<div class="dock">${hasMap?tile('route',roadBadge,'En ruta con el oficial',state.routeScore?'Mejor vuelta · '+state.routeScore+'/6':'Laredo → Dallas','mint'):''}
    ${m?tile('mission',soundBadge,'Cabina de voz',state.cabinScores?.[m[0]]?'Mejor vuelta · '+state.cabinScores[m[0]]+'/'+m[3].length:m[2]):''}
    ${pick&&(count||!hasMap)?tile('remedial',icon('exam'),count?'Repasar errores':'Práctica rápida',count?count+' por reforzar':'5 preguntas · Sin nota','honey'):''}</div>`;
}
function goLab(route){
  if(!current){scrollList=window.scrollY;if(!history.state?.nfLesson)history.pushState({nfLesson:true},'')}
  liveLab=route;
  setPage(shell('<div id="lab"></div>'));
  if(route==='route'){
    window.NFRuta($('#lab'),{onExit:exitLab,onFinish:({correct})=>{
      state.routeScore=Math.max(state.routeScore||0,correct);record();
    }});
  }else voiceCabin();
}
function exitLab(){
  liveLab=null;
  if(current)detail();else home(true);
}
function speaker(text,slow=false){
  const fail=()=>toast('No hay voz disponible en inglés. Lee la frase en voz alta.');
  try{
    const synth=window.speechSynthesis;
    const voices=synth.getVoices(),en=voices.filter(x=>/^en\b/i.test(x.lang));
    if(voices.length&&!en.length)return fail();
    const v=new SpeechSynthesisUtterance(text);
    v.rate=slow ? .66 : .92;v.lang='en-US';
    if(en.length)v.voice=en.find(x=>x.lang==='en-US'&&x.localService)||en.find(x=>x.lang==='en-US')||en[0];
    v.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()};
    synth.cancel();synth.speak(v);
  }catch{fail()}
}
function voiceCabin(){
 const m=training(current?.n),en=group.id==='av',label=(es,english)=>en?english:es;
 const lab=$('#lab'),cards=m[3],order=cards.map((_,i)=>i);
 let turn=0,errors=0,recorder,objectURL,attempt=0,timer,stream;
 const stopMic=()=>{
   ++attempt;clearTimeout(timer);
   if(recorder?.state==='recording')recorder.stop();
   stream?.getTracks().forEach(t=>t.stop());recorder=stream=null;
   if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null}
   const recButton=lab.querySelector('[data-radio="record"]');
   if(recButton){recButton.disabled=false;recButton.textContent=label('Grabar mi voz','Record my voice');lab.querySelector('#ownVoice').textContent=label('Máximo 10 s. La grabación no se envía.','Up to 10 s. Your recording is never sent.')}
 };
 releaseMedia=stopMic;
 const cabBtn=(verb,label,cls='textbtn')=>`<button type="button" data-radio="${verb}" class="${cls}">${label}</button>`;
 const heading=()=>`<div class="spread"><button data-act="labExit" class="textbtn">${icon('back')}${label('Volver','Back')}</button><span class="small">${label('Sesión','Session')} ${m[0]} · ${label('Práctica sin nota','Ungraded practice')}</span></div>`;
 function cycle(){
  stopVoice();stopMic();
  if(turn>=order.length){
    const score=cards.length-errors;
    state.cabinScores??={};state.cabinScores[m[0]]=Math.max(state.cabinScores[m[0]]||0,score);record();
    lab.innerHTML=heading()+`<section class="stack panel cabDone"><div class="miniArt">${soundBadge}</div><h1>${label('Conversación completada','Conversation complete')}</h1><p>${score} ${label('de','of')} ${cards.length} ${label('al primer intento','on your first try')} · ${label('Todas las frases resueltas','All phrases completed')}</p>${cards.map(x=>`<div class="example"><div class="grow"><strong>${esc(x[0])}</strong><p lang="en">${esc(x[2].split('|').join(' '))}</p></div></div>`).join('')}${btn('mission',label('Otra vuelta','Repeat'),'btn primary')}${btn('labExit',label('Volver','Back'),'btn outline')}</section>`;
    lab.onclick=null;window.scrollTo(0,0);return;
  }
  const index=order[turn], [prompt,hint,line,decoy,reason]=cards[index];
  const key=line.split('|'),full=key.join(' '),pieces=shuffle([...key,decoy]);
  let chosen=[],wrong=false,finished=false,queued=false;
  lab.innerHTML=heading()+`<article class="cab" lang="${en?'en':'es'}">
   <div class="cabSignal">
    <div class="spread"><strong>${label('CABINA DE VOZ','RADIO PRACTICE')}</strong><span>${turn>=cards.length?label('REPASO','RETRY'):'0'+(turn+1)+' / 0'+cards.length}</span></div>
    <div class="cabMain"><div class="wave">${soundBadge}</div><h1 lang="en">${esc(prompt)}</h1></div>
    <div class="actions">${cabBtn('question',icon('speaker')+label('Escuchar','Listen'),'btn primary')}${cabBtn('slow',label('Más lento','Slower'),'btn outline')}</div>
   </div>
   <div class="cabWork stack">
    <span class="eyebrow quiet">${esc(m[2])}</span><h2>${esc(hint)}</h2>
    <div class="builder" role="status" aria-live="polite"></div>
    <div class="pool"></div>
    <div class="cabHint" role="status"></div>
    <div class="cabFooter"></div>
   </div></article>
   <p class="sub cabNote">${label('Practica con el camión estacionado. La voz depende de tu dispositivo.','Practice while parked. Voice availability depends on your device.')}</p>`;
  const find=s=>lab.querySelector(s);
  function paint(){
    find('.builder').innerHTML=chosen.length?`<strong lang="en">${esc(chosen.join(' '))}</strong>`:'<span>'+label('Toca las piezas en orden. Sobra una.','Tap the parts in order. Leave one out.')+'</span>';
    find('.pool').innerHTML=finished?'':pieces.map((part,i)=>`<button class="chunk" type="button" lang="en" data-radio="${i}" ${chosen.includes(part)?'disabled':''}>${esc(part)}</button>`).join('');
    if(!finished&&chosen.length===key.length)find('.pool').querySelectorAll('button').forEach(b=>b.disabled=true);
    if(finished){
      find('.pool').hidden=true;
      find('.builder').classList.add('right');
      find('.cabHint').innerHTML=`<b>${label('Bien hecho.','Well done.')}</b> ${esc(reason)}`;
      find('.cabFooter').innerHTML=`<div class="actions">${cabBtn('model',icon('speaker')+label('Oír respuesta','Listen again'),'btn outline')}
        ${window.MediaRecorder&&navigator.mediaDevices?.getUserMedia?cabBtn('record',label('Grabar mi voz','Record my voice'),'btn outline'):''}</div>
        <div id="ownVoice" class="tiny muted">${label('Grabación opcional de 10 s. Se descarta al avanzar y no se envía.','Optional 10 s recording. Discarded when you move on. Never sent.')}</div>
        ${cabBtn('next',label('Continuar','Continue')+icon('arrow'),'btn primary full')}`;
      find('.cabFooter').scrollIntoView({block:'nearest'});
    }else{
      find('.cabHint').textContent=wrong?label('Inténtalo de nuevo. ','Try again. ')+reason:label('Di tu respuesta en voz alta mientras la armas.','Say your answer aloud while you build it.');
      find('.cabFooter').innerHTML=cabBtn('undo',label('Deshacer','Undo'),'textbtn')+cabBtn('check',label('Comprobar','Check'),'btn primary');
      find('[data-radio="undo"]').disabled=!chosen.length;
      find('[data-radio="check"]').disabled=chosen.length!==key.length;
    }
  }
  async function recordLocal(button){
    if(recorder?.state==='recording'){recorder.stop();return}
    stopMic();stopVoice();const session=attempt;
    const box=find('#ownVoice');box.textContent=label('Esperando permiso para el micrófono…','Waiting for microphone access…');
    button.disabled=true;
    try{
      const audio=await navigator.mediaDevices.getUserMedia({audio:true});
      if(session!==attempt||!lab.isConnected){audio.getTracks().forEach(t=>t.stop());return}
      stream=audio;const capture=recorder=new MediaRecorder(audio),buffers=[];
      capture.ondataavailable=e=>{if(e.data.size)buffers.push(e.data)};
      capture.onstop=()=>{
        audio.getTracks().forEach(t=>t.stop());
        if(session!==attempt||!lab.isConnected)return;
        clearTimeout(timer);
        const player=document.createElement('audio');player.controls=true;
        objectURL=URL.createObjectURL(new Blob(buffers,{type:capture.mimeType}));
        player.src=objectURL;box.replaceChildren(player);button.textContent=label('Grabar de nuevo','Record again');
      };
      capture.start();button.disabled=false;
      box.textContent=label('Grabando · máximo 10 s','Recording · up to 10 s');
      button.textContent=label('Detener','Stop');
      timer=setTimeout(()=>{if(capture.state==='recording')capture.stop()},10000);
    }catch{if(session===attempt){stopMic();button.disabled=false;box.textContent=label('No se pudo usar el micrófono. Puedes repetir la frase sin grabarla.','Microphone unavailable. Practice aloud instead.')}}
  }
  lab.onclick=e=>{
    const b=e.target.closest('button[data-radio]');if(!b||b.disabled)return;
    const v=b.dataset.radio;
    if(v==='question'||v==='slow'||v==='model'){
      if(recorder?.state==='recording')return;
      find('audio')?.pause();speaker(v==='model'?full:prompt,v==='slow');return;
    }
    if(v==='record'){recordLocal(b);return}
    if(v==='next'){turn++;cycle();window.scrollTo(0,0);return}
    if(v==='undo'){chosen.pop();wrong=false}
    if(v==='check'){
      if(chosen.join(' ')===full){finished=true}
      else{
        if(!queued){queued=true;order.push(index);if(turn<cards.length)errors++}
        wrong=true;chosen=[];
      }
    }else if(/^\d+$/.test(v)&&chosen.length<key.length){chosen.push(pieces[+v])}
    paint();
  };
  paint();
 }
 cycle();
}
// Indicadores de repaso por versión y clase: no se mezclan respuestas de otro alumno.
function registerPractice(s,answers){
  state.repairs??={};
  const prev=state.repairs[s.id];
  const outstanding=new Set(prev?.edition===s.edition?prev.ids:[]);
  for(const a of answers){if(a.answer===s.quiz[a.index].key)outstanding.delete(a.index);else outstanding.add(a.index)}
  if(outstanding.size)state.repairs[s.id]={edition:s.edition,ids:[...outstanding]};
  else delete state.repairs[s.id];
  if(run.practice)record();
}
function remediation(){
 const s=group.sessions.find(x=>state.repairs?.[x.id]?.edition===x.edition&&state.repairs[x.id].ids.length);
 const fallback=group.sessions.find(x=>x.quiz.length);
 if(!s&&!fallback)return;
 openSession((s||fallback).n,'exam');
 start(true,s?state.repairs[s.id].ids.slice(0,5):null);
}


function rows(){
  const list=group.sessions.filter(s=>(view==='lessons'||(view==='books'?(s.book||s.guide):s.quiz.length))&&(!onlyStars||state.stars.includes(s.id))&&matches(s,norm(query)));
  if(!list.length)return `<div class="empty"><h3>${onlyStars?'No hay sesiones guardadas con este filtro':'Sin resultados'}</h3><p class="sub">Busca por tema, fecha o número de sesión.</p>${btn('clear','Ver todas las sesiones','textbtn')}</div>`;
  return list.map(s=>{
    const [en,es]=split(s),[d,m]=date(s).split(' '),score=state.results[s.id]?.best;
    return `<div class="line"><button class="row" data-act="session" data-value="${s.n}">
      <span class="date">${esc(d)}<small>${esc(m)}</small></span>
      <span class="grow"><span class="num">Sesión ${s.n}${s.legacy?' · Grupo 1':''}${score!=null?' · '+score+'/100':''}${state.drafts[s.id]?' · En curso':''}</span>
      <span class="topic">${esc(en)}</span><span class="translation">${esc(es)}</span></span>
      ${view==='lessons'?tags(s):'<span class="openKind">'+icon(view==='books'?'book':'exam')+(view==='books'?'Ver material':'Ver examen')+icon('next')+'</span>'}</button>${mark(s)}</div>`;
  }).join('');
}
function home(restore=false){
  liveLab=null;
  current=run=summary=null;
  const list=group.sessions,s=list.find(x=>x.id===state.recent)||list[0], [en,es]=split(s);
  const nav=[['lessons','Sesiones','list',list.length],['books','Materiales','book',list.filter(x=>x.book||x.guide).length],['exams','Exámenes','exam',list.filter(x=>x.quiz.length).length]];
  setPage(shell(`<section class="banner">
    <div class="eyebrow">${esc(group.nombre)} · Sesión ${s.n} · ${esc(date(s).split(' · ')[0])}</div>
    <h1>${esc(en)}</h1>${es?'<p class="desc">'+esc(es)+'</p>':''}
    <div class="actions">${btn('resume',(state.drafts[s.id]?'Continuar examen':state.recent?'Continuar sesión':'Abrir sesión')+icon('arrow'),'btn primary',s.n)}
    ${s.book||s.guide?btn('book',icon('book')+'Material de estudio','textbtn',s.n):''}</div></section>
    ${labDeck()}
    <section class="tools" aria-label="Índice del grupo">
    <nav class="nav" aria-label="Elegir recursos">${nav.map(([v,title,i,count])=>btn('view',icon(i)+title+`<span class="count">${count}</span>`,v===view?'active':'',v,`aria-pressed="${v===view}"`)).join('')}</nav>
    <div class="filter"><div class="search">${icon('search')}<input id="search" type="search" autocomplete="off" placeholder="Tema, fecha, sesión o apunte" aria-label="Buscar por tema, fecha o número de sesión" value="${esc(query)}"></div>
    ${btn('filter',icon('mark')+'<span>Guardadas</span>','chip'+(onlyStars?' active':''),'',`aria-label="Solo guardadas" aria-pressed="${onlyStars}"`)}</div>
    <div class="collection"><h2>${view==='books'?'Libros de estudio':view==='exams'?'Exámenes por sesión':'Todas las sesiones'}</h2><span class="sub">${view==='books'?'Abre un libro':view==='exams'?'Practica o inicia tu examen':'Más recientes primero'}</span></div>
    <div class="list" id="list">${rows()}</div></section>`),!restore);
  if(restore)window.scrollTo(0,scrollList);
}
function openSession(n,which){
  const s=group.sessions.find(x=>x.n===Number(n));
  if(!s)return;
  if(!current){
    scrollList=window.scrollY;
    try{if(!history.state?.nfLesson)history.pushState({nfLesson:true},'')}catch{}
  }
  liveLab=null;current=s;state.recent=s.id;run=summary=null;
  const place=state.positions?.[s.id];
  lesson=Math.max(0,Math.min(place?.section||0,(s.guide?.sections.length||1)-1));
  tab=which|| 'video';
  if(tab==='exam'&&!s.quiz.length)tab='video';
  rememberPlace();
  detail();
}
function rememberPlace(){
  state.positions??={};
  state.positions[current.id]={section:lesson,tab};
  record();
}
function resume(n){
  const s=group.sessions.find(x=>x.n===n);
  if(!s)return;
  const hasDraft=!!state.drafts[s.id]&&s.quiz.length;
  openSession(n,hasDraft?'exam':state.positions?.[s.id]?.tab);
  if(hasDraft)start(false);
}
function notes(){
  const existing=state.notes?.[current.id]||'';
  modalBox('Mis apuntes',`<div class="stack"><div><strong>Sesión ${current.n}</strong><p class="sub">Escribe la frase que quieres practicar o una duda para tu profesor.</p></div>
    <textarea maxlength="1200" id="notes" rows="6" aria-label="Notas de la sesión" placeholder="Escribe aquí…">${esc(existing)}</textarea>
    <p class="sub">${profile?'Se guardan en tu perfil de este navegador.':'Si sales del grupo, los apuntes se pierden. Crea un perfil para conservarlos.'}</p>
    ${btn('saveNotes','Guardar apuntes','btn primary')}</div>`);
  $('#notes').focus();
}
function detail(){
  liveLab=null;
  const s=current,[en,es]=split(s);
  const tabs=[['video','Grabación','video'],['books','Materiales','book'],...(s.quiz.length?[['exam','Examen','exam']]:[])];
  setPage(shell(`<section class="section">
    <div class="spread backrow">${btn('home',icon('back')+'Mis sesiones','textbtn')}<span class="small">${esc(group.nombre)}</span></div>
    <div class="heading"><div><div class="eyebrow">Sesión ${s.n} · ${esc(date(s))}</div><h1>${esc(en)}</h1><p class="sub">${esc(es)}</p></div>${mark(s)}</div>
    <nav class="nav tabs" aria-label="Contenido de la sesión">${tabs.map(([t,label,i])=>btn('tab',icon(i)+label,t===tab?'active':'',t,`aria-pressed="${t===tab}"`)).join('')}</nav>
    ${s.route&&tab==='video'?btn('route',roadBadge+'<span>En ruta con el oficial · Practica en el mapa</span>'+icon('next'),'btn outline mapAction'):''}
    ${tab==='video'&&training(s.n)?.[0]===s.n?btn('mission',icon('speaker')+'Practicar en cabina · '+esc(training(s.n)[2]),'btn outline full beforePlayer'):''}
    <div id="pane"  class="stack" tabindex="-1"></div>
    <div class="complete">${btn('done',icon('check')+(state.done.includes(s.id)?'Sesión estudiada':'Marcar como estudiada'),'textbtn'+(state.done.includes(s.id)?' active':''),'',`aria-pressed="${state.done.includes(s.id)}"`)}
    ${tab!=='exam'&&s.quiz.length?(state.drafts[s.id]?btn('start','Continuar examen '+icon('arrow'),'textbtn'):btn('tab','Ir al examen '+icon('arrow'),'textbtn','exam')):btn('home','Volver al índice','textbtn')}</div>
    <div class="notesBar">${btn('notes',icon('book')+(state.notes?.[s.id]?'Mis apuntes':'Añadir apuntes'),'textbtn')}<span class="tiny muted" id="savedStatus" role="status"></span></div>
    <nav aria-label="Cambiar de sesión" class="spread adjacent">${s.n>1?btn('sessionNext',icon('back')+'Sesión '+(s.n-1),'textbtn',s.n-1):'<span></span>'}${s.n<group.sessions.length?btn('sessionNext','Sesión '+(s.n+1)+icon('arrow'),'textbtn',s.n+1):''}</nav>
  </section>`));pane(false);
}
function pane(scroll=true){
  stopVoice();
  const box=$('#pane');
  box.innerHTML=tab==='video'?videoView():tab==='books'?bookView():run?questionView():summary?resultView():quizIntro();
  if(scroll){box.focus({preventScroll:true});if(box.getBoundingClientRect().top<0||box.getBoundingClientRect().top>innerHeight*.35)box.scrollIntoView({block:'start'})}
}
function videoView(){
  return current.parts.map((part,i)=>`<section class="panel stack"><div class="spread"><h2>${esc(part.name)}</h2><span class="small">Google Drive</span></div>
  <div id="player${i}">${btn('play','<span>'+icon('play')+'Ver aquí</span>','viewer poster',i)}</div>
  <div class="actions">${external(drive(part.id),icon('open')+'Ver en Drive','primary')}${btn('copy',icon('copy')+'Copiar liga','btn outline',i)}</div>
  <p class="sub">Si no carga el video, ábrelo en Drive con la cuenta que tiene permiso.</p></section>`).join('');
}
function iframe(id,title,book=false){
  return `<iframe class="viewer ${book?'book':''}" title="${esc(title)}" referrerpolicy="no-referrer" allow="fullscreen; picture-in-picture" allowfullscreen src="${drive(id,'preview')}"></iframe>`;
}
function guided(){
  const guide=current.guide,l=guide.sections[lesson],total=guide.sections.length;
  const pocket='./portal/how-much.pdf';
  return `<article class="panel stack">
   <div class="lessonTop"><span class="boxicon">${icon('book')}</span><div class="grow"><h2>Guía interactiva</h2><small class="muted">Parte ${lesson+1} de ${total} · Libro original, pág. ${l.page}</small></div></div>
   ${progress(lesson+1,total)}
   <div><h3 class="qTitle">${esc(l.title)}</h3><p>${esc(l.text)}</p></div>
   <div class="examples">${l.examples.map((ex,i)=>`<div class="example"><div class="grow"><strong lang="en">${esc(ex.en)}</strong><span class="sub">${esc(ex.es)}</span></div>${btn('listen',icon('speaker'),'circle',i,`aria-label="Escuchar ${esc(ex.en)}"`)}</div>`).join('')}</div>
   <div class="exercise"><strong>Practica en voz alta</strong>${esc(l.exercise)}</div>
   <div class="slideBtns">${btn('slide',icon('back')+'Anterior','textbtn',lesson-1,lesson===0?'disabled':'')}
   ${lesson+1<total?btn('slide','Siguiente '+icon('arrow'),'btn solid',lesson+1):btn('practice','Practicar '+icon('arrow'),'btn primary')}</div>
   ${pocket?'<a download="NorthFront-G4-Sesion-29.pdf" class="btn outline" href="'+pocket+'">'+icon('down')+'Guía de bolsillo · PDF</a>':''}
  </article>`;
}
function bookView(){
  const {book,guide}=current;
  if(!book&&!guide&&!current.route)return `<div class="panel stack"><h2>Libro pendiente</h2><p class="sub">Esta sesión aún no tiene un libro vinculado. Puedes repasar la grabación.</p>${btn('tab','Ver grabación','btn outline','video')}</div>`;
  return (current.route?btn('route',roadBadge+'<span>En ruta con el oficial · Practica en el mapa</span>'+icon('next'),'btn outline mapAction'):'')+(guide?guided():'')+(book?`<div class="panel stack"><div class="lessonTop"><span class="boxicon">${icon('book')}</span><div><h2>Libro de estudio</h2><small class="muted">Sesión ${current.n} · PDF en Google Drive</small></div></div>
  <div class="actions">${btn('read',icon('book')+'Leer aquí','btn primary')}${external(drive(book),'Abrir en Drive '+icon('open'))}${external('https://drive.google.com/uc?export=download&id='+book,icon('down')+'Descargar')}</div><div id="reader" hidden></div></div>`:'');
}

function profileView(create=false){
  if(profile){
    const count=group.sessions.filter(s=>state.results[s.id]).length;
    const done=group.sessions.filter(s=>state.done.includes(s.id)).length;
    modalBox('Mi perfil',`<div class="stack"><div><h3>${esc(state.name)}</h3><p class="sub">${esc(group.nombre)} · ${esc(group.nivel)}</p></div>
     <div class="stats"><div><strong>${done}</strong>Estudiadas</div><div><strong>${state.stars.length}</strong>Guardadas</div><div><strong>${count}</strong>Exámenes</div></div>
     ${progress(done,group.sessions.length)}
     <div class="checklist">${group.sessions.filter(s=>state.results[s.id]||state.drafts[s.id]).map(s=>btn('result',`Sesión ${s.n}<span>${state.drafts[s.id]?'Continuar':state.results[s.id].best+'/100'} →</span>`,'',s.n)).join('')}</div>
     <p class="sub">${saveError?esc(saveError):pending?'Guardando los cambios…':'El avance se conserva en este navegador. Si borras sus datos, pierdes el perfil.'}</p>
     ${btn('myNotes',icon('book')+'Mis apuntes','btn outline full')}
    ${btn('stars','Ver mis guardadas','btn outline full') }
     ${btn('signout',icon('exit')+'Cerrar mi perfil','btn solid full')}</div>`);
    return;
  }
  modalBox('Mi perfil',`<div class="stack">
    <p class="sub">Separa tus calificaciones y clases guardadas en este navegador. Cada alumno usa su propio alias y contraseña personal.</p>
    <div class="chooser">${btn('auth','Entrar',create?'':'active','access',`aria-pressed="${!create}"`)}${btn('auth','Crear perfil',create?'active':'','create',`aria-pressed="${create}"`)}</div>
    <form id="profileForm" class="stack" data-new="${create}">
     <div><label for="alias">Tu alias</label><input id="alias" placeholder="Nombre o apodo" autocomplete="username" minlength="2" maxlength="28" required></div>
     <div><label for="personal">Contraseña personal</label><input id="personal" placeholder="Mínimo 8 caracteres" type="password" autocomplete="${create?'new':'current'}-password" minlength="8" maxlength="128" required></div>
     ${create?'<div><label for="again">Repite la contraseña</label><input id="again" type="password" autocomplete="new-password" required></div><p class="tiny muted">Usa una contraseña distinta a la del grupo. Guarda tus datos de acceso. No hay recuperación ni sincronización entre equipos.</p>':''}
     <div class="error" role="alert"></div><button class="btn primary" type="submit">${create?'Guardar mi perfil':'Entrar a mi perfil'}</button>
    </form>
    <p class="tiny muted">Puedes ver clases y practicar como invitado.</p></div>`);
}
function shuffle(items){
  const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
// Legacy exams have one named guest per recording. Only their aggregate is public.
function guestExam(){return !profile}
function guestRecord(){
  let raw;
  try{raw=localStorage.getItem('nfexamen_'+current.id)}catch{return {offline:true}}
  if(raw===null)return {};
  try{
    const d=JSON.parse(raw);
    if(typeof d.nombre==='string'&&Number.isInteger(d.intentos)&&d.intentos>=0&&d.intentos<=3&&
       (d.intentos===0?d.mejor===null:d.nombre.trim()&&Number.isInteger(d.mejor)&&d.mejor>=0&&d.mejor<=100))
      return {data:d};
  }catch{}
  return {invalid:true};
}
function checkGuest(name,lookup=false){
  if(!name){$('#examName')?.focus();toast('Escribe tu nombre para empezar.');return false}
  const {data,invalid}=guestRecord(),old=state.results[current.id];
  if(invalid||data?.nombre&&data.nombre.trim()!==name||old&&old.student!==name){
    modalBox('Registro de invitado',`<div class="stack"><p>${invalid?'No se pudo leer el registro anterior. Se conserva sin cambios.':'Ya hay otro nombre para este examen. Escribe el nombre original o usa tu perfil personal.'}</p>${btn('profile','Abrir mi perfil','btn primary')}${btn('close','Volver','textbtn')}</div>`);
    return false;
  }
  if(data?.intentos&&(!old||data.intentos>old.attempts||data.mejor>old.best)){
    state.results[current.id]={student:name,attempts:Math.max(old?.attempts||0,data.intentos),best:Math.max(old?.best||0,data.mejor)};
  }
  if(lookup||(state.results[current.id]?.attempts||0)>=3){
    if(run&&state.results[current.id]?.attempts>=3){delete state.drafts[current.id];run=null;summary=null}
    pane();return false;
  }
  return true;
}
function persistGuest(score){
  const {data,invalid,offline}=guestRecord();
  if(invalid||offline||data?.nombre&&data.nombre.trim()!==score.student||data?.intentos>=score.attempts)return false;
  try{
    localStorage.setItem('nfexamen_'+current.id,JSON.stringify({...data,nombre:score.student,intentos:score.attempts,mejor:score.best}));
    return true;
  }catch{return false}
}
function quizIntro(){
  const s=current, score=state.results[s.id],attempts=score?.attempts||0,draft=state.drafts[s.id];
  const guest=guestExam(),record=guest&&guestRecord(),student=draft?.student||score?.student;
  const lookup=guest&&!student&&record.data?.intentos>0;
  if(s.quiz.length<15)return `<div class="panel stack"><h2>Examen en preparación</h2><p>El banco aún no tiene 15 preguntas disponibles.</p>${btn('practice','Practicar sin gastar intentos','btn outline')}</div>`;
  return `<div class="panel stack">
    <div class="lessonTop"><span class="boxicon">${icon('exam')}</span><div><h2>Examen de la sesión ${s.n}</h2><span class="small">15 preguntas al azar · 3 intentos</span></div></div>
    ${lookup||record.invalid?'':`<div class="stats"><div><strong>${score?.best??'—'}</strong>Mejor de 100</div><div><strong>${attempts}/3</strong>Intentos</div><div><strong>${3-attempts}</strong>Disponibles</div></div>`}
    <p class="sub">Elige una respuesta por pregunta. Puedes volver y cambiarla antes de entregar. Al final verás los errores y tu mejor resultado.</p>
    ${guest?`
      <p class="sub">Como invitado, tu nombre, mejor nota e intentos quedan sin contraseña en este navegador. La pausa dura hasta que salgas o recargues. Para separar tus resultados, usa tu perfil desde el inicio.</p>
      ${record.invalid?'<p class="notice">No se pudo leer el registro anterior. Se conserva sin cambios.</p>':student?`<strong>Invitado · ${esc(student)}</strong>`:
        `<div><label for="examName">${lookup?'Escribe el nombre que usaste en este examen':'Tu nombre'}</label><input id="examName" autocomplete="name" required></div>`}
      ${record.offline||score?.temporary?'<p class="notice">No se pudo guardar en este navegador. Los resultados nuevos solo durarán hasta salir o recargar.</p>':''}`:''}
    ${attempts>=3?'<p>Completaste los tres intentos. Puedes seguir practicando.</p>':record.invalid?'':lookup?btn('lookupGuest','Consultar mis intentos','btn primary'):btn('start',draft?'Continuar examen':'Empezar examen '+icon('arrow'),'btn primary')}
    ${score?.last?btn('review','Ver último resultado','btn outline'):score&&group.wa?btn('share',icon('msg')+'Enviar calificación al profe','btn solid'):''}
    ${guest?btn('profile',icon('user')+'Entrar a mi perfil','textbtn'):''}
  </div>
  <div class="panel stack"><div><h3>Práctica libre</h3><p class="sub">Responde cinco preguntas con corrección inmediata. Puedes practicar las veces que quieras sin gastar intentos.</p></div>${btn('practice','Practicar 5 preguntas','btn outline')}</div>`;
}
function makeRun(practice,selection=null){
  const bank=current.quiz, ids=shuffle(selection||bank.map((_,i)=>i)).slice(0,selection?selection.length:practice?5:15);
  return {practice,edition:current.edition,pos:0,checked:false,items:ids.map(index=>({index,order:shuffle([0,1,2,3]),answer:null}))};
}
function saveDraft(){
  if(!run||run.practice)return;
  state.drafts[current.id]=run;record();
}
function start(practice,selection=null){
  if(!practice&&current.quiz.length<15)return;
  if(!practice&&(state.results[current.id]?.attempts||0)>=3)return;
  const draft=!practice&&state.drafts[current.id];
  const student=!practice&&guestExam()&&(draft?.student||state.results[current.id]?.student||$('#examName')?.value.trim());
  if(!practice&&guestExam()&&!checkGuest(student))return;
  if(draft&&draft.edition!==current.edition){
    modalBox('Se actualizó este examen',`<div class="stack"><p>Las preguntas cambiaron desde que lo pausaste. Puedes empezar un examen nuevo sin perder tus calificaciones ni gastar un intento por el anterior.</p>${btn('newDraft','Empezar con las preguntas nuevas','btn primary')}${btn('close','Volver','textbtn')}</div>`);
    return;
  }
  run=draft||makeRun(practice,selection);summary=null;if(student)run.student=student;saveDraft();
  if(tab!=='exam'){tab='exam';rememberPlace();detail();$('#pane').scrollIntoView({block:'start'})}else pane();
}
function questionView(){
  const {practice,items,pos,checked}=run, item=items[pos],q=current.quiz[item.index],last=pos===items.length-1;
  const answered=item.answer!=null,ok=item.answer===q.key;
  return `<section class="panel stack question">
    <div class="spread"><span class="eyebrow quiet">${practice?'Práctica':'Examen'} · ${pos+1} de ${items.length}</span>${btn('pause',practice?'Salir':'Pausar','textbtn')}</div>
    ${progress(pos+1,items.length)}
    ${!practice&&run.review&&!last?btn('checkAll','Volver a la revisión','textbtn'):''}
    <h2 class="qTitle" id="questionTitle">${esc(q.q)}</h2>
    <div role="group" aria-labelledby="questionTitle" class="opts">${item.order.map((k,j)=>{
      const selected=item.answer===k;
      const cls=checked?(k===q.key?'correct':selected?'wrong':''):selected?'selected':'';
      return btn('answer',`<span class="optKey">${String.fromCharCode(65+j)}</span><span class="grow">${esc(q.opts[k])}</span>${checked&&k===q.key?icon('check'):''}`,'option '+cls,k,`aria-pressed="${selected}" ${checked?'disabled':''}`);
    }).join('')}</div>
    ${checked?`<div class="feedbackBox" role="status"><strong>${ok?'¡Correcto!':'Respuesta correcta · '+esc(q.opts[q.key])}</strong>${q.note?'<p class="sub">'+esc(q.note)+'</p>':''}</div>`:''}
    <div class="slideBtns">${!practice?btn('previous',icon('back')+'Anterior','textbtn','',pos===0?'disabled':''):'<span class="tiny muted">Sin calificación</span>'}
     ${btn('advance',practice&&!checked?'Comprobar':last?practice?'Ver resultado':'Revisar examen':'Siguiente '+icon('arrow'),'btn primary','',answered?'':'disabled')}</div></section>`;
}
function reviewBeforeSubmit(){
  if(!run||run.practice)return;
  const items=run.items;
  const n=items.filter(item=>item.answer!==null).length;
  modalBox('Revisa tus respuestas',`<div class="stack">
  <p>Contestaste ${n} de ${items.length}. Toca un número para revisar la pregunta y cambiar tu respuesta.</p>
  <div class="reviewGrid">${items.map((item,i)=>btn('jump',String(i+1),item.answer!==null?'ok':'',i,`aria-label="Pregunta ${i+1}, ${item.answer!==null?'contestada':'pendiente'}"`)).join('')}</div>
  <p class="sub">Solo se cuenta el intento al entregar. Después de entregar ya no podrás cambiar tus respuestas.</p>
  ${btn('submitQuiz','Entregar examen','btn primary','',n===items.length?'':'disabled')}
  ${btn('close','Volver a la pregunta','textbtn')}</div>`);
}
function finish(){
  const {practice,items}=run,s=current;
  const answers=items.map(item=>({index:item.index,answer:item.answer})),total=answers.length;
  if(answers.some(a=>a.answer===null))return;
  if(!practice&&guestExam()&&!checkGuest(run.student))return;
  const correct=answers.filter(a=>s.quiz[a.index].key===a.answer).length,points=pct(correct,total);
  registerPractice(s,answers);
  summary={practice,answers,correct,points,edition:s.edition};
  if(!practice)summary.detail=answers.filter(a=>s.quiz[a.index].key!==a.answer).map(a=>{
    const q=s.quiz[a.index];return {q:q.q,answer:q.opts[a.answer],solution:q.opts[q.key],note:q.note};
  });
  if(!practice){
    const old=state.results[s.id];
    if((old?.attempts||0)>=3)return;
    state.results[s.id]={best:Math.max(old?.best||0,points),attempts:(old?.attempts||0)+1,last:summary};
    if(guestExam()){
      const score=state.results[s.id];
      score.student=run.student;
      if(!persistGuest(score)){score.temporary=true;toast('No se guardó el resultado. Consérvalo antes de salir.')}
    }
    delete state.drafts[s.id];record();
  }
  run=null;pane();
}
function resultView(){
  const {answers,points,practice,correct}=summary,s=current,d=state.results[s.id];
  if(summary.edition!==s.edition){
    const details=summary.detail||[];
    return `<article class="panel stack"><h2>Resultado anterior · ${points}/100</h2><p>Acertaste ${correct} de ${answers.length}. Las preguntas se actualizaron. Se mantienen tu calificación y tus intentos.</p>
    ${details.map(x=>`<div class="miss"><strong>${esc(x.q)}</strong><p>Tu respuesta · ${esc(x.answer)}</p><p class="good">Solución de esa versión · ${esc(x.solution)}</p></div>`).join('')}
    ${btn('pause','Volver al examen','btn outline')}</article>`;
  }
  const missed=answers.filter(a=>a.answer!==s.quiz[a.index].key);
  return `<article class="panel stack"><div class="results"><div class="score"><b>${points}</b>de 100</div>
    <div><h2>${practice?'Práctica completada':'Examen terminado'}</h2>
    <p>Acertaste ${correct} de ${answers.length}.</p><p class="sub">${practice?'No gastaste intentos.':'Mejor nota · '+d.best+'/100 · '+d.attempts+' de 3 intentos'}</p></div></div>
    ${missed.length?`<div><h3>Repasa tus errores</h3>${missed.map(a=>{const q=s.quiz[a.index];return `<div class="miss"><strong>${esc(q.q)}</strong><p class="muted">Tu respuesta · ${esc(q.opts[a.answer])}</p><p class="good">Correcta · ${esc(q.opts[q.key])}</p>${q.note?'<p>'+esc(q.note)+'</p>':''}</div>`}).join('')}</div>${btn('retry','Practicar solo mis errores','btn primary')}`:'<p class="notice">¡Todas correctas! Ya puedes repasar otra sesión.</p>'}
    ${!practice&&d?.temporary?'<p class="notice">No se pudo guardar el resultado. Se perderá al salir o recargar.</p>':''}
    ${!practice&&group.wa?btn('share',icon('msg')+'Enviar calificación al profe','btn solid'):''}
    ${btn('pause','Volver al examen','btn outline')}</article>`;
}
function share(){
  const d=state.results[current.id];
  if(!group.wa||!d||!profile&&!d.student)return;
  const msg=`Hola, profe. Soy ${profile?state.name:d.student}. ${group.nombre}, sesión ${current.n} · ${current.t}. Mi mejor calificación es ${d.best}/100 en ${d.attempts} de 3 intentos.`;
  modalBox('Revisa tu resultado',`<div class="stack"><p class="sub">${esc(msg)}</p><p class="tiny">Se abrirá WhatsApp con este texto. Tú decides si lo envías.</p>${external('https://wa.me/'+group.wa+'?text='+encodeURIComponent(msg),'Abrir WhatsApp '+icon('open'),'primary')}</div>`);
}
function listen(i){
  const text=current.guide.sections[lesson].examples[i].en;
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){toast('Este navegador no tiene lectura de voz.');return}
  stopVoice();const voice=new SpeechSynthesisUtterance(text);voice.lang='en-US';voice.rate=.82;
  voice.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('No se pudo reproducir la voz. Revisa las voces en inglés del dispositivo.')};
  window.speechSynthesis.speak(voice);
}
function toggle(a,id){const pos=a.indexOf(id);if(pos===-1)a.push(id);else a.splice(pos,1)}
document.addEventListener('change',e=>{if(e.target.id==='showPassword')$('#groupKey').type=e.target.checked?'text':'password'});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;$('#list').innerHTML=rows()}});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target;
  if(!['profileForm','access'].includes(form.id))return;
  const submit=form.querySelector('[type="submit"]'),error=form.querySelector('.error');
  if(submit.disabled)return;
  const token=epoch;
  const label=submit.innerHTML;submit.disabled=true;submit.textContent='Abriendo…';error.textContent='';
  try{
    if(form.id==='access'){
      const target=groups.find(g=>g.clave===$('#groupKey').value.trim());
      if(!target)throw new Error('Revisa la contraseña del grupo, incluidas las mayúsculas y los números.');
      let found;
      try{found=await catalog(target)}catch{throw new Error('No se pudo abrir esta edición. Prueba la vista clásica al pie de la página.')}
      if(epoch===token&&form.isConnected)enter(found);
    }else if(form.id==='profileForm'){
      const create=form.dataset.new==='true',pass=$('#personal').value;
      if(create&&groups.some(g=>g.clave===pass.trim()))throw new Error('Elige una contraseña personal diferente a la de acceso del grupo.');
      if(create&&pass!==$('#again').value)throw new Error('Las contraseñas personales no coinciden.');
      const initial={...state,results:{},drafts:{}};
      const p=await Vault.open(group.id,$('#alias').value,pass,create,create?initial:blank());
      if(epoch!==token||!form.isConnected||!modal.open)return;
      profile=p;state=p.data;run=summary=null;saveError='';modal.close();
      if(current){
        lesson=Math.max(0,Math.min(state.positions?.[current.id]?.section||0,(current.guide?.sections.length||1)-1));
        state.recent=current.id;rememberPlace();
      }
      if(current)detail();else home();toast('Perfil abierto en este navegador.');
    }
  }catch(e){error.textContent=e.message}
  finally{submit.disabled=false;submit.innerHTML=label}
});
document.addEventListener('click',async e=>{
  const el=e.target.closest('button[data-act]');
  if(!el||el.disabled)return;
  const v=el.dataset.value,i=Number(v),a=el.dataset.act;
  if(a==='close'){modal.close();return}
  if(!group)return;
  switch(a){
    case 'route':if(group.sessions.some(s=>s.route))goLab('route');break;
    case 'mission':if(training())goLab('mission');break;
    case 'labExit':exitLab();break;
    case 'remedial':remediation();break;
    case 'exit':
      if(profile&&pending){toast('Guardando tu avance. Vuelve a intentar en un momento.');break}
      if(profile&&saveError){modalBox('Hay cambios sin guardar',`<div class="stack"><p>${esc(saveError)}</p>${btn('close','Volver','btn primary')}${btn('discard','Salir sin guardar los últimos cambios','textbtn danger')}</div>`);break}
      login();break;
    case 'discard':login();break;
    case 'home':home(!!current);break;
    case 'profile':releaseMedia();stopVoice();profileView(v==='create');break;
    case 'auth':profileView(v==='create');break;
    case 'signout':
      if(saveError||pending){modal.close();toast(saveError||'Guardando…');break}
      modal.close();epoch++;state=blank();profile=null;onlyStars=false;query=saveError='';view='lessons';home();toast('Perfil cerrado.');break;
    case 'myNotes':{
       const sessions=group.sessions.filter(s=>state.notes[s.id]);
       const entries=sessions.map(s=>'<article class="miss">'+btn('noteSource','Sesión '+s.n+icon('next'),'textbtn',s.n)+'<p class="nfNote">'+esc(state.notes[s.id])+'</p></article>').join('');
       modalBox('Mis apuntes','<div class="stack">'+(entries||'<p class="sub">Abre una sesión y pulsa «Añadir apuntes» para empezar.</p>')+(entries?btn('exportNotes','Descargar mis apuntes '+icon('down'),'btn outline'):'')+'</div>');break;
    }
    case 'noteSource':modal.close();openSession(i);notes();break;
    case 'exportNotes':{
       const lines=group.sessions.filter(s=>state.notes[s.id]).map(s=>'Sesión '+s.n+' · '+date(s)+'\n'+s.t+'\n'+state.notes[s.id]);
       const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([lines.join('\n\n')],{type:'text/plain;charset=utf-8'}));
       link.download='NorthFront-apuntes.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);break;
    }
    case 'stars':modal.close();onlyStars=true;query='';view='lessons';home();break;
    case 'result':modal.close();openSession(i,'exam');if(state.drafts[current.id])start(false);else if(state.results[current.id]?.last){summary=state.results[current.id].last;pane()}break;
    case 'view':view=v;onlyStars=false;query='';{home(true);$('.tools .nav').scrollIntoView({block:'start'});$('.tools .nav button.active').focus({preventScroll:true})}break;
    case 'clear':onlyStars=false;query='';view='lessons';home(true);break;
    case 'filter':onlyStars=!onlyStars;el.classList.toggle('active',onlyStars);el.setAttribute('aria-pressed',onlyStars);$('#list').innerHTML=rows();break;
    case 'star':{
      const id=group.sessions.find(s=>s.n===i).id;toggle(state.stars,id);record();
      const saved=state.stars.includes(id);
      el.classList.toggle('saved',saved);el.setAttribute('aria-pressed',saved);el.setAttribute('aria-label',(saved?'Quitar de guardadas':'Guardar')+' sesión '+i);
      if(onlyStars&&!current)$('#list').innerHTML=rows();
      toast(saved?(profile?'Sesión guardada.':'Guardada hasta salir. Crea tu perfil para conservarla.'):'Eliminada de guardadas.');break;
    }
    case 'session':openSession(i,view==='exams'?'exam':view==='books'?'books':null);break;
    case 'resume':resume(i);break;
    case 'book':openSession(i,'books');break;
    case 'tab':if(tab!==v){tab=v;rememberPlace();detail()}break;
    case 'sessionNext':openSession(i);break;
    case 'saveAgain':if(await record())toast('Cambios guardados.');break;
    case 'notes':notes();break;
    case 'saveNotes':{
      state.notes??={};
      const note=$('#notes').value.trim();
      if(note)state.notes[current.id]=note;else delete state.notes[current.id];
      modal.close();const button=$('[data-act="notes"]');
      if(button)button.innerHTML=icon('book')+(note?'Mis apuntes':'Añadir apuntes');
      if(!profile)toast('Apuntes temporales. Crea tu perfil antes de salir.');
      else if(await record())toast('Apuntes guardados en tu perfil.');
      break;
    }
    case 'done':{
      toggle(state.done,current.id);record();const on=state.done.includes(current.id);
      el.classList.toggle('active',on);el.setAttribute('aria-pressed',on);el.innerHTML=icon('check')+(on?'Sesión estudiada':'Marcar como estudiada');
      toast(!profile?'Avance temporal. Crea tu perfil para conservarlo.':on?'Sesión estudiada.':'Se quitó la marca.');break;
    }
    case 'play':$('#player'+i).innerHTML=iframe(current.parts[i].id,current.parts[i].name);break;
    case 'copy':{
      const link=drive(current.parts[i].id);
      try{await navigator.clipboard.writeText(link);toast('Liga copiada.')}
      catch{modalBox('Copiar liga',`<input readonly aria-label="Liga de Drive" id="copyText" value="${esc(link)}">`);$('#copyText').select()}
      break;
    }
    case 'read':{
      const target=$('#reader');target.hidden=!target.hidden;target.innerHTML=target.hidden?'':iframe(current.book,'Libro de estudio',true);el.innerHTML=icon('book')+(target.hidden?'Leer aquí':'Cerrar libro');break;
    }
    case 'slide':lesson=i;rememberPlace();pane();break;
    case 'listen':listen(i);break;
    case 'lookupGuest':checkGuest($('#examName').value.trim(),true);break;
    case 'start':start(false);break;
    case 'newDraft':modal.close();delete state.drafts[current.id];start(false);break;
    case 'jump':modal.close();run.pos=i;run.review=true;saveDraft();pane();break;
    case 'submitQuiz':modal.close();if(run&&!run.practice)finish();break;
    case 'checkAll':reviewBeforeSubmit();break;
    case 'practice':start(true);break;
    case 'pause':run=summary=null;pane();break;
    case 'review':summary=state.results[current.id].last;run=null;pane();break;
    case 'retry':start(true,summary.answers.filter(x=>x.answer!==current.quiz[x.index].key).map(x=>x.index));break;
    case 'previous':if(run.pos>0){run.pos--;saveDraft();pane()}break;
    case 'answer':{
      if(!run||run.checked)break;
      run.items[run.pos].answer=i;saveDraft();
      for(const button of document.querySelectorAll('.option')){
        button.classList.toggle('selected',button===el);button.setAttribute('aria-pressed',button===el);
      }
      $('[data-act="advance"]').disabled=false;break;
    }
    case 'advance':{
      if(!run||run.items[run.pos].answer===null)break;
      if(run.practice&&!run.checked){
        run.checked=true;pane(false);
        const correction=$('.feedbackBox');correction.tabIndex=-1;correction.focus({preventScroll:true});
        correction.scrollIntoView({block:'nearest'});break;
      }
      if(run.pos+1===run.items.length){if(run.practice)finish();else reviewBeforeSubmit();break}
      run.pos++;run.checked=false;saveDraft();pane();break;
    }
    case 'share':share();break;
  }
});
window.addEventListener('popstate',()=>{
  if(!group)return;
  if(modal.open)modal.close();
  if(liveLab)exitLab();else if(current)home(true);
});
window.addEventListener('beforeunload',e=>{
  if(profile&&(saveError||pending)){e.preventDefault();e.returnValue=''}
});
window.addEventListener('pageshow',e=>{if(e.persisted)login()});
window.addEventListener('pagehide',()=>{stopVoice();releaseMedia()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();releaseMedia()}});
// Activar solo con estilos y catálogo disponibles. El HTML de Muse queda intacto en el repo.
for(const old of document.querySelectorAll('head style')) old.disabled=true;
css.media='all';
document.documentElement.style.setProperty('--photo','url("'+photo+'")');
document.title='NorthFront · Área del alumno';
document.body.replaceChildren(...mount.children);
login();
})();
