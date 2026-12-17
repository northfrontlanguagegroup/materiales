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
window.NFRuta = function mount(element, {onFinish,onExit,speakLine,stopLine}) {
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
  function stop(){stopLine()}
  function speak(b){speakLine(b.dataset.line,b.dataset.slow==='1',b)}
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
window.NFRuta.map=drawing;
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
// Audio is served from this site. play() runs in the actual click handler,
// so an in-app Android browser needs no speech engine or autoplay permission.
const voiceIDs={
  "How heavy is your load?": "000",
  "The weight of the load is 78,000 pounds.": "001",
  "How long is your trailer?": "002",
  "My trailer is 53 feet long.": "003",
  "How many hours have you been driving today?": "004",
  "I have been driving for four hours.": "005",
  "How far is the nearest truck stop?": "006",
  "It is five miles away.": "007",
  "Can I see your CDL and your medical card?": "008",
  "Here are both documents.": "009",
  "Where did you load?": "010",
  "I loaded in Laredo.": "011",
  "What is your nationality?": "012",
  "My nationality is Mexican.": "013",
  "What do you do?": "014",
  "I am a driver.": "015",
  "Are you driving right now?": "016",
  "No, I am not driving right now.": "017",
  "Do you need glasses?": "018",
  "No, I don't need glasses.": "019",
  "Have you been in a driving accident?": "020",
  "No, I haven't.": "021",
  "How many driving hours do you have left?": "022",
  "I have four hours left.": "023",
  "No, I don’t need glasses.": "024",
  "Where are you from?": "025",
  "I am from Mexico.": "026",
  "Where are you coming from?": "027",
  "I am coming from Laredo.": "028",
  "Where are you going to?": "029",
  "I am going to Dallas.": "030",
  "Do you have the seal?": "031",
  "No, I don't have the seal.": "032",
  "Can you sleep?": "033",
  "No, I cannot sleep.": "034",
  "How many hours have you driven today?": "035",
  "I have driven four hours today.": "036",
  "Water": "037",
  "How much water?": "038",
  "Bottles of water": "039",
  "How many bottles of water?": "040",
  "Time": "041",
  "How much time?": "042",
  "Minutes": "043",
  "How many minutes?": "044",
  "Do you have medical insurance?": "045",
  "Yes, I have medical insurance.": "046",
  "What do you say when someone sneezes?": "047",
  "Bless you!": "048",
  "What is the plural of tooth?": "049",
  "The plural of tooth is teeth.": "050",
  "Where is your forearm?": "051",
  "Between my elbow and my hand.": "052",
  "What do you call the money you pay for insurance?": "053",
  "The premium.": "054",
  "Where is your medical card?": "055",
  "It is in my wallet.": "056",
  "What do you call the part of your arm between your elbow and your hand?": "057",
  "It is called the forearm.": "058",
  "The weight of the load is 15 tons.": "059",
  "How long have you been a driver?": "060",
  "I have been a driver for four years.": "061",
  "When did you weigh your load?": "062",
  "I weighed it two hours ago.": "063",
  "How long have you been waiting?": "064",
  "I have been waiting for an hour.": "065",
  "When did you start driving?": "066",
  "I started four years ago.": "067",
  "When did you get married?": "068",
  "I got married 15 years ago.": "069",
  "The seal": "070",
  "I don’t have the seal.": "071",
  "Sleep": "072",
  "I don’t sleep eight hours.": "073",
  "Trailers": "074",
  "Trailers shouldn’t stay in this area.": "075",
  "Permission": "076",
  "I may not leave the area.": "077",
  "Where are you from? I am from Mexico.": "078",
  "Where are you coming from? I am coming from Laredo.": "079",
  "Where are you going to? I am going to Dallas.": "080",
  "How much sand?": "081",
  "How much rice?": "082",
  "How much paper is on this load?": "083",
  "How much money?": "084",
  "How many dollars?": "085",
  "How many pesos?": "086",
  "How many bills?": "087",
  "What would you do if you could not find the correct warehouse to deliver your load?": "088",
  "I would call my dispatcher.": "089",
  "How many hours do you have left on your clock?": "090",
  "I have five hours left.": "091",
  "How far is the nearest gas station?": "092",
  "It is ten miles away.": "093",
  "Which gas station is closer, the one on the left or the one on the right?": "094",
  "The one on the right is closer than the one on the left.": "095",
  "How would you ask me to speak more slowly?": "096",
  "Could you speak more slowly, please?": "097",
  "What is the name of this sign?": "098",
  "It is a right turn sign.": "099",
  "What does this sign mean?": "100",
  "This sign means that passing is not permitted.": "101",
  "What kind of sign is this?": "102",
  "It is a warning sign.": "103",
  "What would you do if you saw this sign?": "104",
  "I would not enter this road.": "105",
  "What does this sign tell you about the road ahead?": "106",
  "This sign means that there is a stop sign ahead.": "107",
  "How long is your trailer, and how heavy is your load?": "108",
  "My trailer is 53 feet long, and my load weighs 78,000 pounds.": "109",
  "Please pull into the inspection bay.": "110",
  "I will pull into the inspection bay.": "111",
  "Your mudflap is missing. What will you do?": "112",
  "I will get it replaced right away.": "113",
  "How many hours until your appointment?": "114",
  "My appointment is in seven hours.": "115",
  "Your brakes are out of adjustment. What will you do?": "116",
  "I will get them fixed right away.": "117"
};
let channel=null;
function stopVoice(){
  const prev=channel;channel=null;
  if(!prev)return;
  prev.player.pause();
  prev.button?.classList.remove('voicePlaying');
  prev.button?.removeAttribute('aria-busy');
  prev.player.removeAttribute('src');prev.player.load();
}
function speaker(text,slow=false,button=null){
  stopVoice();
  const clip=voiceIDs[text];
  if(!clip){toast('No se encontró esta frase. Vuelve a abrir el aula.');return}
  const src='./portal/audio/'+clip+'.mp3?v=2';
  const player=new Audio();
  const owner=channel={player,button};
  let fallbackShown=false;
  const fail=()=>{
    if(channel!==owner||fallbackShown)return;
    fallbackShown=true;
    stopVoice();
    const en=group?.id==='av';
    const playText=en?'Try the player or open the MP3 directly.':'Prueba el reproductor o abre el MP3 directamente.';
    modalBox(en?'Listen':'Escuchar',`<div class="stack"><strong lang="en">${esc(text)}</strong><p class="sub">${playText}</p><audio controls playsinline preload="auto" style="width:100%" src="${src}"></audio>${external(src,en?'Open MP3':'Abrir MP3','outline')}</div>`);
    const control=modal.querySelector('audio');
    if(control){
      control.playbackRate=slow ? .76 : 1;
      modal.addEventListener('close',()=>{control.pause();control.removeAttribute('src');control.load()},{once:true});
    }
  };
  player.preload='auto';player.setAttribute('playsinline','');
  player.addEventListener('error',fail,{once:true});
  player.onended=()=>{if(channel===owner)stopVoice()};
  player.onplaying=()=>{if(channel===owner)button?.removeAttribute('aria-busy')};
  button?.classList.add('voicePlaying');button?.setAttribute('aria-busy','true');
  player.src=src;
  player.defaultPlaybackRate=player.playbackRate=slow ? .76 : 1;
  player.preservesPitch=true;
  try{player.play()?.catch(fail)}catch{fail()}
}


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
const roads={
  "g2": {
    "title": "Punto de inspección",
    "stops": [
      [
        "What is your nationality?",
        "My nationality is Mexican.",
        "I am from Dallas.",
        "I am a driver.",
        "Te preguntan por nacionalidad, no por la ciudad ni el oficio."
      ],
      [
        "What do you do?",
        "I am a driver.",
        "I am from Mexico.",
        "I am in Texas.",
        "Se trata de tu oficio. «Driver» es la persona que maneja."
      ],
      [
        "Are you driving right now?",
        "No, I am not driving right now.",
        "No, I don't drive yesterday.",
        "I drive tomorrow.",
        "Estás estacionado. Responde a «are you» con «I am not»."
      ],
      [
        "Do you need glasses?",
        "No, I don't need glasses.",
        "No, I am not need glasses.",
        "No, I doesn't need glasses.",
        "En este ejemplo no usas lentes. Con «I» usa «don’t» seguido del verbo base."
      ],
      [
        "Have you been in a driving accident?",
        "No, I haven't.",
        "No, I am not.",
        "No, I wasn't.",
        "Responde con el mismo auxiliar. La pregunta empieza con «have»."
      ],
      [
        "How many driving hours do you have left?",
        "I have four hours left.",
        "I drove four hours ago.",
        "I am four hours away.",
        "En el ejemplo quedan cuatro horas. «Left» indica lo que queda."
      ]
    ]
  },
  "g3": {
    "title": "Carga y medidas",
    "stops": [
      [
        "How heavy is your load?",
        "The weight of the load is 78,000 pounds.",
        "My trailer is 53 feet long.",
        "I have four hours left.",
        "«How heavy» pide el peso. Aquí se expresa en libras."
      ],
      [
        "How long is your trailer?",
        "My trailer is 53 feet long.",
        "My trailer has 53 feet long.",
        "My trailer is 53 pounds.",
        "Para la medida usa «is» y cierra con «long»."
      ],
      [
        "How many hours have you been driving today?",
        "I have been driving for four hours.",
        "I have four hours left.",
        "Four miles away.",
        "Pregunta por la duración hasta ahora. Usa «for» con el periodo."
      ],
      [
        "How far is the nearest truck stop?",
        "It is five miles away.",
        "It is five feet tall.",
        "I have five hours left.",
        "«How far» pregunta por distancia. Escucha «miles away»."
      ],
      [
        "Can I see your CDL and your medical card?",
        "Here are both documents.",
        "Here is my spare tire.",
        "My trailer is 53 feet long.",
        "El oficial pide dos documentos. «Both» significa ambos."
      ],
      [
        "Where did you load?",
        "I loaded in Laredo.",
        "I loaded four hours ago.",
        "I loaded paper rolls.",
        "«Where» pide un lugar. «When» pediría el momento."
      ]
    ]
  },
  "g4": {
    "title": "Origen y destino",
    "stops": [
      [
        "Where are you from?",
        "I am from Mexico.",
        "I am going to Dallas.",
        "I am coming from Laredo.",
        "«From» indica el origen."
      ],
      [
        "Where are you coming from?",
        "I am coming from Laredo.",
        "I am from Mexico.",
        "I am going to Dallas.",
        "«Coming from» indica de dónde vienes."
      ],
      [
        "Where are you going to?",
        "I am going to Dallas.",
        "I am coming from Laredo.",
        "I am from Mexico.",
        "«Going to» indica hacia dónde vas."
      ],
      [
        "Do you have the seal?",
        "No, I don't have the seal.",
        "No, I am not have the seal.",
        "No, I doesn't have the seal.",
        "«Do» es el auxiliar y «have» es el verbo."
      ],
      [
        "Can you sleep?",
        "No, I cannot sleep.",
        "No, I am not sleep.",
        "No, I cannot sleeping.",
        "Para negar «can» usa «cannot» y después el verbo base."
      ],
      [
        "How many hours have you driven today?",
        "I have driven four hours today.",
        "I have four hours left.",
        "I drive tomorrow.",
        "«Have driven» expresa cuánto has manejado. «Left» sería lo que queda."
      ]
    ]
  },
  "av": {
    "title": "On the road",
    "stops": [
      [
        "Do you have medical insurance?",
        "Yes, I have medical insurance.",
        "Yes, I am medical insurance.",
        "I work in a warehouse.",
        "The question asks about coverage. Use “have” in your reply."
      ],
      [
        "What do you say when someone sneezes?",
        "Bless you!",
        "Bless your!",
        "Bless yours!",
        "Use the object pronoun “you”."
      ],
      [
        "What is the plural of tooth?",
        "The plural of tooth is teeth.",
        "The plural is tooths.",
        "The plural is teeths.",
        "The vowel changes. Do not add an extra ending."
      ],
      [
        "Where is your forearm?",
        "Between my elbow and my hand.",
        "Above my eyebrows.",
        "Between my ankle and my knee.",
        "Forearm and forehead are different parts of the body."
      ],
      [
        "What do you call the money you pay for insurance?",
        "The premium.",
        "The receipt.",
        "The salary.",
        "The premium is the payment for coverage."
      ],
      [
        "Where is your medical card?",
        "It is in my wallet.",
        "It is still valid.",
        "It is my medical card.",
        "“Where” asks for location. Answer with a place."
      ]
    ]
  },
  "individual": {
    "title": "Carga y experiencia",
    "stops": [
      [
        "How heavy is your load?",
        "The weight of the load is 15 tons.",
        "I have been driving for four years.",
        "I am going to Dallas.",
        "«Weight» significa peso. Identifica las toneladas."
      ],
      [
        "How long have you been a driver?",
        "I have been a driver for four years.",
        "I am a driver since four years.",
        "I have been a driver ago.",
        "«For» introduce la duración."
      ],
      [
        "When did you weigh your load?",
        "I weighed it two hours ago.",
        "It weighs 15 tons.",
        "I have two hours left.",
        "«When» pregunta cuándo ocurrió. «Ago» se coloca al final."
      ],
      [
        "Where did you load?",
        "I loaded in Laredo.",
        "I loaded two hours ago.",
        "I loaded 15 tons.",
        "«Where» pide el lugar."
      ],
      [
        "How long have you been waiting?",
        "I have been waiting for an hour.",
        "I wait since an hour.",
        "I waited for tomorrow.",
        "«Have been waiting» indica que has estado esperando."
      ],
      [
        "When did you start driving?",
        "I started four years ago.",
        "I started for four years.",
        "I started since four years.",
        "Usa «ago» con el evento que empezó en el pasado."
      ]
    ]
  }
};
function routeKey(){return Object.prototype.hasOwnProperty.call(roads,group.id)?group.id:'individual'}
function roadTrip(){
 const key=routeKey(), en=key==='av', say=(es,eng)=>en?eng:es;
 const lab=$('#lab'), game=roads[key], cards=game.stops;
 const cues=({
  g2:['Nacionalidad mexicana','Operador de tráiler','Estás estacionado','En este caso no usas lentes','Sin accidentes previos','Quedan cuatro horas'],
  g3:['Peso de carga · 78,000 lb','Longitud de caja · 53 pies','Manejo de hoy · 4 horas','Parada a 5 millas','Entrega los dos documentos','Cargaste en Laredo'],
  g4:['México','Salida en Laredo','Entrega en Dallas','No tienes el sello','No puedes dormir','Manejaste cuatro horas'],
  av:['Your policy is active','A coworker sneezes','Give the plural form','Point to the right place','Name the payment','Your card is in your wallet'],
  individual:['Carga de 15 toneladas','Cuatro años de experiencia','Hace dos horas','Cargaste en Laredo','Una hora de espera','Empezaste hace cuatro años']
 })[key];
 const sheet=({g2:['Conductor','México','4 h'],g3:['78,000 lb','53 ft','4 h'],g4:['México','Laredo','Dallas'],av:['Wallet','Active','Texas'],individual:['15 t','4 años','1 h']})[key];
 const headings=({g2:['Oficio','País','Restantes'],g3:['Peso','Largo','Manejo'],g4:['Origen','Salida','Destino'],av:['Card','Insurance','State'],individual:['Carga','Experiencia','Espera']})[key];
 const draw=window.NFRuta.map;
 let round=0,won=0,first=0,done=false,queue=[0,1,2,3,4,5],phase='select',stamp=0;
 const button=(a,v,k='nfr-play')=>`<button type="button" data-trip="${a}" class="${k}">${v}</button>`;
 const sound=(a,label)=>button(a,icon('speaker')+label);
 lab.innerHTML=`<section class="nfr newroad"><div class="nfr-head">${button('back',icon('back')+say('Volver','Back'),'textbtn')}<span>${esc(group.nombre)} · ${esc(game.title)}</span></div>
  <h1>${say('En ruta con el oficial','On the road')}</h1><p class="sub">${say('Practica solo con el camión estacionado.','Practice only while parked.')}</p>
  <div class="nfr-board"><div class="nfr-view"><div class="nfr-map">${draw}
    <div class="nfr-marks"><span class="nfr-pin">${say('México','Mexico')}</span><span class="nfr-pin">Laredo</span><span class="nfr-pin">Dallas</span></div></div>
    <div class="nfr-key">${sheet.map((x,i)=>`<div><small>${headings[i]}</small><b>${x}</b></div>`).join('')}</div>
    <div class="nfr-meter"></div></div><div class="nfr-talk"></div></div></section>`;
 const talk=lab.querySelector('.nfr-talk'),road=lab.querySelector('#nfr-road');
 const total=road.getTotalLength();
 let length=0;
 function drive(){
   const start=performance.now(),from=length,to=total*won/6,token=++stamp;
   const tick=now=>{
    if(token!==stamp||!lab.isConnected)return;
    const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.min(1,Math.max(0,(now-start)/800));
    length=from+(to-from)*t*t*(3-2*t);
    const p=road.getPointAtLength(length);
    lab.querySelector('#nfr-truck').setAttribute('transform',`translate(${p.x} ${p.y})`);
    lab.querySelector('#nfr-trail').setAttribute('stroke-dasharray',`${length} ${total+1}`);
    if(t<1)requestAnimationFrame(tick);
   };
   tick(start);
   lab.querySelector('.nfr-meter').innerHTML=`<span>${say('Tramos completados','Stops completed')}<b>${won} / 6</b></span><progress aria-label="${say('Tramos','Stops')}" value="${won}" max="6"></progress>`;
 }
 function focus(){
   const t=talk.querySelector('h2');if(t){t.tabIndex=-1;t.focus({preventScroll:true})}
   if(talk.getBoundingClientRect().bottom>innerHeight||talk.getBoundingClientRect().top<0)talk.scrollIntoView({block:'nearest'});
 }
 function present(){
   const i=queue[round],r=cards[i];phase='select';
   talk.innerHTML=`<div class="nfr-kicker">${round>=6?say('Repaso','Retry'):say('Parada ','Stop ')+(round+1)+' / 6'}</div>
   <h2 lang="en">${esc(r[0])}</h2>
   <div class="nfr-voice">${sound('q',say('Escuchar','Listen'))}${button('slow',say('Lento','Slower'))}</div>
   <p class="loadCue">${esc(cues[i])}</p>
   ${shuffle([1,2,3]).map((v,j)=>button('pick'+v,`<i>${'ABC'[j]}</i><span lang="en">${esc(r[v])}</span>`,'nfr-answer')).join('')}`;
   if(round)focus();
 }
 function solve(ok){
   const i=queue[round],r=cards[i];phase='result';
   if(ok){won++;if(round<6)first++;drive()}else queue.push(i);
   talk.innerHTML=`<div class="nfr-kicker">${ok?say('Respuesta correcta','Correct'):say('La repetirás al final','Try again at the end')}</div><h2 lang="en">${esc(r[0])}</h2>
    <div class="nfr-reply"><strong lang="en">${esc(r[1])}</strong><div class="nfr-voice">${sound('a',say('Oír respuesta','Listen'))}${button('aslow',say('Lento','Slower'))}</div></div>
    <p>${esc(r[4])}</p>${button('next',round+1===queue.length?say('Ver resultado','Results'):say('Continuar','Continue')+icon('next'),'nfr-next')}`;
   focus();
 }
 function finish(){
   phase='finish';
   state.routeScore=Math.max(state.routeScore||0,first);record();
   talk.innerHTML=`<div class="nfr-kicker">${say('Entrega completada','Delivery complete')}</div><h2>${say('Llegaste a Dallas','You made it to Dallas')}</h2><p>${say('Al primer intento','First attempt')} · ${first}/6<br>${say('Mejor vuelta','Personal best')} · ${state.routeScore}/6</p>
    ${button('again',say('Otra vuelta','Drive again'),'nfr-next')}${button('career',say('Ir a Modo carrera','Career mode'),'nfr-play')}${button('back',say('Volver al aula','Return to class'),'textbtn')}`;
   focus();
 }
 lab.onclick=e=>{
   const b=e.target.closest('[data-trip]');if(!b||!lab.contains(b))return;
   const a=b.dataset.trip;stopVoice();
   if(a==='back')return exitLab();
   if(a==='career')return goLab('career');
   if(a==='again'){queue=shuffle([0,1,2,3,4,5]);first=won=round=0;drive();present();focus();return}
   if(a==='next'&&phase==='result'){if(++round===queue.length)finish();else present();return}
   if(/^pick[123]$/.test(a)&&phase==='select')return solve(a==='pick1');
   if(['q','slow','a','aslow'].includes(a))speaker(cards[queue[round]][a[0]==='a'?1:0],a.includes('slow'),b);
 };
 drive();present();
}


function g3Sign(id){
  const red='#d31729';
  const plate='<g transform="rotate(45 80 80)"><rect x="23" y="23" width="114" height="114" rx="7" fill="#ffcc0a" stroke="#dfa200" stroke-width=".5"/><rect x="27.5" y="27.5" width="105" height="105" rx="4" fill="none" stroke="#101010" stroke-width="3.5"/></g>';
  // Small path alphabet keeps the sign legends independent of device fonts.
  const letters={
    D:'M0 0H7Q14 0 14 8V12Q14 20 7 20H0ZM4 3.6V16.4H7Q10 16.4 10 12V8Q10 3.6 7 3.6Z',
    O:'M0 7Q0 0 7 0T14 7V13Q14 20 7 20T0 13ZM4 7V13Q4 16.4 7 16.4T10 13V7Q10 3.6 7 3.6T4 7Z',
    N:'M0 0H4L10 12V0H14V20H10L4 8V20H0Z',
    T:'M0 0H14V3.6H9V20H5V3.6H0Z',
    P:'M0 0H8C16 0 16 12 8 12H4V20H0ZM4 3.6V8.4H7.5C10.8 8.4 10.8 3.6 7.5 3.6Z',
    A:'M-1 20L5 0H9L15 20H11L9.8 16H4.2L3 20ZM5 12.5H9L7 5Z',
    S:'M13.6 4L10.3 5.7C8.6 2.2 4.2 3.2 4.2 5.4C4.2 8.5 14 7.3 14 13.9C14 21.5 2.3 22.3 0 15.4L3.6 13.9C5.1 17.9 10 16.9 10 14.3C10 11 0.3 12.6 0.3 5.6C0.3 -1.2 10.6 -2.2 13.6 4Z',
    E:'M1 0H14V3.6H5V8H12V11.6H5V16.4H14V20H1Z',
    R:'M0 0H8C15 0 16 9 10 11.7L14.5 20H10L6 12H4V20H0ZM4 3.6V8.4H7.5C11 8.4 11 3.6 7.5 3.6Z'
  };
  function legend(text,y,width,height){
    let x=0,d='';
    for(const char of text){
      if(char===' '){x+=8;continue}
      d+='<path transform="translate('+x+')" d="'+letters[char]+'"/>';
      x+=17;
    }
    return `<g fill-rule="evenodd" transform="translate(${80-width/2} ${y}) scale(${width/(x-3)} ${height/20})">${d}</g>`;
  }
  let label,art;
  switch(id){
    case 'right':
      label='Rombo amarillo con una flecha negra que sube y forma un ángulo recto hacia la derecha.';
      art=plate+'<path d="M52 116V62H88V49L128 72 88 95V82H72V116Z"/>';
      break;
    case 'pass':
      label='Rectángulo blanco de borde negro con las palabras DO NOT PASS.';
      art='<rect x="20" y="5" width="120" height="150" rx="9" fill="white" stroke="#a9afb2"/><rect x="25" y="10" width="110" height="140" rx="5" fill="none" stroke="black" stroke-width="4"/>'+legend('DO',24,47,29)+legend('NOT',65,68,29)+legend('PASS',106,87,29);
      break;
    case 'entry':
      label='Cuadrado blanco con un círculo rojo, una franja horizontal blanca y las palabras DO NOT ENTER.';
      art=`<rect x="6" y="6" width="148" height="148" rx="9" fill="white" stroke="#b8bdc0"/><circle cx="80" cy="80" r="71" fill="${red}"/><g fill="white"><rect x="23" y="69" width="114" height="22"/>${legend('DO NOT',39,97,21)}${legend('ENTER',100,96,21)}</g>`;
      break;
    case 'ahead':
      label='Rombo amarillo con una flecha negra hacia arriba encima de un octágono rojo.';
      art=plate+`<path d="M80 22 60 55 73 50V68H87V50L100 55Z"/><path fill="${red}" d="M69 75H91L107 91V113L91 129H69L53 113V91Z"/>`;
      break;
    case 'deer':
      label='Rombo amarillo con la silueta negra de un venado con astas en pleno salto.';
      art=plate+`<path d="M43 59 51 53Q53 47 61 48Q65 43 75 45Q71 51 64 52Q68 60 78 61C89 62 98 67 108 67Q115 61 122 63Q120 68 113 71Q117 76 113 84L111 91 118 93Q119 95 116 97L107 106 102 114 98 117 99 111 104 104 109 97 101 94 95 87Q86 83 78 83Q70 84 65 76L57 59 52 59 45 63 42 62Z"/>
      <path d="M72 75 52 71 43 75 32 80 26 80 30 76 41 72 51 66 71 68ZM77 80 57 80 49 90 42 94 45 88 54 76 68 74ZM95 86 104 93 90 104 84 120 79 125 80 118 86 102 95 93 90 84Z"/>
      <path fill="none" stroke="black" stroke-width="2.5" stroke-linecap="round" d="M58 49Q58 43 68 40T86 28M65 42Q60 39 60 35M72 39Q66 35 67 29M78 36Q74 31 75 24M81 34Q87 35 92 31M58 49Q55 42 50 42M57 46 55 39"/>`;
      break;
    default:return '';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" viewBox="0 0 160 160" width="100%" height="100%" fill="#080808">${art}</svg>`;
}

// This group's sessions 55–68 use a two-part drill. First interpret the officer,
// then produce a response. Only card references and scores enter local progress.
const g3Cards=[
["How many hours do you have left on your clock?","I have|five hours|left.","been driving","Horas disponibles","Tiempo hasta la cita","Tiempo ya manejado","En esta pregunta, left es lo que te queda. Para lo que ya llevas manejando escucharías have you been driving.","log",67],
["How far is the nearest gas station?","It is|ten miles|away.","ten feet","Distancia a la más cercana","Tiempo a la más cercana","Distancia a la más lejana","How far pide distancia. Nearest señala la más cercana de todas. Cierra con away.","gas",67],
["How many hours have you been driving today?","I have|been driving|for|four hours.","since","Tiempo que llevas manejando","Horas disponibles","Tiempo hasta la cita","Have been driving conecta el inicio con ahora. For introduce un periodo y since señala el inicio.","log",68],
["Which gas station is closer, the one on the left or the one on the right?","The one on the right|is closer|than|the one on the left.","the closest","Comparar las dos estaciones","Dar la distancia exacta","Elegir la más lejana","Compara dos con closer than. A la derecha tienes diez millas y a la izquierda, dieciocho.","gas",65],
["How would you ask me to speak more slowly?","Could you|speak|more slowly,|please?","to speak","Pedir que hable más despacio","Pedir que repita una cifra","Explicar por qué se detuvo","Could you abre la petición. Después de could va el verbo sin to. More slowly modifica speak.","radio",66],
["What is the name of this sign?","It is|a right turn|sign.","turn right","Nombrar la señal","Dar una orden","Explicar tu próxima acción","Right turn nombra el giro. Turn right es la instrucción. Fíjate en el orden.","right",68],
["What does this sign mean?","This sign|means that|passing|is not permitted.","is permitted.","Explicar la prohibición","Nombrar la categoría","Decir qué hiciste ayer","La pregunta pide el significado. Empieza con This sign means that y agrega la idea completa.","pass",64],
["What kind of sign is this?","It is|a warning|sign.","a regulatory","Identificar la categoría","Describir lo que harás","Traducir el nombre","Kind pide la categoría. Deer crossing es el nombre y warning es el tipo.","deer",64],
["What would you do if you saw this sign?","I would|not enter|this road.","not entering","Explicar qué harías","Decir qué hiciste","Nombrar el señalamiento","Would convierte enter en entraría. Con not dices que no entrarías. El verbo se queda en su forma base.","entry",59],
["What does this sign tell you about the road ahead?","This sign|means that|there is|a stop sign ahead.","there are","Explicar qué hay más adelante","Indicar qué quedó atrás","Nombrar el tipo de señal","Ahead indica más adelante. Hay una sola señal, así que usa there is. La señal de advertencia y el alto son distintos.","ahead",62],
["How long is your trailer, and how heavy is your load?","My trailer is|53 feet long,|and my load weighs|78,000 pounds.","78,000 feet long,","Primero largo y luego peso","Primero peso y luego largo","Duración del viaje y peso","How long con trailer pide longitud. How heavy pide peso. Contesta en el mismo orden y cuida las unidades.","load",68],
["Please pull into the inspection bay.","I will|pull into|the inspection bay.","pull over on","Entrar al área de inspección","Orillarte en la carretera","Salir del área de inspección","Pull into indica entrar a un lugar. Pull over indica orillarse. Aquí confirmas la instrucción con I will.","bay",68],
["Your mudflap is missing. What will you do?","I will|get it|replaced|right away.","replace","Explicar qué harás por la lodera faltante","Agotaste tus horas","Faltan documentos","Missing describe una pieza ausente. Get it replaced comunica que vas a hacer que la reemplacen.","bay",68],
["How many hours until your appointment?","My appointment|is in|seven hours.","was","Tiempo para la cita","Tiempo que llevas manejando","Horas disponibles","Until apunta al momento pendiente. In seven hours significa dentro de siete horas, aunque solo queden cinco de manejo.","log",67],
["Your brakes are out of adjustment. What will you do?","I will|get them|fixed|right away.","get their","Explicar qué harás por los frenos","Responder por la carga","Responder por una pieza faltante","Brakes está en plural. Retoma esa palabra con them. Get them fixed expresa que harás que los reparen.","bay",68]
];
const g3Legs=['Bitácora','Señalamientos','Inspección'];
function g3Reference(key){
 const facts={
  log:[['Manejo','4 h'],['Quedan','5 h'],['Cita en','7 h']],
  gas:[['Izquierda','18 mi'],['Derecha','10 mi']],
  load:[['Caja','53 ft'],['Carga','78,000 lb']],
  bay:[['Ubicación','Área de inspección'],['Unidad','NF 35']],
  radio:[['Enlace','Radio del oficial'],['Canal','35']]
 }[key];
 if(!facts)return `<div class="g3sign">${g3Sign(key)}<span><b>Señal en carretera</b><br>Escucha qué te pide el oficial.</span></div>`;
 return `<div class="g3ref">${facts.map(([a,b])=>`<span>${a}<strong>${b}</strong></span>`).join('')}</div>`;
}
function g3Trip(){
 const lab=$('#lab'),button=(a,v,cls='nfr-play',attributes='')=>`<button type="button" data-trip="${a}" class="${cls}" ${attributes}>${v}</button>`;
 const from=i=>i*5;
 const fresh=i=>({queue:[0,1,2,3,4].map(n=>n+from(i)),miss:[],read:[],done:0});
 const init=()=>({leg:0,rounds:g3Legs.map((_,i)=>fresh(i)),best:[null,null,null]});
 const validScore=n=>Number.isInteger(n)&&n>=0&&n<=5;
 function valid(obj){
  return obj&&[0,1,2].includes(obj.leg)&&Array.isArray(obj.rounds)&&obj.rounds.length===3&&
    Array.isArray(obj.best)&&obj.best.length===3&&obj.best.every(v=>v===null||validScore(v))&&
    obj.rounds.every((r,i)=>r&&validScore(r.done)&&[r.miss,r.read,r.queue].every(a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(x=>Number.isInteger(x)&&x>=from(i)&&x<from(i+1)))&&r.done+r.queue.length===5);
 }
 const progress=state.g3Trip=valid(state.g3Trip)?state.g3Trip:init();
 const round=()=>progress.rounds[progress.leg];
 let row,index,phase,answered,meaning,tiles,picks,showText,alreadyMissed,stamp=0,distance=0;
 const label=i=>progress.best[i]===null?roundCount(i)+' / 5':'Mejor '+progress.best[i]+'/5';
 const roundCount=i=>progress.rounds[i].done;
 lab.innerHTML=`<section class="nfr dispatch">
  <div class="nfr-head">${button('back',icon('back')+'Volver','textbtn')}<span>Grupo 3 · Práctica DOT</span></div>
  <h1>En ruta con el oficial</h1><p class="sub">Practica con el camión estacionado. Elige un tramo.</p>
  <div class="g3legs"></div>
  <div class="nfr-board">
   <div class="nfr-view">
    <div class="nfr-map">${window.NFRuta.map}<div class="nfr-marks"><span class="nfr-pin">México</span><span class="nfr-pin">Laredo</span><span class="nfr-pin">Dallas</span></div></div>
    <div class="nfr-meter"></div>
   </div>
   <div class="nfr-talk"></div>
  </div>
 </section>`;
 const get=q=>lab.querySelector(q),talk=get('.nfr-talk'),road=get('#nfr-road');
 function drive(){
  const done=progress.rounds.reduce((n,r)=>n+r.done,0);
  get('.g3legs').innerHTML=g3Legs.map((v,i)=>button('leg'+i,`<span>0${i+1} · ${label(i)}</span>${v}`,'g3leg','aria-pressed="'+(progress.leg===i)+'"')).join('');
  get('.nfr-meter').innerHTML=`<span>Laredo → Dallas <b>${done} de 15</b></span><progress aria-label="Paradas resueltas" value="${done}" max="15"></progress>`;
  const token=++stamp,total=road.getTotalLength(),start=performance.now(),prev=distance,target=total*done/15;
  function tick(now){
   if(token!==stamp||!lab.isConnected)return;
   const t=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,Math.max(0,(now-start)/770));
   distance=prev+(target-prev)*t*t*(3-2*t);
   const p=road.getPointAtLength(distance);
   get('#nfr-truck').setAttribute('transform',`translate(${p.x} ${p.y})`);
   get('#nfr-trail').setAttribute('stroke-dasharray',distance+' '+(total+1));
   if(t<1)requestAnimationFrame(tick);
  }
  tick(start);
 }
 function focus(){
  const h=talk.querySelector('h2');
  if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
  if(talk.getBoundingClientRect().bottom>innerHeight||talk.getBoundingClientRect().top<0)talk.scrollIntoView({block:'start'});
 }
 const full=()=>row[1].replaceAll('|',' ');
 const sounds=(a,txt)=>`<div class="nfr-voice">${button(a,icon('speaker')+txt)}${button(a+'slow','Lento')}</div>`;
 const presentQuestion=()=>`<div class="g3transcript" lang="en">${esc(row[0])}</div>`;
 function present(auto=true){
  const r=round();drive();
  if(!r.queue.length){finish();return}
  index=r.queue[0];row=g3Cards[index];
  phase='listen';answered=false;showText=false;alreadyMissed=r.miss.includes(index);
  const caption=alreadyMissed?'Repaso':g3Legs[progress.leg]+' · '+(6-r.queue.filter(n=>!r.miss.includes(n)).length)+' / 5';
  talk.innerHTML=`<div class="nfr-kicker">${caption}</div>
    ${g3Reference(row[7])}
    <h2>¿Qué entendiste?</h2>
    <p>Escucha al oficial y dilo con tus palabras.</p>
    <div class="g3sound">${sounds('q','Escuchar')}${button('text','Ver frase','g3link')}</div>
    <div class="g3intents" hidden></div>${button('options','Ya lo dije · Ver opciones','nfr-next')}`;
  if(auto)focus();
 }
 function options(){
  const target=get('.g3intents');
  target.hidden=false;
  target.innerHTML=shuffle([0,1,2]).map((x,i)=>button('intent'+x,`<i>${'ABC'[i]}</i>${esc(row[3+x])}`,'nfr-answer')).join('');
  get('[data-trip=options]').remove();focus();
 }
 function assemble(){
  phase='build';
  picks=[];tiles=shuffle([...row[1].split('|'),row[2]]);
  talk.innerHTML=`<div class="nfr-kicker">Ahora contesta en inglés</div>
    ${g3Reference(row[7])}<h2>${esc(row[3])}</h2>
    ${showText?presentQuestion():''}${sounds('q','Repetir')}
    <p>Di la respuesta y ordénala. Sobra una pieza.</p>
    <div class="g3built" aria-live="polite"></div><div class="g3tiles"></div>${button('check','Comprobar','nfr-next')}`;
  drawTiles();focus();
 }
 function drawTiles(){
  get('.g3built').innerHTML=picks.map((n,i)=>button('drop'+i,esc(tiles[n]),'g3piece','lang="en" aria-label="Quitar '+esc(tiles[n])+'"')).join('')||'<span>Tu respuesta</span>';
  get('.g3tiles').innerHTML=tiles.map((t,n)=>button('add'+n,esc(t),'g3piece','lang="en"'+(picks.includes(n)||picks.length>=tiles.length-1?' disabled':''))).join('');
  get('[data-trip=check]').disabled=picks.length!==tiles.length-1;
 }
 function result(ok){
  if(answered)return;
  answered=true;
  const r=round();
  if(ok)r.done++;
  else{if(!r.miss.includes(index))r.miss.push(index);r.queue.push(index)}
  r.queue.shift();
  if(!r.queue.length){
    const score=5-r.miss.length;
    progress.best[progress.leg]=Math.max(score,progress.best[progress.leg]||0);
  }
  record();drive();
  const attempted=phase==='listen'?row[3+meaning]:picks.map(n=>tiles[n]).join(' ');
  const final=!r.queue.length;
  phase='result';
  talk.innerHTML=`<div class="nfr-kicker">${ok?(alreadyMissed?'Corregido':'Parada superada'):'Vuelve en el repaso'}</div>
   <h2 lang="en">${esc(row[0])}</h2>${sounds('q','Oficial')}
   ${ok?'':`<p class="g3chosen">Elegiste «${esc(attempted)}»</p>`}
   <p>${esc(row[3])}</p><div class="nfr-reply"><strong lang="en">${esc(full())}</strong>${sounds('a','Respuesta')}</div>
   <p>${esc(row[6])}</p>
   <div class="g3foot">Práctica basada en la sesión ${row[8]} · Sin gastar intentos</div>
   ${button('next',final?'Resultado del tramo':ok?'Siguiente parada':'Continuar','nfr-next')}`;
  focus();
 }
 function finish(){
  phase='finish';
  const r=round(),next=progress.rounds.findIndex(q=>q.queue.length),all=next===-1;
  const total=progress.rounds.reduce((n,v)=>n+5-v.miss.length,0);
  const weak=[...new Set((all?progress.rounds.flatMap(x=>x.miss):r.miss).map(n=>g3Cards[n][8]))];
  const review=weak.map(n=>group.sessions.find(s=>s.n===n)).filter(Boolean);
  const links=review.map(s=>btn(s.book||s.guide?'book':'session',icon(s.book||s.guide?'book':'video')+'Repasar sesión '+s.n,'g3review',s.n)).join('');
  talk.innerHTML=`<div class="nfr-kicker">${g3Legs[progress.leg]} · Completado</div><h2>${all?'Llegaste a Dallas':'Tramo superado'}</h2>
    <p>${5-r.miss.length} de 5 al primer intento en este tramo. ${r.read.length?'Consultaste el texto en '+r.read.length+' de 5.':'Sin consultar el texto.'}</p>
    ${all?`<div class="nfr-reply"><strong>${total} / 15 al primer intento</strong><p>Todas las paradas resueltas.</p></div>`:''}
    ${review.length?`<p>Según tus errores, vuelve a estas clases.</p><div class="g3links">${links}</div>`:''}
    ${button(all?'career':'leg'+next,all?'Ir a Modo carrera':'Continuar · '+g3Legs[next],'nfr-next')}
    ${button('again','Repetir tramo en otro orden')}${button('back','Volver al aula','textbtn')}`;
  focus();
 }
 lab.onclick=e=>{
  const b=e.target.closest('[data-trip]');if(!b||!lab.contains(b)||b.disabled)return;
  const a=b.dataset.trip;stopVoice();
  if(a==='back')return exitLab();
  if(/^leg[012]$/.test(a)){progress.leg=Number(a[3]);record();return present()}
  if(phase==='finish'){
   if(a==='career')return goLab('career');
   if(a==='again'){const i=progress.leg;progress.rounds[i]=fresh(i);round().queue=shuffle(round().queue);record();return present()}
   return;
  }
  if(['q','qslow','a','aslow'].includes(a))return speaker(a[0]==='q'?row[0]:full(),a.endsWith('slow'),b);
  if(phase==='result'&&a==='next')return present();
  if(phase==='listen'){
   if(a==='text'){
    showText=true;
    if(!round().read.includes(index)){round().read.push(index);record()}
    get('.g3sound').insertAdjacentHTML('afterend',presentQuestion());
    b.remove();return;
   }
   if(a==='options')return options();
   if(/^intent[012]$/.test(a)){meaning=Number(a.at(-1));return meaning?result(false):assemble()}
  }
  if(phase==='build'){
   if(a.startsWith('add'))picks.push(Number(a.slice(3)));
   if(a.startsWith('drop'))picks.splice(Number(a.slice(4)),1);
   if(a==='check')return result(picks.map(n=>tiles[n]).join(' ')===full());
   drawTiles();
  }
 };
 present(false);
}

const garageParts={
  Modelo:[['Clásico',0],['Aero',195],['Titán',270]],
  Pintura:[['Fuego',0,'#fe492e'],['Caribe',45,'#00d7bc'],['Oro',65,'#ffb51c'],['Índigo',70,'#8275ff'],['Polar',75,'#e2f4ff'],['Grafito',85,'#536984']],
  Rines:[['Acero',0],['Negros',95],['Dorados',130]],
  Accesorios:[['De serie',0],['Faros',60],['Defensa',95],['Ambos',135]]
};
function garageChoice(c,k){return Number.isInteger(c.parts?.[k])&&garageParts[k][c.parts[k]]?c.parts[k]:0}
let garageSerial=0;
function truckSVG(c){
  const [m,p,r,a]=Object.keys(garageParts).map(k=>garageChoice(c,k)),paint=garageParts.Pintura[p][2];
  const id='nfRig'+(++garageSerial),ink='#0b1626',chrome='url(#'+id+'metal)',metal='url(#'+id+'steel)',body='url(#'+id+'coat)',glass='url(#'+id+'glass)';
  const rect=(x,y,w,h,f,b=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${b}" fill="${f}"/>`,
    path=(d,f,s='none',w=1)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
    loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
    grad=(name,stops,side=false)=>`<linearGradient id="${id+name}" x2="${side?1:0}" y2="${side?0:1}">${stops.split(' ').map(t=>{const [x,f,opacity=1]=t.split('/');return `<stop offset="${x}%" stop-color="${f}" stop-opacity="${opacity}"/>`}).join('')}</linearGradient>`;
  function tire(x){
    const rim=[chrome,'#23374c','#ffc04d'][r];
    return `<g transform="translate(${x} 191)">
      <circle r="44" fill="${ink}"/><circle r="40" stroke="#2a3748" stroke-width="4" stroke-dasharray="2 1" fill="#152130"/>
      <circle r="34" stroke="#37465a" fill="${ink}"/><circle r="29" fill="${rim}" stroke="#deeff8" stroke-width="2"/>
      <circle r="25" fill="${rim}" stroke="${ink}"/>
      ${loop(10,i=>`<g transform="rotate(${36*i})"><circle cy="-20" r="3.6" fill="${ink}" stroke="#fff5"/><circle cy="-12" r="1.6" fill="white" stroke="${ink}"/></g>`)}
      <circle r="9" fill="${metal}" stroke="${ink}" stroke-width="2"/><circle r="5" fill="${rim}"/></g>`
  }
  const stack=x=>rect(x-2,70,18,92,ink,4)+path(`M${x+2} 84V18l10 5v61`,metal,ink)+rect(x,75,14,80,metal,4)+loop(12,i=>rect(x+3,82+5*i,8,2,'#284057',1));
  const aero=m===1,big=m===2, roof=aero?'M220 152V32Q220 16 239 16Q350 17 408 71L436 108':big?'M197 152V29Q197 17 211 17H321L349 48H404L427 108':'M224 152V61Q224 39 245 39H307L332 53H404L427 108';
  const cab=roof+'V153H424L410 161H245Z';
  return `<svg class="nfRig" viewBox="0 0 600 250" role="img" aria-label="Tractocamión ${garageParts.Modelo[m][0]}, color ${garageParts.Pintura[p][0]}" xmlns="http://www.w3.org/2000/svg">
  <defs>
  ${grad('steel','0/#456078 19/#b6dcec 37/#fff 47/#a7b7c6 55/#445d75 85/#dbeafb 100/#6f8298',true)}
  ${grad('metal','0/#527698 18/#edfaff 31/#a6c8de 44/#fff 46/#263849 64/#50677d 90/#d8e4ef 100/#446788')}
  ${grad('glass','0/#091831 55/#17395a 100/#427997')}
  ${grad('coat',`0/#fff 7/${paint} 35/${paint} 51/#fff 52/${paint} 77/${paint} 100/#152239`)}
  <clipPath id="${id}cab"><path d="${cab}"/></clipPath></defs>
  <ellipse cx="299" cy="231" rx="283" ry="10" fill="#071220" opacity=".42"/>
  ${rect(22,144,550,51,ink,7)+rect(18,149,13,69,'#223044')+rect(14,156,7,16,'#ff5044',2)}
  ${path('M83 146l19-21H85l-12-8h96v8h-15l13 21',chrome,ink,3)}
  ${path('M26 182Q40 134 77 134H181Q218 134 232 182',ink,paint,6)}
  ${path('M36 158Q51 135 77 135H181Q207 135 219 158','none','#fff8',2)}
  ${path(cab,body,ink,3)}
  <g clip-path="url(#${id}cab)">
  ${path(roof,'none','#ffffff72',9)}
  ${path('M180 60H440V110L180 146Z','#05234825')}
  ${path('M184 85L310 120H451V136H329L184 107Z',ink)}
  ${path('M184 85L310 120H451V124H310Z','#fff')+path('M184 112L354 144H298L184 120Z','#ffffffaa')}
  ${aero?'':rect(242,big?32:56,52,24,glass,7)}
  <rect x="232" y="112" width="72" height="39" rx="4" stroke="#0006" fill="none"/>
  ${rect(240,134,12,5,chrome,2)}
  </g>
  ${aero?'':path('M339 53h79l-15 10h-65Z',chrome,ink,1.5)}
  ${path(`M335 155V${aero?71:62}H399L421 110V155Z`,'#fff1','#060e2566',2)}
  ${path(`M342 105V${aero?75:68}H393L408 105Z`,glass,ink,4)}
  ${path('M344 101l25-25h15l-27 27h-13M368 103l22-23 2 4-18 19','#abedff4d')}
  ${rect(343,111,19,6,chrome,2)+rect(401,80,14,27,metal,4)+rect(405,106,5,12,chrome)}
  ${path(aero?'M422 107Q555 107 566 145V187H425Z':'M422 107H552L566 122V187H422Z',body,ink,3)}
  ${rect(431,115,36,17,ink,3)+loop(6,i=>rect(434+i*5,117,2,12,metal,1))}
  ${rect(543,aero?136:111,23,aero?57:82,metal,3)+loop(4,i=>rect(547+4*i,aero?140:114,2,aero?43:69,ink))}
  ${path('M420 194Q423 128 484 128Q536 128 543 191H530Q523 144 484 144Q442 144 435 194Z',body,ink,2)}
  ${rect(527,153,32,20,chrome,5)+rect(530,156,23,11,'#eaffff',2)+rect(530,157,6,9,'#ff9e10')}
  ${rect(533,181,46,28,chrome,4)+rect(538,188,14,5,ink,2)}
  ${stack(313)+(big?stack(199):'')}
  ${rect(227,158,97,54,chrome,14)+[244,300].map(x=>rect(x,158,7,54,metal)).join('')}
  ${rect(328,159,97,53,ink,5)+rect(335,162,84,48,chrome,3)+rect(344,166,65,35,'#102239',2)}
  ${loop(3,i=>rect(338,177+i*13,77,5,chrome))}
  ${loop(7,i=>rect(235+25*i,151,8,4,'#ffdc66',2))}
  ${a%2?loop(4,i=>rect(347+i*16,aero?58:40,14,12,ink,5)+rect(349+i*16,aero?60:42,10,8,'#fffbb6',3)):''}
  ${a>=2?rect(567,127,10,81,metal,4)+rect(556,131,31,7,chrome,3)+rect(564,160,21,8,chrome,3)+rect(576,129,8,74,metal,4):''}
  ${[83,175,484].map(tire).join('')}</svg>`
}

function garageHTML(c,key='Modelo',index=garageChoice(c,key)){
  const equipped=garageChoice(c,key),[name,price]=garageParts[key][index],owned=i=>i===0||c.unlocked?.[key]?.includes(i);
  const missing=price-c.coins, preview={...c,parts:{...c.parts,[key]:index}};
  return `<section class="nfGarage">
  <div class="nfBay"><div><strong>${index===equipped?'Mi camión':'Vista previa'}</strong><b>${garageParts.Modelo[garageChoice(preview,"Modelo")][0]} · ${garageParts.Pintura[garageChoice(preview,"Pintura")][0]}</b></div>${truckSVG(preview)}</div>
  <div class="nfCategories">${Object.keys(garageParts).map(k=>`<button data-garage="${k}" aria-pressed="${k===key}">${k}</button>`).join('')}</div>
  <div class="nfOptions">${garageParts[key].map(([label,cost,color],i)=>`<button data-garage="${i}" aria-pressed="${i===index}">
  ${color?`<i style="background:${color}"></i>`:''}${label}<small>${i===equipped?'En uso':owned(i)?'Disponible':cost+' monedas'}</small></button>`).join('')}</div>
  <div aria-live="polite">${index===equipped?'':`<button data-garage="apply" class="btn primary full" ${!owned(index)&&missing>0?'disabled':''}>${owned(index)?'Equipar '+name:missing>0?'Te faltan '+missing+' monedas':'Comprar y equipar · '+price+' monedas'}</button>`}</div>
  </section>`
}
function wireGarage(container,c,save){
  let key='Modelo',index=garageChoice(c,key),root=container.querySelector('.nfGarage');
  if(!root)return;
  function act(e){
    const button=e.target.closest('[data-garage]');
    if(!button)return;
    const value=button.dataset.garage;
    if(value==='apply'){
      if(index&&!c.unlocked?.[key]?.includes(index)){
        const price=garageParts[key][index][1];
        if(c.coins<price)return;
        c.coins-=price;
        c.unlocked=c.unlocked||{};
        (c.unlocked[key]||(c.unlocked[key]=[])).push(index);
      }
      c.parts={...c.parts,[key]:index};
      const host=container.closest('#lab')||container;
      save();
      root=host.querySelector('.nfGarage');
      if(!root)return;
    }else if(garageParts[value]){
      key=value;
      index=garageChoice(c,key);
    }else index=Number(value);
    const next=document.createElement('template');
    next.innerHTML=garageHTML(c,key,index);
    const node=next.content.firstElementChild;
    root.replaceWith(node);
    root=node;
    root.onclick=act;
    root.querySelector(`[data-garage="${value==='apply'?index:value}"]`).focus({preventScroll:true});
  }
  root.onclick=act;
}

function career(){
  const lab=$('#lab'), key='nf.carrera.1.'+group.id;
  const groupKey=missions[group.id]?group.id:'individual', mission=missions[groupKey];
  const routes=[
    ['TX','Dallas','Texas','Autopartes',0,40],
    ['TX','Houston','Texas','Equipo de refrigeración',0,45],
    ['OK','Tulsa','Oklahoma','Herramientas',1,50],
    ['NM','Albuquerque','Nuevo México','Material de construcción',2,55],
    ['AZ','Phoenix','Arizona','Paneles solares',4,60],
    ['CA','Los Ángeles','California','Electrónica',6,70]
  ];
  const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
  const action=(id,label,cls='btn outline',disabled=false)=>`<button type="button" data-cr="${id}" class="${cls}"${disabled?' disabled':''}>${label}</button>`;
  const find=s=>lab.querySelector(s);
  let local=true;
  if(!profile&&!state.career){
    try{state.career=JSON.parse(localStorage.getItem(key)||'null')}catch{local=false}
  }
  const c=state.career={coins:0,trips:0,xp:0,streak:0,best:0,weekly:0,record:0,skills:{},...state.career};
  for(const k of ['coins','trips','xp','streak','best','weekly','record']){
    if(!Number.isSafeInteger(c[k])||c[k]<0)c[k]=0;
  }
  if(!c.skills||typeof c.skills!=='object'||Array.isArray(c.skills))c.skills={};
  for(const k of Object.keys(c.skills))if(!Number.isSafeInteger(c.skills[k]))delete c.skills[k];
  const save=()=>{
    if(profile){record();return}
    try{localStorage.setItem(key,JSON.stringify(c));local=true}catch{local=false}
  };
  function week(){
    const date=new Date();
    date.setDate(date.getDate()-(date.getDay()+6)%7);
    const monday=date.toDateString();
    if(c.week!==monday){
      c.record=Math.max(c.record,c.weekly);
      c.week=monday;c.weekly=0;
    }
    return c.record?c.record+1:100;
  }
  const level=()=>1+Math.floor(c.xp/100);
  function frame(content,back){
    stopVoice();
    lab.innerHTML=`<section class="nfcar">
      <div class="cr-row">${action('back',icon('back')+(back?'Mi carrera':'Volver al aula'),'textbtn')}
      <span class="cr-balance"><span class="cr-coin" aria-hidden="true">$</span>${c.coins} monedas</span></div>
      ${content}
      <p class="small">Practica con el camión estacionado. Las monedas son virtuales. ${profile?'Avance en tu perfil local.':local?'Avance de invitado compartido en este grupo y navegador.':'No se pudo guardar el avance de invitado en este navegador.'}</p>
    </section>`;
    lab.onclick=e=>{
      const b=e.target.closest('button[data-cr]');
      if(!b||b.disabled||!lab.contains(b))return;
      const id=b.dataset.cr;
      if(id==='back')return back?dashboard():exitLab();
      if(id==='garage')return garage();
      if(id==='resume')return c.trip.queue.length?play():deliver(c.trip);
      if(id.startsWith('route-'))return startTrip(+id.slice(6));
      handle?.(id,b);
    };
    const heading=find('h1');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
    window.scrollTo(0,0);
  }
  let handle;
  function garage(){
    frame(`<h1>Mi garaje</h1><div class="cr-garage">${garageHTML(c)}</div>`,true);
    wireGarage(find('.cr-garage'),c,()=>{save();find('.cr-balance').lastChild.textContent=c.coins+' monedas'});
  }
  function landscape(title,sub,button){
    return `<div class="cr-hero">
      <svg class="cr-scene" viewBox="0 0 960 260" preserveAspectRatio="none" aria-hidden="true">

        <path fill="#b96b4b" d="M0 195L446 159 522 132 554 133 608 175 697 132 706 87 741 87 747 134 793 163 867 121 928 144 960 127V260H0Z"/>
        <path fill="#70474c" d="M0 219L446 148 538 183 657 156 757 191 853 166 912 120 916 78 955 77 960 116V260H0Z"/>
        <path fill="#293951" d="M0 207Q200 151 430 197T960 181V260H0Z"/>
        <path stroke="#ecbf7e" stroke-width="3" d="M0 215H960"/>
        <path stroke="#b4c6cf" stroke-width="4" stroke-dasharray="64 48" d="M0 246H960"/>
      </svg>
      <div class="cr-title"><div class="eyebrow">Nivel ${level()} · ${c.xp} XP</div>
      <h1>${title}</h1><p>${sub}</p>${button}</div>
      <div class="cr-truck">${truckSVG(c)}</div></div>`;
  }
  function dashboard(){
    const goal=week(), missed=Object.values(c.skills).filter(n=>n<0).length;
    save();
    const menu=c.trip?`<h2>Entrega en curso</h2><p>Laredo → ${routes[c.trip.route][1]} · ${c.trip.done} de ${c.trip.count} paradas resueltas</p>
        ${action('resume',(c.trip.queue.length?'Continuar viaje':'Cobrar entrega')+icon('arrow'),'btn primary')}`:
      `<h2>Elige tu entrega</h2><p class="small">Salida desde Laredo, Texas. Resuelve cada parada en inglés para cobrar el viaje.</p>
        <div class="cr-routes">${routes.map(([code,city,region,cargo,need,fee],i)=>{
          const locked=c.trips<need;
          return action('route-'+i,`<span class="cr-row"><span class="cr-tag">${code}</span>${icon(locked?'lock':'arrow')}</span>
            <strong>${city}</strong><small>${region} · ${cargo}</small>
            <em>${locked?'Se abre con '+need+(need===1?' entrega':' entregas'):stopCount(i)+' paradas · '+fee+' monedas'}</em>`,'cr-route',locked);
        }).join('')}</div>`;
    frame(landscape('Modo carrera',c.trips?`${c.trips} ${c.trips===1?'entrega':'entregas'} · Racha actual de ${c.streak}`:'Tu primer viaje empieza en Laredo',action('garage','Mi garaje'+icon('next'),'btn primary'))+
     `<div class="cr-grid"><section class="cr-card">${menu}</section>
       <aside class="stack">
        <section class="cr-card cr-week"><h2>Reto semanal</h2>
         <p>${c.record?'Supera tu récord de '+c.record+' XP.':'Suma 100 XP para establecer tu primer récord.'} La semana va de lunes a domingo.</p>
         <strong class="cr-total">${c.weekly} XP</strong>${progress(Math.min(c.weekly,goal),goal)}
         <b>${c.weekly>=goal?'¡Meta superada!':(goal-c.weekly)+' XP para ganar'} · +25 monedas</b>
         <p class="cr-rule small">Mejor racha · ${c.best} entregas perfectas</p></section>
        <section class="cr-card"><h3>Bitácora de viaje</h3><p>${100-c.xp%100} XP para el nivel ${level()+1}</p>${progress(c.xp%100,100)}
         <p class="small">${missed?missed+' por reforzar. Volverás a practicar esas frases en ruta.':'Cuando domines una frase, tendrás que escribir parte de ella.'}</p>
         <p class="small">Cada parada vale 10 XP al primer intento o 5 XP tras corregir. Cada parada con errores descuenta 5 monedas una sola vez. Una racha perfecta suma hasta 15 monedas por viaje.</p>
        </section>
       </aside></div>`);
  }

  // The queue stores stable card IDs. Neither typed answers nor recordings are persisted.
  const cues={
    g2:['Eres de nacionalidad mexicana.','Tu oficio es operador.','Estás estacionado.','En este ejercicio no usas lentes.','En este viaje ficticio no has tenido accidentes.','Te quedan cuatro horas.'],
    g3:['Tu carga pesa 78,000 libras.','La caja mide 53 pies de largo.','Llevas cuatro horas manejando.','La parada está a cinco millas.','Entrega ambos documentos.','Cargaste en Laredo.'],
    g4:['Eres de México.','Saliste de Laredo.','Tu destino es Dallas.','No tienes el sello.','No puedes dormir.','Hoy has manejado cuatro horas.'],
    av:['You have coverage.','A coworker sneezes.','Use the irregular plural.','Name the two endpoints.','Name the payment for coverage.','You keep it in your wallet.'],
    individual:['La carga pesa 15 toneladas.','Llevas cuatro años de operador.','Pesaste la carga hace dos horas.','Cargaste en Laredo.','Llevas una hora esperando.','Comenzaste hace cuatro años.']
  };
  const cards=Object.create(null), hard=groupKey==='g3';
  const advanced=groupKey==='av';
  function road(id,source,i,where,hint){
    const [q,line,,,why]=roads[source].stops[i];
    const same=mission[3].find(x=>x[0]===q&&x[2].replaceAll('|',' ')===line);
    cards[id]={q,line,why,where,hint:hint||cues[source][i],
      parts:same?same[2].split('|'):line.split(' '),decoy:same?.[3]};
  }
  const officer='Inspección DOT', warehouse='Bodega';
  if(hard){
    g3Cards.forEach(([q,answer,decoy,intent,a,b,why,ref,session],i)=>{
      cards['dot'+i]={q,line:answer.split('|').join(' '),parts:answer.split('|'),decoy,intent,
        choices:[intent,a,b],why,ref,session,where:officer};
    });
  }else{
    roads[groupKey].stops.forEach((s,i)=>road('r'+i,groupKey,i,advanced?'Pausa en carretera':roads[groupKey].title));
    if(groupKey==='g4'){
      [...mission[3],...newG4[3]].forEach(([q,hint,line,decoy,why],i)=>{
        cards['m'+i]={q,hint,parts:line.split('|'),decoy,line:line.replaceAll('|',' '),why,where:i<4?'Parada de servicio':'Patio de maniobras'};
      });
    }
    road('cdl','g3',4,officer,advanced?'Hand over both documents.':null);
    road('origin','g4',1,officer,advanced?'You left Laredo.':null);
    road('dock','g3',5,warehouse,advanced?'You loaded in Laredo.':null);
    road('seal','g4',3,warehouse,advanced?'You do not have the seal.':null);
  }
  for(const id of Object.keys(c.skills))if(!cards[id])delete c.skills[id];
  function stopCount(i){return 3+(i>=2?1:0)+(i>=4?1:0)}
  if(c.trip){
    const t=c.trip;
    if(!Number.isInteger(t.route)||!routes[t.route]||t.count!==stopCount(t.route)||
      !Array.isArray(t.queue)||!t.queue.every(x=>x&&typeof x.id==='string'&&cards[x.id])||
      !Number.isInteger(t.errors)||!Number.isInteger(t.done)||t.done+t.queue.length!==t.count||
      t.errors<0||t.errors>t.count||t.done<0)c.trip=null;
  }
  function startTrip(route){
    if(c.trip||!routes[route]||c.trips<routes[route][4])return;
    const count=stopCount(route), queue=[], used=new Set(), refs=new Set();
    const choose=ids=>shuffle(ids).filter(id=>cards[id]&&!used.has(cards[id].q)&&!used.has(cards[id].line))
      .sort((a,b)=>(c.skills[a]||0)-(c.skills[b]||0)||Number(refs.has(cards[a].ref))-Number(refs.has(cards[b].ref)))[0];
    const add=(id,where)=>{
      used.add(cards[id].q);used.add(cards[id].line);refs.add(cards[id].ref);
      queue.push({id,where:where||cards[id].where});
    };
    const intro=officer+' · Oficial '+pick(['Cruz','Baker','López','Davis']);
    if(hard){
      const pool=Object.keys(cards);
      const figures=pool.filter(id=>['log','load','gas'].includes(cards[id].ref));
      const signs=pool.filter(id=>['right','pass','deer','entry','ahead'].includes(cards[id].ref));
      add(choose(figures)||choose(pool),intro);
      add(choose(signs)||choose(pool),'Señalamientos');
      while(queue.length<count){
        const id=choose(pool);
        if(!id)return toast('No hay suficientes ejercicios distintos para esta ruta.');
        add(id);
      }
    }else{
      const pool=Object.keys(cards).filter(id=>/^[rm]/.test(id)&&(!route||cards[id].line!=='I am going to Dallas.'));
      const last=choose(['dock','seal']);
      used.add(cards[last].q);used.add(cards[last].line);
      const inspections={g2:[0,1,2,3,4,5],g4:[0,2,5],av:[5],individual:[0,2]};
      const dot=choose(['cdl','origin',...inspections[groupKey].map(i=>'r'+i).filter(id=>pool.includes(id))]);
      add(dot,intro);
      while(queue.length<count-1){
        const id=choose(pool);
        if(!id)return toast('No hay suficientes ejercicios distintos para esta ruta.');
        add(id);
      }
      add(last,warehouse+' · '+pick(['Cambio de andén','Revisión de carga','Recepción anticipada','Cambio de turno']));
    }
    const surprise=pick(['Desvío por obras','Demora por lluvia','Cierre de carril','Cambio de horario']);
    queue[1].where=surprise+' · '+queue[1].where;
    queue[1].dispatch=pick(['radio','priority']);
    c.trip={route,queue,count,done:0,errors:0};
    save();play();
  }

  function deliver(t){
    const [,city,region,, ,fee]=routes[t.route];
    const goal=week(), before=level();
    const xp=t.count*10-t.errors*5, bonus=c.weekly<goal&&c.weekly+xp>=goal?25:0;
    c.weekly+=xp;c.xp+=xp;c.trips++;
    c.streak=t.errors?0:c.streak+1;c.best=Math.max(c.streak,c.best);
    const streak=Math.min(3,c.streak)*5, coins=fee-5*t.errors+bonus+streak+(t.extra?5:0);
    c.coins+=coins;c.trip=null;
    save();
    const unlock=routes.find(r=>r[4]===c.trips);
    const row=(label,value)=>`<span class="cr-row"><span>${label}</span><span>${value}</span></span>`;
    frame(landscape('¡Entrega completada!',city+', '+region+' · +'+xp+' XP · +'+coins+' monedas',action('garage','Ir al garaje','btn primary'))+
      `<section class="cr-card"><h2>${t.count-t.errors} de ${t.count} al primer intento</h2>
        <div class="cr-receipt">${row('Pago del viaje',fee+' monedas')}
        ${t.errors?row('Paradas corregidas','−'+5*t.errors):row('Racha perfecta de '+c.streak,'+'+streak)}
        ${t.extra?row('Aviso de despacho','+5'):''}
        ${bonus?row('Reto semanal superado','+25'):''}
        ${row('Total ganado',coins+' monedas')}</div>
        ${unlock?'<strong>Nueva ruta disponible · '+unlock[1]+', '+unlock[2]+'</strong>':''}
        ${before<level()?'<b>¡Subiste al nivel '+level()+'!</b>':''}
        ${action('back','Elegir otra entrega'+icon('arrow'),'btn solid')}</section>`,true);
  }
  function play(){
    const t=c.trip, item=t.queue[0], card=cards[item.id];
    const {q,line,parts,hint,where,why,decoy}=card;
    const stage=item.retry?'Repaso':`Parada ${t.count-t.queue.filter(x=>!x.retry).length+1} de ${t.count}`;
    const title=routes[t.route][1];
    const event=item.dispatch&&!item.retry;
    const typed=!item.retry&&!item.help&&(!hard&&item.dispatch==='radio'||(c.skills[item.id]||0)>=1||advanced&&(c.skills[item.id]||0)>=0);
    const words=line.split(' '), missing=words.length<=3?words.length-1:words.length-2;
    const options=shuffle(decoy&&!parts.includes(decoy)?[...parts,decoy]:parts);
    const intents=hard?shuffle(card.choices):[];
    let meaning='';
    const selected=[];
    const radio=`<section class="cr-radio"><div class="cr-row"><b>Laredo → ${title}</b><span class="cr-stage">${stage}</span></div>
      <div class="cr-stops" aria-hidden="true">${Array.from({length:t.count},(_,i)=>`<i class="${i<t.done?'done':i===t.done?'here':''}"></i>`).join('')}</div>
      <div class="eyebrow">${esc(item.where||where)}${hard?' · Sesión '+esc(card.session):''}</div>
      <h1 lang="en">${esc(q)}</h1>
      <div class="actions">${action('listen',icon('speaker')+'Escuchar','btn primary')}${action('slow','Más lento')}</div>
    </section>`;
    const blank=`<div class="cr-blank" lang="en">${esc(words.slice(0,missing).join(' '))} <input id="cr-word" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="35" aria-label="Palabra que falta"> ${esc(words.slice(missing+1).join(' '))}</div>`;
    frame(`<div class="cr-game">${radio}
      ${hard&&card.ref?g3Reference(card.ref):''}
      <section class="cr-card cr-work">
       ${event?`<p class="cr-event">${item.dispatch==='radio'?'El despacho pide confirmación por escrito.':'El despacho necesita una respuesta prioritaria.'} <b>+5 monedas al primer intento.</b></p>`:''}
       ${hard?`<h3>1. ¿Qué debes identificar?</h3>
         <div class="cr-choices">${intents.map((x,i)=>action('intent'+i,esc(x),'btn outline')).join('')}</div>
         <h3>2. Responde en inglés</h3>`:`<h3>${esc(hint)}</h3>`}
       <p class="small">${typed?'Escribe la palabra que falta.':'Toca las piezas en orden. Toca de nuevo para quitar.'+(decoy?' Sobra una.':'')}</p>
       ${typed?blank:`<div class="cr-parts cr-built" lang="en" aria-live="polite"></div><div class="cr-parts cr-pool" lang="en">${options.map((word,i)=>action('add'+i,esc(word),'')).join('')}</div>`}
       <div class="cr-row">${typed?action('help','Usar piezas','textbtn'):'<span class="small">Di la frase en voz alta.</span>'}${action('check','Comprobar','btn primary',true)}</div>
      </section></div>`,true);
    const check=find('[data-cr="check"]'), input=find('#cr-word');
    const ready=()=>{check.disabled=(hard&&!meaning)||(input?!input.value.trim():selected.length!==parts.length)};
    if(input){
      input.oninput=ready;
      input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check.click()};
    }
    function build(){
      find('.cr-built').innerHTML=selected.map((n,i)=>action('drop'+i,esc(options[n]),'')).join('')||'<span class="small" lang="es">Tu respuesta</span>';
      find('.cr-pool').querySelectorAll('button').forEach((b,i)=>b.disabled=selected.includes(i)||selected.length>=parts.length);
      ready();
    }
    function selectIntent(i){
      meaning=intents[i]||'';
      find('.cr-choices').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)));
      ready();
    }
    if(hard)selectIntent(intents.indexOf(item.choice));
    if(!typed)build();
    let answered=false;
    handle=(id,b)=>{
      if(['listen','slow','model'].includes(id))return speaker(id==='model'?line:q,id==='slow',b);
      if(id==='next'&&answered){
        if(t.queue.length)return play();
        return deliver(t);
      }
      if(answered)return;
      if(id.startsWith('intent'))return selectIntent(+id.slice(6));
      if(id==='help'){item.help=true;item.choice=meaning;return play()}
      if(id.startsWith('add')){selected.push(+id.slice(3));return build()}
      if(id.startsWith('drop')){selected.splice(+id.slice(4),1);return build()}
      if(id!=='check'||check.disabled)return;
      answered=true;
      stopVoice();
      const clean=s=>s.toLowerCase().replace(/[.,?!’'\s]/g,'');
      const sentenceOK=input?clean(input.value)===clean(words[missing]):selected.map(i=>options[i]).join(' ')===line;
      const intentOK=!hard||meaning===card.intent;
      const ok=sentenceOK&&intentOK;
      delete item.choice;
      const skill=c.skills[item.id]||0;
      if(ok){
        if(event)t.extra=true;
        t.done++;
        if(!item.retry)c.skills[item.id]=Math.max(0,skill+1);
      }else{
        if(!item.retry)t.errors++;
        c.skills[item.id]=Math.max(-4,Math.min(-1,skill-1));
      }
      t.queue.shift();
      if(!ok)t.queue.push({...item,retry:true});
      const finished=!t.queue.length;
      save();
      const box=find('.cr-work');
      box.classList.add(ok?'cr-good':'cr-miss');
      box.innerHTML=`<h2 tabindex="-1">${ok?item.retry?'¡Corregido! · +5 XP':'¡Correcto! · +10 XP'+(event?' · +5 monedas':''):item.retry?'Practiquemos otra vez':'Vuelve a intentarlo · −5 monedas'}</h2>
       ${hard?`<p><b>${intentOK?'Interpretación correcta':'Revisa la interpretación'} · ${esc(card.intent)}</b></p>
       <p>${sentenceOK?'Respuesta correcta':'Revisa tu respuesta en inglés'}</p>`:''}
       <p class="cr-answer" lang="en">${esc(line)}</p><p>${esc(why)}</p>
       ${ok?'':'<p>La frase volverá al final del viaje. Ya no se descontarán monedas por esta parada.</p>'}
       <div class="cr-row">${action('model',icon('speaker')+'Oír respuesta')}${action('next',(finished?'Cobrar entrega':'Continuar')+icon('arrow'),'btn primary')}</div>`;
      find('h2').focus({preventScroll:true});
      box.scrollIntoView({block:'nearest'});
    };
  }
  dashboard();
}

function labDeck(){
  const m=training();
  const cards=state.repairs||{};
  const count=group.sessions.reduce((n,s)=>n+(cards[s.id]?.edition===s.edition?cards[s.id].ids.length:0),0);
  const pick=group.sessions.find(s=>s.quiz.length);
  const tile=(a,art,title,desc,tone='')=>btn(a,`<span class="miniArt ${tone}">${art}</span><span class="grow"><strong>${title}</strong><small>${desc}</small></span>${icon('next')}`,'nfTile');
  const careerArt=`<svg viewBox="0 0 56 36" aria-hidden="true"><path d="M9 28h38" stroke="#8ea2be" stroke-width="2"/><rect x="4" y="6" width="28" height="18" rx="2" fill="#fff"/><path d="M34 24V7h8l7 11 3 1v6H34" fill="#ffc04d"/><path fill="#224a6b" d="M37 10h4l4 7h-8Z"/><path d="M7 17h20" stroke="#188577" stroke-width="3"/><g fill="#142c41" stroke="#fff" stroke-width="2"><circle cx="12" cy="25" r="4"/><circle cx="22" cy="25" r="4"/><circle cx="35" cy="25" r="4"/><circle cx="46" cy="25" r="4"/></g></svg>`;
  return `<section class="nflabs" aria-label="Zona de práctica"><div class="nfheading"><h2>Zona de práctica</h2><small>Sin gastar intentos</small></div><div class="dock lessonsDock">
   ${tile('route',roadBadge,'En ruta con el oficial',group.id==='g3'?'Reto DOT · 15 paradas':state.routeScore?'Mejor vuelta · '+state.routeScore+'/6':roads[routeKey()].title,'mint')}
   ${m?tile('mission',soundBadge,'Cabina de voz',state.cabinScores?.[m[0]]?'Mejor vuelta · '+state.cabinScores[m[0]]+'/'+m[3].length:m[2]):''}
   ${tile('career',careerArt,'Modo carrera','Viajes y garaje','night')}
   ${pick?tile('remedial',icon('exam'),count?'Repasar errores':'Práctica rápida',count?count+' por reforzar':'5 preguntas','honey'):''}
  </div></section>`;
}

function goLab(route){
  if(!current&&!liveLab){scrollList=window.scrollY;if(!history.state?.nfLesson)history.pushState({nfLesson:true},'')}
  liveLab=route;
  setPage(shell('<div id="lab"></div>'));
  if(route==='career'){career();return}
  if(route==='route'){
    if(group.id==='g3'){g3Trip();return}
    if(group.id!=='g4'){roadTrip();return}
    window.NFRuta($('#lab'),{speakLine:speaker,stopLine:stopVoice,onExit:exitLab,onFinish:({correct})=>{
      state.routeScore=Math.max(state.routeScore||0,correct);record();
    }});
  }else voiceCabin();
}
function exitLab(){
  liveLab=null;
  if(current)detail();else home(true);
}
function voiceCabin(){
 const m=training(current?.n),en=group.id==='av',label=(es,english)=>en?english:es;
 const lab=$('#lab'),cards=m[3],order=cards.map((_,i)=>i);
 let turn=0,errors=0,recorder,objectURL,attempt=0,timer,limit,stream,player;
 const supported=!!(window.MediaRecorder&&navigator.mediaDevices?.getUserMedia);
 const radio=v=>lab.querySelector('[data-radio="'+v+'"]');
 const initial=label('Opcional · Hasta 10 s. Tu voz no se envía y se borra al avanzar.','Optional · Up to 10 s. Never uploaded. Deleted when you move on.');
 const noMic=label('Este navegador no permite grabar aquí. Escucha el modelo y repite en voz alta.','Recording is unavailable here. Listen to the model and repeat aloud.');
 const recordLabel=label('Grabar mi voz','Record my voice');
 const myLabel=label('B · Mi voz','B · My voice');
 const playbackEnabled=enabled=>{
   for(const v of ['question','slow','model'])if(radio(v))radio(v).disabled=!enabled;
 };
 function stopOwn(){
   player?.pause();
   if(radio('mine'))radio('mine').textContent=myLabel;
 }
 function closeTracks(){
   clearInterval(timer);clearTimeout(limit);
   stream?.getTracks().forEach(t=>t.stop());
   stream=null;
 }
 function stopMic(){
   ++attempt;
   if(recorder&&recorder.state!=='inactive'){try{recorder.stop()}catch{}}
   closeTracks();recorder=null;
   stopOwn();
   if(player){player.onerror=player.onended=null;player.removeAttribute('src');player.load();player.remove();player=null}
   if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null}
   playbackEnabled(true);
   const b=radio('record');
   if(!b)return;
   b.disabled=false;b.textContent=recordLabel;b.classList.remove('cabStop');
   radio('mine').hidden=true;
   lab.querySelector('#ownVoice').textContent=initial;
   lab.querySelector('.cabCompare').hidden=true;
 }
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
   <p class="sub cabNote">${label('Practica con el camión estacionado.','Practice while parked.')}</p>`;
  const find=s=>lab.querySelector(s);
  function paint(){
    find('.builder').innerHTML=chosen.length?`<strong lang="en">${esc(chosen.join(' '))}</strong>`:'<span>'+label('Toca las piezas en orden. Sobra una.','Tap the parts in order. Leave one out.')+'</span>';
    find('.pool').innerHTML=finished?'':pieces.map((part,i)=>`<button class="chunk" type="button" lang="en" data-radio="${i}" ${chosen.includes(part)?'disabled':''}>${esc(part)}</button>`).join('');
    if(!finished&&chosen.length===key.length)find('.pool').querySelectorAll('button').forEach(b=>b.disabled=true);
    if(finished){
      find('.pool').hidden=true;
      find('.builder').classList.add('right');
      find('.cabHint').innerHTML=`<b>${label('Bien hecho.','Well done.')}</b> ${esc(reason)}`;
      find('.cabFooter').innerHTML=`<section class="cabStudio">
        <div class="cabAB">${cabBtn('model',icon('speaker')+label('A · Modelo','A · Model'),'btn outline')}
          <button type="button" class="btn outline" data-radio="mine" hidden>${myLabel}</button></div>
        ${supported?cabBtn('record',recordLabel,'btn solid full'):''}
        <p id="ownVoice" role="status">${supported?initial:noMic}</p>
        <p class="cabCompare" hidden>${label('Escucha A y luego B. Compara las pausas y la última sílaba de cada palabra. Repite a tu ritmo, sin nota automática.','Play A, then B. Compare your pauses and the final syllable of each word. Try again at your pace. No automatic grading.')}</p>
      </section>
      ${cabBtn('next',label('Continuar','Continue')+icon('arrow'),'btn primary full')}`;
      find('.cabFooter').scrollIntoView({block:'nearest'});
    }else{
      find('.cabHint').textContent=wrong?label('Inténtalo de nuevo. ','Try again. ')+reason:label('Di tu respuesta en voz alta mientras la armas.','Say your answer aloud while you build it.');
      find('.cabFooter').innerHTML=cabBtn('undo',label('Deshacer','Undo'),'textbtn')+cabBtn('check',label('Comprobar','Check'),'btn primary');
      find('[data-radio="undo"]').disabled=!chosen.length;
      find('[data-radio="check"]').disabled=chosen.length!==key.length;
    }
  }
  let stopTake;
  async function recordLocal(button){
    if(recorder?.state==='recording'){stopTake();return}
    stopVoice();stopMic();
    const session=attempt,box=find('#ownVoice');
    const valid=()=>session===attempt&&lab.isConnected;
    const fail=err=>{
      if(!valid())return;
      stopMic();
      box.textContent=err?.name==='NotAllowedError'
        ?label('Sin permiso. Activa el micrófono en los permisos del sitio o continúa sin grabar.','Microphone blocked. Allow access in site settings or continue without recording.')
        :label('No se pudo grabar. Revisa el micrófono, vuelve a intentar o continúa sin grabar.','Could not record. Check your microphone, try again or continue without recording.');
    };
    function finishTake(){
      if(!valid()||recorder?.state!=='recording')return;
      button.disabled=true;
      try{recorder.stop();closeTracks()}catch(err){fail(err)}
    }
    box.textContent=label('Esperando permiso para el micrófono…','Waiting for microphone access…');
    button.disabled=true;playbackEnabled(false);
    try{
      const audio=await navigator.mediaDevices.getUserMedia({audio:true});
      if(!valid()){audio.getTracks().forEach(t=>t.stop());return}
      stream=audio;
      const capture=recorder=new MediaRecorder(audio),buffers=[];
      capture.onerror=fail;
      capture.ondataavailable=e=>{if(valid()&&e.data.size)buffers.push(e.data)};
      capture.onstop=()=>{
        if(!valid())return;
        closeTracks();recorder=null;
        if(!buffers.length){fail();return}
        try{
          objectURL=URL.createObjectURL(new Blob(buffers,{type:capture.mimeType||buffers[0].type}));
          player=document.createElement('audio');
          player.onended=()=>{if(valid())stopOwn()};
          player.onerror=()=>{if(valid())playbackError()};
          player.src=objectURL;find('.cabStudio').append(player);
          playbackEnabled(true);
          radio('mine').hidden=false;
          button.disabled=false;button.classList.remove('cabStop');
          button.textContent=label('Grabar de nuevo','Record again');
          box.textContent=label('Grabación lista. Solo en este dispositivo.','Recording ready. On this device only.');
          find('.cabCompare').hidden=false;
        }catch(err){fail(err)}
      };
      capture.start();
      const start=performance.now();
      const count=()=>{button.textContent=label('Detener grabación','Stop recording')+' · '+Math.min(10,Math.floor((performance.now()-start)/1000))+' s'};
      button.disabled=false;button.classList.add('cabStop');
      stopTake=finishTake;count();timer=setInterval(count,250);limit=setTimeout(finishTake,10000);
      box.textContent=label('Grabando. Di la frase y toca Detener grabación. Se detiene a los 10 s.','Recording. Say the phrase and tap Stop recording. Stops after 10 s.');
    }catch(err){fail(err)}
  }
  function playbackError(){
    stopOwn();
    find('#ownVoice').textContent=label('No se pudo reproducir tu voz. Graba de nuevo o continúa.','Could not play your voice. Record again or continue.');
  }
  lab.onclick=e=>{
    const b=e.target.closest('button[data-radio]');if(!b||b.disabled)return;
    const v=b.dataset.radio;
    if(v==='question'||v==='slow'||v==='model'){
      stopOwn();speaker(v==='model'?full:prompt,v==='slow',b);return;
    }
    if(v==='mine'){
      if(!player)return;
      stopVoice();
      if(!player.paused){stopOwn();return}
      const take=player;
      b.textContent=label('B · Detener','B · Stop');
      take.currentTime=0;
      take.play().catch(err=>{if(take===player&&err.name!=='AbortError')playbackError()});
      return;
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
function listen(i,b){speaker(current.guide.sections[lesson].examples[i].en,false,b)}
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
      const initial={...state,results:{},drafts:{}};delete initial.career;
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
    case 'route':goLab('route');break;
    case 'career':goLab('career');break;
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
    case 'listen':listen(i,el);break;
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
