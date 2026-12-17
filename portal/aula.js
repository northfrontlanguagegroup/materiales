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
  async function derive(pass, salt, exportForRecovery=false) {
    const api = webCrypto();
    try {
      const base = await api.importKey('raw', utf8(pass), 'PBKDF2', false, ['deriveKey']);
      return await api.deriveKey(
        { name: 'PBKDF2', salt, iterations: rounds, hash: 'SHA-256' },
        base, { name: 'AES-GCM', length: 256 }, exportForRecovery, ['encrypt', 'decrypt']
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
  // The optional 30-day device entry stores the non-exportable Web Crypto
  // key with structured clone. A separate consent marker makes logout effective
  // synchronously, even while IndexedDB is unavailable or still being cleared.
  const mark='nf.device.1';
  const consent=()=>{try{return read(mark)}catch{return null}};
  async function device(operation,token,value){
    const db=await new Promise((resolve,reject)=>{
      const request=indexedDB.open('northfront-local-v1',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('device');
      request.onerror=request.onblocked=()=>reject(new Error('Acceso local no disponible.'));
      request.onsuccess=()=>resolve(request.result);
    });
    try{
      return await new Promise((resolve,reject)=>{
        const tx=db.transaction('device',operation==='get'?'readonly':'readwrite');
        const store=tx.objectStore('device');
        let request;
        if(operation==='put'){store.clear();request=store.put(value,token)}
        else request=store[operation](token);
        tx.oncomplete=()=>resolve(request.result);
        tx.onabort=tx.onerror=()=>reject(tx.error||new Error('Almacenamiento no disponible.'));
      });
    }finally{db.close()}
  }
  function forget(token=consent()){
    if(!token)return;
    if(consent()===token)globalThis.localStorage.removeItem(mark);
    device('delete',token).catch(()=>{});
  }
  function recordBinding(group,index){
    return utf8(JSON.stringify(['northfront-v1',group.id,group.clave,index]));
  }
  async function remember(group,index,key,isActive){
    const token=encode(random(24)),expires=Date.now()+30*86400000;
    const iv=random(12);
    const proof=await webCrypto().encrypt({name:'AES-GCM',iv,additionalData:recordBinding(group,index)},key,utf8(token));
    if(!isActive())return null;
    await device('put',token,{group:group.id,index,key,iv,proof,expires});
    try{
      if(!isActive())return null;
      write(mark,token);
      return token;
    }finally{if(consent()!==token)forget(token)}
  }
  async function resume(groups,token){
    const row=await device('get',token);
    const g=groups.find(g=>g.id===row?.group);
    if(!g||!Number.isSafeInteger(row.expires)||row.expires<=Date.now()||row.key?.extractable!==false||
        !/^nf-v2:[A-Za-z0-9+/]{43}=$/.test(row.index))throw new Error();
    const binding=await webCrypto().decrypt({name:'AES-GCM',iv:row.iv,additionalData:recordBinding(g,row.index)},row.key,row.proof);
    if(new TextDecoder().decode(binding)!==token)throw new Error();
    const raw=read(row.index),packet=JSON.parse(raw);
    const data=await readPacket(row.key,packet,row.index);
    if(consent()!==token||read(row.index)!==raw)throw conflict();
    return {group:g,account:profile(row.index,row.key,decode(packet.salt),raw,data)};
  }
  async function indexFor(groupId,alias){
    const name=String(alias??'').normalize('NFC').trim().replace(/ +/g,' ');
    if(!/^[\p{L}\p{N} _-]{2,28}$/u.test(name))throw new Error('Revisa el alias de tu perfil.');
    const identity=JSON.stringify([groupId,name.toLowerCase()]);
    return 'nf-v2:'+encode(new Uint8Array(await webCrypto().digest('SHA-256',utf8(identity))));
  }
  // This optional recovery copy contains only a wrapped key. To create or
  // replace it, confirm the current password, even on a remembered device.
  async function createRecovery(index,pass,isActive){
    const raw=read(index),packet=JSON.parse(raw);
    const candidate=await derive(pass,decode(packet.salt),true);
    try{await readPacket(candidate,packet,index)}catch{throw new Error('Revisa tu contraseña actual.')}
    const bytes=random(16);
    const seal=await webCrypto().importKey('raw',bytes,'AES-KW',false,['wrapKey']);
    const wrapped=await webCrypto().wrapKey('raw',candidate,seal,'AES-KW');
    if(!isActive()||read(index)!==raw)throw conflict();
    write(index+'.recovery',encode(new Uint8Array(wrapped)));
    return Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{4}/g).join('-');
  }
  const bindingId=()=>Array.from(random(16),b=>b.toString(16).padStart(2,'0')).join('');
  const mailFormat=s=>typeof s==='string'&&/^[0-9a-f]{32}$/.test(s);
  async function sealMail(candidate,binding,secret){
    const wrapped=await webCrypto().wrapKey('raw',candidate,secret,'AES-KW');
    return {binding,wrapped:encode(new Uint8Array(wrapped))};
  }
  async function mailKey(hex){
    if(!mailFormat(hex))throw new Error('Respuesta de correo inválida. Solicita otro código.');
    return webCrypto().importKey('raw',Uint8Array.from(hex.match(/../g),n=>parseInt(n,16)),'AES-KW',false,['unwrapKey','wrapKey']);
  }
  async function mailBinding(groupId,alias){
    const index=await indexFor(groupId,alias);
    const id=JSON.parse(read(index)||'{}')?.mail?.binding;
    if(!mailFormat(id))throw new Error('No se encontró un correo verificado para ese alias en este grupo y navegador. Revisa el alias o usa tu código de recuperación.');
    return id;
  }
  async function resetByEmail(groupId,alias,email,binding,hex,pass,active){
    const index=await indexFor(groupId,alias),raw=read(index);
    const packet=JSON.parse(raw||'{}');
    if(!mailFormat(binding)||packet?.mail?.binding!==binding)throw conflict();
    const secret=await mailKey(hex);
    let data;
    try{
      const old=await webCrypto().unwrapKey('raw',decode(packet.mail.wrapped),secret,'AES-KW','AES-GCM',false,['decrypt']);
      data=await readPacket(old,packet,index);
      if(data.recoveryEmail!==email)throw new Error();
    }catch{throw new Error('Ese correo no está vinculado a este perfil. Revisa tu alias y correo.')}
    const salt=random(24);
    const fresh=await derive(pass,salt,true);
    const mail=await sealMail(fresh,binding,secret);
    const key=await webCrypto().unwrapKey('raw',decode(mail.wrapped),secret,'AES-KW','AES-GCM',false,['encrypt','decrypt']);
    if(!active()||read(index)!==raw)throw conflict();
    const account=profile(index,key,salt,raw,data,mail);
    await account.save(data);
    globalThis.localStorage.removeItem(index+'.recovery');
    forget();
    return account;
  }
  async function recover(groupId,alias,code,pass,isActive){
    const index=await indexFor(groupId,alias);
    const clean=code.replace(/[\s-]/g,'');
    const raw=read(index),wrap=read(index+'.recovery');
    const invalid=()=>new Error('Revisa el alias y el código. Usa el navegador y el grupo donde creaste el perfil.');
    if(!/^[0-9a-f]{32}$/i.test(clean)||!raw||!wrap)throw invalid();
    if(!pass.trim()||[...pass].length<8||[...pass].length>128)throw new Error('Usa de 8 a 128 caracteres.');
    const bytes=Uint8Array.from(clean.match(/../g),n=>parseInt(n,16));
    let data;
    try{
      const seal=await webCrypto().importKey('raw',bytes,'AES-KW',false,['unwrapKey']);
      const oldKey=await webCrypto().unwrapKey('raw',decode(wrap),seal,'AES-KW','AES-GCM',false,['decrypt']);
      data=await readPacket(oldKey,JSON.parse(raw),index);
    }catch{throw invalid()}
    const salt=random(24),key=await derive(pass,salt);
    if(!isActive()||read(index+'.recovery')!==wrap)throw conflict();
    delete data.recoveryEmail;
    const account=profile(index,key,salt,raw,data,null);
    await account.save(data);
    // The old code can no longer open the new ciphertext even if cleanup fails.
    if(read(index+'.recovery')===wrap)globalThis.localStorage.removeItem(index+'.recovery');
    forget();
    return account;
  }
  function profile(index, key, salt, previous, data, mail=previous?JSON.parse(previous).mail:null) {
    let queue = Promise.resolve();
    const name = data.name;
    async function save(progress, nextMail=mail) {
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
        const next = JSON.stringify({ salt: encode(salt), iv: encode(iv), data: encode(new Uint8Array(encrypted)), ...(nextMail?{mail:nextMail}:{}) });
        await commit(index, previous, next);
        previous = next;mail=nextMail;
      });
      queue = task.catch(() => {});
      return task;
    }
    async function authorizeMail(pass){
      await queue;
      const raw=read(index);
      if(previous!==raw)throw conflict();
      const candidate=await derive(pass,salt,true);
      try{await readPacket(candidate,JSON.parse(raw),index)}
      catch{throw new Error('Revisa tu contraseña personal.')}
      return async function link(email,binding,hex,active){
        const mail=await sealMail(candidate,binding,await mailKey(hex));
        if(!active()||read(index)!==previous)throw conflict();
        await save({...data,recoveryEmail:email},mail);
        data.recoveryEmail=email;
      };
    }
    async function disconnectMail(pass,active){
      await authorizeMail(pass);
      if(!active())throw conflict();
      const clean={...data};
      delete clean.recoveryEmail;
      await save(clean,null);
      delete data.recoveryEmail;
    }
    return {data,save,authorizeMail,disconnectMail,remember:(group,active)=>remember(group,index,key,active),
      recovery:(pass,active)=>createRecovery(index,pass,active)};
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
    let index;
    try { index=await indexFor(groupId,name); }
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
  return {open,resume,consent,forget,recover,bindingId,mailBinding,resetByEmail};
})();

// Capa independiente del HTML que Muse exporta. Si el formato cambia,
// conservamos la página original. El acceso compartido sigue siendo local.
if (!document.documentElement.hasAttribute('data-nf-pilot')&&new URLSearchParams(location.search).get('clasico')==='1') return;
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
const pilot=document.documentElement.hasAttribute('data-nf-pilot');
const getId=u=>String(u).match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)(?:[/?#]|$)/)?.[1];
const photo=Array.from(document.querySelectorAll('style')).map(x=>x.textContent.match(/data:image\/webp;base64,[A-Za-z0-9+/=]+/)?.[0]).find(Boolean);
const wa=String(window.cablearExamen).match(/https:\/\/wa\.me\/(\d{10,15})\?text=/)?.[1];
const lessons=g=>[...g.grabaciones,...(g.grabacionesGrupo1||[])];
const validRow=q=>Array.isArray(q)&&q.length===5&&q.every(o=>typeof o==='string'&&o.trim())&&new Set(q.slice(1).map(o=>o.trim())).size===4;
if(!photo||(!pilot&&(!wa||!groups.length))||!groups.every(g=>g.id && g.clave && Array.isArray(g.grabaciones) &&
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
async function catalog(g,books=window.LIBROS,exams=window.EXAMENES){
  const sessions=await Promise.all(lessons(g).map(async r=>{
    const id=getId(r.u),book=books[id]||null;
    const parts=(r.partes||[{u:r.u,etiqueta:'Clase completa'}]).map(p=>({id:getId(p.u),name:p.etiqueta}));
    const bank=exams[id]||[];
    const special68=g.id==='g3'&&r.n===68&&await hashData(id)==='oGxee8DnKl74sME2edrZgv9jWZmDrvp801CFVP3TJtY=';
    const guide=special68?guide68:g.id==='g4'&&r.f.startsWith('11 dic 2026')&&r.t.includes('How Much')?guide29:null;
    const quiz=special68?exam68:(await Promise.all(bank.filter(validRow).map(async row=>{
      const fp=await hashData(row),edit=revisions[fp];
      if(edit?.hold)return null;
      return {q:edit?.question||row[0],opts:row.slice(1),key:(edit?.answer||1)-1,
        note:guide?.feedbackByHash[fp]||''};
    }))).filter(Boolean);
    return {id,n:r.n,t:r.t,f:r.f,legacy:!!g.grabacionesGrupo1?.includes(r),parts,book,quiz,
      edition:await hashData(quiz),guide,route:g.id==='g4'&&r.f.startsWith('3 dic 2026')&&r.t.includes('WH Questions')};
  }));
  return {id:g.id,nombre:g.nombre,nivel:g.nivel,wa:pilot?null:wa,sessions};
}
const mount=document.createElement('div');
mount.innerHTML='<div id="root"></div><dialog id="modal" aria-labelledby="modalTitle"></dialog><div id="feedback" role="status" aria-live="polite"></div>';
const newRoot=mount.firstElementChild, newModal=newRoot.nextElementSibling;

const paths={
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 cap:'m2 8 10-5 10 5-10 5z M6 10v6q6 5 12 0v-6 M22 8v7',
 exam:'M8 5H5v16h14V5h-3 M9 3h6v4H9z M8 14l3 3 5-6',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21a8 7 0 0 1 16 0',
 devices:'M16 11V4H2v13h10M5 20h6M8 17v3 M15 10h7v11h-7z M18 18h1',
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
function profileSaveMessage(){
  return saveError||(pending?'Guardando los cambios…':profile?.cloud?'Tus apuntes y viajes se guardan en tu cuenta.':'El avance se conserva en este navegador. Si borras sus datos, pierdes el perfil.');
}
function syncStatus(){
  const openProfile=$('#profileSaveStatus');
  if(openProfile&&profile)openProfile.textContent=profileSaveMessage();
  const note=$('#saveError');
  if(note){note.hidden=!saveError;note.innerHTML=saveError?esc(saveError)+' '+btn('saveAgain','Reintentar guardado','textbtn'):''}
  const stamp=$('#savedStatus');
  if(stamp)stamp.textContent=!profile?'':saveError?'Hay cambios pendientes de guardar.':pending?'Guardando…':profile.cloud?'Guardado en tu cuenta.':'Guardado en este navegador.';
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
const voiceIDs={"What is the weight of your load?":"118","How far is the nearest Love's?":"119","The nearest Love's is ten miles away.":"120","Turn off your headlights.":"121","Step down, please.":"122","Where are you headed?":"123","Where are you?":"124","I need you to do a brake test.":"125","Your mudflap is missing.":"126","I am out of hours.":"127","My boss told me.":"128","Why were you speeding?":"129","Your brakes are out of adjustment.":"130","Thank you, sir. I'll get it fixed right away.":"131","I did nothing wrong.":"132","I have been married for eleven years.":"133","Can I see your spare tire?":"134","Show me your seat belt.":"135","Check your tail lights.":"136","You are missing the bill of lading.":"137","How long have you been a B1 driver?":"138","I don't know.":"139","I know.":"140","Do you have a spare tire?":"141","I have been driving since six this morning.":"142","What color is your trailer?":"143","My trailer is white.":"144","Stop sign.":"145","No entry.":"146","Speed limit.":"147","Right turn.":"148","No passing.":"149","Deer crossing.":"150","Rock slide.":"151","Intersection.":"152","Turn right.":"153","The strongest.":"154","Air pressure.":"155","Windshield.":"156","I am out of diesel.":"157",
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
  const src=(pilot?'https://northfrontlanguagegroup.github.io/materiales/':'./')+'portal/audio/'+clip+'.mp3?v=2';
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
  modal.scrollTop=0;
}
modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()});
let activeDevice=null,cloud=null,cloudLoader=null;
// A late SDK must not replace a student's open class, notes or login form.
const livePage=!pilot&&css.hasAttribute('data-nf-live')&&location.origin==='https://northfrontlanguagegroup.github.io'&&
  /^\/materiales\/(?:index\.html)?$/.test(location.pathname);
const sharedGroup=()=>['g2','g3','g4','av'].includes(group?.id);
const onlineGroup=()=>cloud?.live&&sharedGroup();
const adminAvailable=()=>profile?.cloud&&profile.admin&&(pilot||cloud?.live);
let loadingAccount=true;
function connectionNotice(){
  if(!livePage||cloud)return '';
  return loadingAccount?'<p class="nf-connection small" role="status">Conectando con las cuentas de NorthFront…</p>':
    `<div class="nf-connection small" role="status">No se pudo conectar con los perfiles en línea. ${btn('accountRetry','Reintentar','textbtn')}</div>`;
}
function groupAccount(){
  if(profile||pilot||!sharedGroup())return '';
  if(!onlineGroup())return connectionNotice();
  return `<section class="nf-join" aria-label="Perfil de alumno">
    <span class="nf-join-icon">${icon('devices')}</span>
    <div><strong>Guarda tu avance en NorthFront</strong><p class="sub">Continúa tus clases y viajes desde tu celular o computadora.</p></div>
    <div class="nf-join-actions">${btn('onlineCreate','Crear perfil','btn solid')}${btn('cloud','Ya tengo cuenta','textbtn')}</div></section>`;
}
function refreshAccess(){
  const gate=$('#nf-gate-account'),join=$('#nf-group-account');
  if(gate)gate.innerHTML=cloudButton();
  if(join)join.innerHTML=groupAccount();
  if(modal.open&&$('#nf-connect-profile'))profileView();
}
function pilotAccess(){
  const gate=$('.gateBox');
  if(!pilot||!gate||group)return;
  gate.innerHTML=`<div class="eyebrow">Aula privada · NorthFront</div>
    <h1>Tu cuenta NorthFront</h1>
    <p class="muted">Guarda tus apuntes, favoritos y viajes. Entra con el mismo correo para continuar en otro dispositivo.</p>
    <div class="nf-entry-buttons">${cloud?
      btn('cloud','Entrar con mi correo','btn primary full','','id="cloudEntry"')+btn('pilotNew','Crear mi cuenta','btn outline full')+
      btn('pilotForgot','Olvidé mi contraseña','textbtn full'):
      '<p role="status">Conectando con el aula…</p>'}</div>
    <div class="gateFoot">${icon('lock','small')}Prueba por invitación · Tus datos del aula actual se conservan.</div>`;
}
function cloudButton(){
  if(!cloud)return connectionNotice();
  if(cloud.live&&group&&!sharedGroup())return '';
  return btn('cloud','Entrar con mi correo','btn outline full','','id="cloudEntry"');
}
async function setupCloud(){
  if(!cloudLoader){
    const src=new URL(document.querySelector('script[src*="portal/aula.js"]').src);
    cloudLoader=import(new URL('cloud/access.js'+src.search,src).href).then(module=>module.connect({
      modal,modalBox,btn,blank,active:()=>!profile,
      isGroupKey:pass=>groups.some(g=>g.clave===pass.trim()),
      expire(){
        if(!profile?.cloud)return;
        profile.stop();void cloud?.quit();login();toast('Tu sesión cambió o terminó. Vuelve a entrar con tu correo.');
      },
      async accept(account){
        const seq=epoch;
        const form=modal.open?modal.querySelector('#cloudForm'):null;
        // Only the server issues the teacher flag. Pages continues to use
        // today's Muse export, including updates since the pilot snapshot.
        const room=pilot||cloud?.live?await account.classroom():null;
        const materials=pilot?room:null;
        const target=pilot?materials?.group:groups.find(g=>g.id===account.group);
        if(!target||target.id!==account.group||!target.grabaciones?.length)throw Error('NF_ENROLLMENT');
        const found=await catalog(target,materials?.books,materials?.exams);
        if(profile||seq!==epoch||(form&&(!modal.open||!form.isConnected)))throw Error('NF_SESSION');
        profile=account;group=found;state=account.data;current=run=summary=null;epoch++;
        query=saveError='';view='lessons';onlyStars=false;scrollList=0;
        modal.close();home();watchUpdates();
        if(account.admin&&location.hash==='#alumnos')void openAdmin();
      }
    }));
  }
  cloud=await cloudLoader;
  loadingAccount=false;
  if(pilot&&!cloud)throw Error('NF_CONFIG');
  pilotAccess();
}
async function leaveAccount(){
  if(!profile?.cloud)return;
  profile.stop();modal.close();
  setPage('<main class="wrap main"><p role="status">Cerrando sesión…</p></main>');
  await cloud.quit();
}
function guardPage(){
  // Use a single navigation entry. Do not add history for every answer.
  try{if(!history.state?.nfInside)history.pushState({nfInside:true},'')}catch{}
}
function signOutDevice(){
  const token=activeDevice;
  activeDevice=null;
  if(token)Vault.forget(token);
}
const showPersonal=(plural=false)=>`<label class="reveal" for="showPersonal"><input type="checkbox" id="showPersonal">Mostrar contraseña${plural?'s':''}</label>`;
function rememberBox(){
  return `<div class="nf-device"><label class="reveal" for="rememberProfile"><input id="rememberProfile" type="checkbox" ${activeDevice?'checked':''}>Mantener mi sesión 30 días</label>
    <p class="tiny muted">Solo en tu teléfono personal. Quien use este navegador podrá entrar a tu perfil.</p></div>`;
}
async function setRemember(account,enabled,isActive){
  if(!enabled){signOutDevice();return true}
  try{
    const target=groups.find(g=>g.id===group.id);
    const token=await account.remember(target,isActive);
    if(!token||!isActive()){if(token)Vault.forget(token);return false}
    activeDevice=token;return true;
  }catch{return false}
}
async function initialScreen(){
  const token=pilot?null:Vault.consent();
  if(profile?.cloud)profile.stop();
  login();
  if(!pilot&&mailAvailable&&new URLSearchParams(location.search).get('prueba')==='correo')return deliveryCheck();
  const seq=epoch;
  try{
    await setupCloud();
    if(epoch!==seq||group){refreshAccess();return}
    if(cloud){
      if(await cloud.resume(()=>epoch===seq&&!group))return;
      if(epoch!==seq||group)return;
    }
    refreshAccess();
  }catch{
    loadingAccount=false;
    if(!cloud)cloudLoader=null;
    if(epoch!==seq||group){refreshAccess();return}
    if(pilot&&!cloud){
      const box=$('.nf-entry-buttons');
      if(box)box.innerHTML='<p class="error" role="alert">No se pudo iniciar el acceso. Revisa tu conexión.</p>'+btn('pilotRetry','Volver a intentar','btn primary full');
      return;
    }
    if(cloud){
      login();toast('Revisa tu acceso en línea y vuelve a entrar con tu correo.');return;
    }
    refreshAccess();
  }
  if(!token||epoch!==seq||group||(cloud?.live&&location.hash==='#alumnos'))return;
  setPage('<main tabindex="-1" class="wrap main"><p class="loading" role="status">Abriendo tu perfil…</p></main>');
  try{
    const result=await Vault.resume(groups,token);
    const found=await catalog(result.group);
    if(epoch!==seq)return;
    if(Vault.consent()!==token)throw new Error();
    activeDevice=token;profile=result.account;state=profile.data;group=found;
    scrollList=0;home();watchUpdates();
  }catch{
    if(epoch!==seq)return;
    try{Vault.forget(token)}catch{}
    login();toast('Vuelve a entrar para abrir tu perfil en este navegador.');
  }
}
function recoveryForm(reset){
  modalBox(reset?'Recuperar mi perfil':'Código de recuperación',`<form id="recoveryForm" class="stack" data-reset="${reset}">
    ${reset?`<p class="sub">Usa el código que guardaste en Mi perfil. Funciona en el mismo navegador mientras se conserven sus datos.</p>
      <div><label for="alias">Tu alias</label><input id="alias" autocomplete="username" required minlength="2" maxlength="28"></div>
      <div><label for="rescue">Código de recuperación</label><input id="rescue" spellcheck="false" autocomplete="off" autocapitalize="characters" maxlength="60" placeholder="8 grupos de 4 caracteres" required></div>`:
      `<p class="sub">Confirma tu contraseña para crear un código de un solo uso. Funciona en este navegador mientras conserves los datos de tu perfil. Si generas otro, el anterior deja de funcionar.</p>`}
    <div><label for="personal">${reset?'Nueva contraseña':'Contraseña actual'}</label><input id="personal" type="password" autocomplete="${reset?'new':'current'}-password" required minlength="8" maxlength="128"></div>
    ${reset?'<div><label for="again">Repite la contraseña nueva</label><input type="password" autocomplete="new-password" id="again" minlength="8" maxlength="128" required></div>':''}
    ${reset&&mailAvailable?'<p class="tiny muted">Al usar el código local deberás volver a vincular tu correo.</p>':''}
    ${showPersonal(reset)}<div class="error" role="alert"></div><button class="btn primary" type="submit">${reset?'Guardar contraseña nueva':'Generar mi código'}</button>
    ${btn('profile','Volver a Mi perfil','textbtn')}</form>`);
}
function displayCode(code){
  modalBox('Guarda tu código',`<div class="stack">
    <p>Solo se mostrará esta vez. Guárdalo en un lugar privado junto con tu alias. No lo compartas con nadie.</p>
    <code id="myRecovery">${esc(code)}</code>
    <p class="sub">Si olvidas la contraseña, abre Mi perfil y elige «Tengo un código de recuperación». El código no restaura los datos borrados del navegador.</p>
    ${btn('copyCode','Copiar código','btn outline full')}${btn('close','Listo','btn primary full')}</div>`);
}
// Only compare published class resources on the student's own device.
function releases(){
  return Object.fromEntries(group.sessions.map(s=>[s.id,[s.edition,s.book||'',s.parts.map(p=>p.id).join(',')].join('|')]));
}
function watchUpdates(){
  if(profile&&!state.publications){state.publications=releases();record()}
}
function changesNotice(){
  if(!profile||!state.publications)return '';
  const now=releases();
  const updates=group.sessions.filter(s=>state.publications[s.id]!==now[s.id]);
  if(!updates.length)return '';
  const s=updates[0];
  return `<section class="nf-news"><div><strong>${updates.length===1?'Novedad de tu grupo':updates.length+' sesiones con novedades'}</strong>
    <p class="small">Sesión ${s.n} · ${esc(s.t)}</p></div>
    <div class="actions">${btn('session','Abrir sesión','btn solid',s.n)}${btn('seenUpdates','Marcar como visto','textbtn')}</div></section>`;
}
function login(){
  activeDevice=null;
  liveLab=null;epoch++;group=profile=current=run=summary=null;state=blank();query=saveError='';view='lessons';onlyStars=false;
  modal.close();$('#feedback').textContent='';
  setPage(`<main tabindex="-1" class="entry"><section class="cover" aria-label="NorthFront">
   <div class="mast">${logo}<small>Inglés para<br>operadores B1</small></div>
   <div><p class="slogan">Su trabajo cruza la frontera.<br><span class="gold">Su inglés también puede.</span></p><p class="location">${icon('pin','small')} Nuevo Laredo, Tamaulipas</p></div>
  </section><section class="gate"><div class="gateBox">
   <div class="eyebrow">Área del alumno</div>
   <h1>Entra a tu grupo</h1>
   <p class="muted">${livePage||cloud?.live?'Si es tu primera vez, entra con la contraseña de tu grupo y elige «Crear perfil». Si ya tienes cuenta, entra con tu correo.':'Repasa tus clases, practica inglés en la cabina de voz y prepara tu próximo examen.'}</p>
   <form id="access"><label for="groupKey">Contraseña del grupo</label>
   <div class="pass"><input type="password" id="groupKey" autocomplete="off" autocapitalize="off" spellcheck="false" required placeholder="Escribe tu contraseña" maxlength="150">
   </div><label class="reveal" for="showPassword"><input type="checkbox" id="showPassword">Mostrar contraseña</label>
   <div class="error" role="alert"></div><button class="btn primary full" type="submit">Entrar al aula ${icon('arrow')}</button></form>
   <div id="nf-gate-account">${cloudButton()}</div>
   <div class="gateFoot">${icon('lock','small')}Si olvidaste tu contraseña, pídesela al profesor.</div>
  <a href="?clasico=1" class="classic">Abrir vista clásica</a></div></section></main>`);
  pilotAccess();
}
function shell(inner){
  const label=state.name||'Mi perfil';
  return `<header class="top"><div class="wrap bar">
    ${btn('home',logo,'','','aria-label="NorthFront, inicio del grupo"')}
    <div class="label grow">${esc(group.nombre)} · ${esc(group.nivel)}</div>
    <div class="end">${btn('profile',`<span class="avatar">${profile?.cloud?cloud.badge(profile.badge):state.name?esc(state.name.slice(0,1)):icon('user')}</span><span>${esc(label)}</span>`,'user')}
    ${btn('exit',icon('exit'),'circle','','title="Salir del grupo" aria-label="Salir del grupo"')}</div>
  </div></header>
  <main class="wrap main" tabindex="-1"><div id="saveError" class="notice" role="alert" ${saveError?'':'hidden'}>${esc(saveError)}</div>${inner}</main>
  <footer class="wrap footer"><span>Su trabajo cruza la frontera. Su inglés también puede.</span>${btn('exit',icon('exit','small')+'Cambiar de grupo','textbtn')}</footer>`;
}
function enter(g){
  epoch++;group=g;view='lessons';state=blank();query='';onlyStars=false;scrollList=0;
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

// Load the illustrated garage and route exercises only when a student opens Career.
let careerAssets;
async function career(){
  const lab=$('#lab');
  lab.innerHTML='<p class="loading" role="status">Preparando tu viaje…</p>';
  if(!careerAssets){
    const src=new URL(document.querySelector('script[src*="portal/aula.js"]').src);
    const asset=name=>new URL('career/'+name+src.search,src).href;
    const styles=new Promise((resolve,reject)=>{
      const sheet=document.createElement('link');
      sheet.rel='stylesheet';sheet.href=asset('career.css');
      sheet.onload=resolve;sheet.onerror=()=>{sheet.remove();reject(new Error('Estilos de carrera'))};
      document.head.append(sheet);
    });
    careerAssets=Promise.all([import(asset('game.js')),import(asset('workshop.js')),import(asset('cities.js')),import(asset('scenes.js')),import(asset('arcade.js')),styles]);
  }
  try{
    const [game,workshop,cities,scenes,arcade]=await careerAssets;
    if(!lab.isConnected||liveLab!=='career')return;
    game.startCareer({lab,group,state,profile,record,speaker,stopVoice,icon,esc,toast,progress,shuffle,exitLab,goLab,missions,newG4,roads,g3Cards,g3Reference,
      ...workshop,...cities,...scenes,...arcade});
  }catch(error){
    careerAssets=null;
    console.error('Modo carrera',error);
    if(lab.isConnected){
      lab.innerHTML='<section class="stack"><h1>Falta cargar el viaje</h1><p>Verifica tu conexión para abrir Modo carrera.</p><div class="actions">'+btn('career','Volver a intentar','btn primary')+btn('home','Volver al aula')+'</div></section>';
    }
  }
}

let advancedAssets;
async function advancedLab(route){
  if(group.id!=='av')return;
  const lab=$('#lab');
  lab.innerHTML='<p class="loading" role="status">Preparando tu práctica…</p>';
  if(!advancedAssets){
    const src=new URL(document.querySelector('script[src*="portal/aula.js"]').src);
    const asset=name=>new URL('advanced/'+name+src.search,src).href;
    const styles=new Promise((resolve,reject)=>{
      const link=document.createElement('link');
      link.rel='stylesheet';link.href=asset('lab.css');link.onload=resolve;
      link.onerror=()=>{link.remove();reject(new Error('Estilos de Avanzado'))};
      document.head.append(link);
    });
    advancedAssets=Promise.all([import(asset('lab.js')),import(asset('content.js')),styles]);
  }
  try{
    const [app,data]=await advancedAssets;
    if(!lab.isConnected||liveLab!==route)return;
    app.advancedPractice({lab,route,state,profile,record,esc,icon,toast,progress,shuffle,exitLab,
      onRelease:fn=>{releaseMedia=fn},goLab,...data});
  }catch(error){
    advancedAssets=null;
    console.error('Práctica avanzada',error);
    if(lab.isConnected)lab.innerHTML='<div class="stack"><h1>Falta cargar la práctica</h1><p>Revisa tu conexión y vuelve a intentarlo.</p>'+btn(route,'Reintentar','btn primary')+btn('labExit','Volver al aula')+'</div>';
  }
}

function labDeck(){
  const m=training();
  const cards=state.repairs||{};
  const count=group.sessions.reduce((n,s)=>n+(cards[s.id]?.edition===s.edition?cards[s.id].ids.length:0),0);
  const pick=group.sessions.find(s=>s.quiz.length);
  const tile=(a,art,title,desc,tone='')=>btn(a,`<span class="miniArt ${tone}">${art}</span><span class="grow"><strong>${title}</strong><small>${desc}</small></span>${icon('next')}`,'nfTile');
  const careerArt=`<svg viewBox="0 0 56 36" aria-hidden="true"><path d="M9 28h38" stroke="#8ea2be" stroke-width="2"/><rect x="4" y="6" width="28" height="18" rx="2" fill="#fff"/><path d="M34 24V7h8l7 11 3 1v6H34" fill="#ffc04d"/><path fill="#224a6b" d="M37 10h4l4 7h-8Z"/><path d="M7 17h20" stroke="#188577" stroke-width="3"/><g fill="#142c41" stroke="#fff" stroke-width="2"><circle cx="12" cy="25" r="4"/><circle cx="22" cy="25" r="4"/><circle cx="35" cy="25" r="4"/><circle cx="46" cy="25" r="4"/></g></svg>`;
  return `<section class="nflabs" aria-label="Zona de práctica"><div class="nfheading"><h2>Zona de práctica</h2><small>Sin gastar intentos</small></div><div class="dock lessonsDock">
   ${tile('route',roadBadge,'En ruta con el oficial',group.id==='av'?'2 recorridos · 96 casos':group.id==='g3'?'Reto DOT · 15 paradas':state.routeScore?'Mejor vuelta · '+state.routeScore+'/6':roads[routeKey()].title,'mint')}
   ${m?tile('mission',soundBadge,'Cabina de voz',state.cabinScores?.[m[0]]?'Mejor vuelta · '+state.cabinScores[m[0]]+'/'+m[3].length:m[2]):''}
   ${tile('career',careerArt,'Modo carrera','Rutas, juegos y taller','night')}
   ${pick?tile('remedial',icon('exam'),count?'Repasar errores':'Práctica rápida',count?count+' por reforzar':'5 preguntas','honey'):''}
  </div>
    ${group.id==='av'?btn('life',`<span class="adv-globe">${icon('book')}</span><span class="grow"><strong>Inglés para la vida diaria</strong><small>16 temas · 288 palabras y expresiones · Conversación y escritura</small></span>${icon('arrow')}`,'adv-entry'):''}
    </section>`;
}

function goLab(route){
  if(!current&&!liveLab)scrollList=window.scrollY;
  liveLab=route;
  setPage(shell('<div id="lab"></div>'));
  if(group.id==='av'&&(route==='route'||route==='life')){advancedLab(route);return}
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
function showClassroom(){
  history.replaceState(history.state,'',location.pathname+location.search);
  home();
}
async function openAdmin(){
  if(!adminAvailable()||!group||current||liveLab)return;
  const owner=profile;
  if(!document.querySelector('#nf-admin-style')){
    const style=document.createElement('link');
    style.rel='stylesheet';style.id='nf-admin-style';style.href='./portal/cloud/admin.css';document.head.append(style);
  }
  try{
    const {startAdmin}=await import('./cloud/admin.js');
    if(owner!==profile||current||liveLab||modal.open)return;
    history.replaceState(history.state,'',location.pathname+location.search+'#alumnos');
    setPage(`<header class="top"><div class="wrap bar">
      ${btn('adminHome',logo,'','','aria-label="NorthFront, volver al aula"')}
      <div class="label grow">Administración</div>
      <div class="end">${btn('adminHome','Mi aula','textbtn')}${btn('exit',icon('exit'),'circle','','aria-label="Cerrar sesión"')}</div>
    </div></header><main id="nf-admin" class="wrap" tabindex="-1"></main>`);
    const node=$('#nf-admin');
    startAdmin({node,owner,modal,modalBox,esc,active:()=>profile===owner&&node.isConnected});
  }catch{toast('No se pudo cargar el panel. Vuelve a intentarlo.')}
}
function home(restore=false){
  guardPage();
  liveLab=null;
  current=run=summary=null;
  const list=group.sessions,s=list.find(x=>x.id===state.recent)||list[0], [en,es]=split(s);
  const nav=[['lessons','Sesiones','list',list.length],['books','Materiales','book',list.filter(x=>x.book||x.guide).length],['exams','Exámenes','exam',list.filter(x=>x.quiz.length).length]];
  setPage(shell(`${adminAvailable()?'<section class="nf-teacher"><span>'+icon('cap')+' Acceso de profesor</span>'+btn('admin','Administrar alumnos','btn solid')+'</section>':''}<div id="nf-group-account">${groupAccount()}</div>${changesNotice()}<section class="banner">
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
    <p class="sub">${profile?.cloud?'Se guardan en tu cuenta NorthFront.':profile?'Se guardan en tu perfil de este navegador.':'Son temporales. Descarga tus apuntes antes de cambiar de perfil, salir del grupo o recargar la página.'}</p>
    ${btn('saveNotes',profile?'Guardar apuntes':'Guardar durante esta visita','btn primary')}
    ${profile?'':btn('exportNotes',icon('down')+'Descargar mis apuntes','btn outline')}</div>`);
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
  if(current.guide===guide68)return reader68();
  const guide=current.guide,l=guide.sections[lesson],total=guide.sections.length;
  const pocket=(pilot?'https://northfrontlanguagegroup.github.io/materiales/':'./')+'portal/how-much.pdf';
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
// Hand-drawn DOT training diagrams. No external assets or shared SVG IDs.
function art68(id){
  const ink='#102940',tire='#0c1c2c',sky='#c4e4dc',teal='#08766e',mint='#78d0b8',
    gold='#ffbe43',red='#d63d30',orange='#ff6940',steel='#8ba8b7',ice='#e1eeee',white='#fff',black='#101820';
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const p=(fill,d)=>`<path fill="${fill}" d="${d}"/>`;
  const l=(s,w,d)=>`<path stroke="${s}" stroke-width="${w}" d="${d}" fill="none"/>`;
  const r=(f,x,y,w,h,a=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}"/>`;
  const c=(f,x,y,t)=>`<circle cx="${x}" cy="${y}" r="${t}" fill="${f}"/>`;
  const g=(t,v)=>`<g transform="${t}">${v}</g>`;
  const at=(x,y,k,v)=>g(`translate(${x} ${y}) scale(${k})`,v);
  const value=(str,x,y,h,w,f)=>`<text text-anchor="middle" x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="${h}" font-weight="700" fill="${f}" lengthAdjust="spacingAndGlyphs" textLength="${w}">${str}</text>`;
  // The sign lettering is outlined so the printed and on-screen forms stay identical.
  const letters={
    S:'M15 5 11 7Q10 3 6 4Q3 6 7 8C12 9 16 10 15 15C14 22 2 23 0 15L4 13Q6 18 10 16Q13 14 8 12Q-1 10 1 4Q3 -1 9 0Q13 0 15 5Z',
    T:'M0 0H14V4H9V20H5V4H0Z', O:'M0 7Q0 0 7 0Q14 0 14 7V13Q14 20 7 20Q0 20 0 13ZM4 7V13Q4 16 7 16T10 13V7Q10 4 7 4T4 7Z',
    P:'M0 0H8C16 0 16 13 8 13H4V20H0ZM4 4V9H8C11 9 11 4 8 4Z',E:'M1 0H14V4H5V8H12V12H5V16H14V20H1Z',
    D:'M0 0H7Q14 0 14 8V12Q14 20 7 20H0ZM4 4V16H7Q10 16 10 12V8Q10 4 7 4Z',
    L:'M1 0H5V16H14V20H1Z',I:'M0 0H4V20H0Z',M:'M0 20V0H4L8 11L12 0H16V20H12V10L9 17H7L4 10V20Z',
    5:'M2 0H14V3.5H5L4.6 7C10 4 16 8 15 14Q14 20 7.5 20Q1.5 20 0 15L4 14C5 18 11 17 11 13C11 9 6 8 4 11L0.5 10Z'
  };
  function word(str,y,w,h){
    let x=0,out='';
    for(const i of str){out+=`<path fill-rule="evenodd" d="${letters[i]}" transform="translate(${x})"/>`;x+=i==='I'?8:i==='M'?20:18}
    return g(`translate(${300-w/2} ${y}) scale(${w/(x-4)} ${h/20})`,out);
  }
  function clouds(){
    return r(sky,0,0,600,300)+p('#e6eed8','M0 70Q165 90 329 62T600 67V260H0Z')+
     p('#fff0cb','M0 113Q110 97 210 114T600 103V260H0Z')+
     p('#fff9e5','M21 36H148Q144 29 124 30C113 10 88 9 79 24Q60 18 54 29Q33 28 21 36ZM318 69H447Q440 59 411 61Q402 47 384 56Q370 31 347 58Q331 58 318 69Z');
  }
  function desert(){
    return p('#e9b581','M0 151L72 126 88 101 126 99 138 116 160 120 189 139 248 131 290 143 342 135 378 107 424 103 450 132 492 142 518 122 564 118 581 101 600 101V222H0Z')+
     p('#cf8763','M0 152L92 133 108 111 126 99 138 116 160 120 155 147 212 160 331 142 395 136 410 124 424 103 451 133 544 142 563 118 580 126 600 107V227H0Z')+
     p('#628483','M0 157L60 148 129 168 212 149 278 161 390 154 445 169 538 148 600 155V222H0Z')+
     p('#efbb74','M0 172Q67 168 190 182T600 166V248H0Z');
  }
  const cactus=(x,y,k)=>at(x,y,k,`<path d="M0 0V-66M0-26H-10Q-16-26-16-34V-45M0-38H13Q19-38 19-46V-54" stroke="#306160" stroke-linecap="round" stroke-width="8" fill="none"/>`);
  const wheel=(x,y,k=1)=>at(x,y,k,c(tire,0,0,17)+c('#273e51',0,0,13)+c(ice,0,0,10.5)+c(steel,0,0,8.5)+c(ink,0,0,4.5)+c(ice,0,0,3)+repeat(8,i=>g('rotate('+45*i+')',c(ink,7,0,1.12))));
  function truck(info){
    const box=r('#95adbc',24,96,392,93,2)+r('#fbfffa',27,99,386,84)+r('#e6efee',27,167,386,14)+
      repeat(23,i=>r('#dae8e8',40+i*16,103,1.5,75))+r('#f6ffff',24,97,392,3)+r('#91aeb9',25,100,391,1)+
      r(ice,25,183,390,4)+repeat(20,i=>r('#ce3f32',25+i*20,183,9,3))+
      [26,216,408].map(x=>r(gold,x,101,6,3,1)).join('')+r(red,24,174,4,7)+
      (info?r(ink,118,114,203,52,9)+r(mint,130,128,25,24,2)+p('#266e6a','M130 128L142 122L155 128L143 135Z')+
        p('#54b6a4','M130 128L143 135V157L130 151Z')+p('#a4ebd3','M143 135L155 128V151L143 157Z')+
        value('78,000 lb',235,151,32,139,white):p(teal,'M144 162L167 121H191L168 162ZM176 162L199 121H224L201 162Z')+p(gold,'M210 162L233 121H246L223 162Z'));
    const cab=p(red,'M421 195V117Q421 108 430 108H463Q474 108 483 118L501 130L517 162L560 167Q568 169 568 179V211H422Z')+
      p(orange,'M424 115Q425 111 430 111H463L499 131L506 145H448L434 151H424Z')+
      p('#941e2d','M421 187L449 187V178H508L522 197H450V207H422Z')+
      p(ice,'M424 179H449L454 172H512L515 175H455L450 182H424ZM500 129L515 161H519L502 129Z')+
      p(ink,'M462 135H495L505 162H462Z')+p('#2c5770','M465 138H491L498 156H465Z')+
      p('#5286a0','M469 138H484L474 156H465V149Z')+r(tire,431,125,18,12,3)+r('#345565',433,127,14,8,2)+
      r(ice,451,122,55,5,1)+[458,470,482,494].map(x=>r(gold,x,122,6,3,1)).join('')+
      r(ink,420,98,8,73,1)+r(ice,421,98,4,67)+r(steel,419,145,10,30,2)+r(white,421,146,3,27)+
      r(ink,458,131,2,61)+r(ink,464,165,10,3,1)+r(ink,496,150,3,44)+r(steel,491,144,10,14,2)+
      p(orange,'M514 165L562 169V182L516 179Z')+r(steel,561,167,10,39,2)+r(ink,564,172,5,29)+
      r(ice,558,202,17,13,1)+r(white,559,202,15,4)+r(gold,555,187,9,9,2)+
      r(steel,416,193,60,23,7)+r(ice,418,196,56,9,3)+l('#4a6a7c',3,'M428 193V216M465 193V216')+
      r(ice,479,192,27,24,2)+l(steel,4,'M480 198H505M480 208H505')+
      p(ink,'M511 212Q512 189 534 189T557 212Z')+l(orange,5,'M511 209Q514 187 534 187T558 209');
    return p(ink,'M25 189H412V195H557V211H317V201H54V204H26ZM25 191V213H34V191M248 190V209H258V190M243 207V211H263V207M41 189V221H46V189M306 190V221H312V190')+
      l(ink,4,'M222 193L251 207L279 192')+box+cab+[66,102,336,373,534].map(x=>wheel(x,211)).join('');
  }
  const street=r('#415c70',0,218,600,82)+r('#e5e6d4',0,225,600,3)+r('#273e53',0,253,600,47)+
    p('#ffcc6c','M0 279H126L112 286H0ZM185 279H372L358 286H171ZM432 279H600V286H418Z');
  let label,art;
  switch(id){
    case 'rig':
      label='Caja de 53 ft de largo con una carga de 78,000 lb.';
      art=clouds()+c('#ffd265',510,64,44)+desert()+cactus(587,183,.9)+street+
        p('#142c42','M9 236L55 227 563 221 587 234 480 242 31 242Z')+truck(true)+
        l(ink,2.5,'M24 87V49M416 87V49M24 61H416')+p(ink,'M24 61L37 54V68ZM416 61L403 54V68Z')+
        r(ink,164,35,112,51,9)+r(gold,166,37,108,47,7)+value('53 ft',220,71,31,80,ink);
      break;
    case 'truckstop':{
      label='Camión junto a una estación. Una señal azul con una bomba de combustible marca 10 mi.';
      const pump=(x,y)=>at(x,y,1,r(ink,-13,0,26,52,3)+r('#f6fbf5',-11,2,22,46,2)+r(ink,-8,6,16,13,1)+r(mint,-6,8,12,6)+r(red,-11,23,22,24)+l(ink,2.5,'M10 34Q20 48 20 36L19 13L12 7'));
      const fan=(x,y,k)=>at(x,y,k,p('#718d8c','M-3 80L-1 0H1L3 80Z')+repeat(3,i=>g('rotate('+120*i+')',p('#fffef6','M0 0L-6 -12L0 -45L1 -17Z')))+c(ink,0,0,3));
      const station=r('#547880',399,127,201,82)+r('#fee8c6',417,135,183,74)+
        repeat(5,i=>r('#244b5e',426+i*37,146,32,39)+p('#3e6c75',`M${426+i*37} 146h30l-19 39h-11Z`))+
        r('#d1c0a0',328,206,272,12)+r(teal,375,100,14,103)+r(teal,550,100,14,103)+
        p('#235669','M316 91L532 72L600 87V111L381 127L316 116Z')+
        p(teal,'M316 91L532 72V100L316 116Z')+p('#064b4e','M532 72L600 87V111L532 100Z')+
        p(gold,'M316 106L532 89L600 102V107L532 95L316 112Z')+
        l(ice,3,'M365 116L392 114M458 109L484 107M536 106L564 109')+
        [366,459,548].map(x=>pump(x,155)).join('')+r('#f9d17a',335,204,255,5);
      art=clouds()+c('#ffd264',287,69,47)+desert()+fan(212,88,.9)+fan(265,110,.55)+cactus(315,190,.52)+station+street+
        r('#517384',54,124,8,103)+r('#517384',142,124,8,103)+r(white,22,24,160,132,11)+r('#135399',26,28,152,124,8)+
        at(86,40,1,r(white,-4,0,36,57,4)+r('#135399',1,6,26,17,2)+r(white,-10,53,48,6,1)+l(white,5,'M30 37C51 36 35 52 47 52C56 52 51 25 51 16L40 5')+r(white,45,13,8,12,2))+
        value('10 mi',102,140,36,100,white)+p(ink,'M141 247L175 237L460 236L507 246L450 251H174Z')+at(146,104,.605,truck(false));
      break;
    }

    case 'bay':{
      label='Un tractocamión avanza hacia un carril techado. Un oficial con chaleco le indica la entrada.';
      const booth=r('#18445a',0,81,109,156)+r('#f8f1d9',0,87,103,143)+r(ink,0,99,86,78)+
        r('#3b657a',0,105,79,66)+p('#628ea2','M0 105H55L13 171H0ZM63 105H73L32 171H22Z')+
        r(ink,47,100,5,77)+r(teal,0,190,103,16)+r('#96afac',0,211,103,19)+r('#0b3c4a',0,79,114,13)+
        r('#14263b',0,173,93,8)+r('#e5a043',85,165,13,80,5)+r(white,85,183,13,10);
      const building=p('#234555','M0 0H600V70L342 96L0 63Z')+
        p('#467584','M0 56L340 84L600 55V39L340 63L0 33Z')+
        l('#8aa8a8',3,'M111 58L335 87L162 41M335 87L485 46L564 52')+
        l('#fff5cd',6,'M71 60L136 66M248 55L314 60M401 70L455 64')+
        r(teal,0,0,600,41)+r(gold,0,32,600,7)+r('#10303f',0,40,600,6)+
        r('#183b50',0,0,26,240)+r('#183b50',552,36,48,207)+r('#436b74',552,36,13,207)+
        r(ink,117,13,63,42,8)+r('#234b51',122,18,53,32,4)+
        p('#76ebb2','M143 20H154V31H166L149 47L131 31H143Z');
      const tractor=p('#153147','M250 132L466 153V205L321 230L222 228Z')+
        p('#f2f1da','M312 81L468 116V184L312 196Z')+p('#b6cfd1','M312 187L468 180V191L312 204Z')+
        repeat(9,i=>l('#a2b9c1',1.5,`M${368+i*11} ${95+i*2.45}L${368+i*11} ${190-i*.75}`))+
        l('#e74c39',2,'M366 192L467 185')+
        [371,391,434,449].map((v,i)=>g(`translate(${v} ${i<2?210:202}) scale(.64 1)`,wheel(0,0,i<2?.86:.68))).join('')+
        r(ink,173,192,43,58,11)+r(ink,292,187,39,62,10)+at(330,225,1,g('scale(.65 1)',wheel(0,0,1.28)))+
        p('#a5272a','M178 206V102L204 74H309L365 96V203L342 212L293 212Z')+
        p(red,'M184 103L204 74H309L357 96V176L300 197L178 174Z')+
        p(orange,'M186 106L205 75H298L307 107H186ZM304 82L341 98L341 105L315 103Z')+
        p('#e1eeea','M166 106L188 100H319L327 107H166Z')+
        p(ink,'M182 109H306L321 162H166Z')+
        p('#2a536b','M186 114H242V155H172ZM248 114H303L315 155H248Z')+
        p('#5287a1','M220 114H239L207 155H188ZM279 114H293L261 155H248V151Z')+
        p(ink,'M318 111L345 116V151L330 157Z')+
        p(steel,'M328 164L357 156V160L330 168Z')+
        l(ice,3,'M169 131H153V157M315 131H335V154')+r(steel,146,127,13,28,3)+r(steel,330,127,13,28,3)+
        r(ink,350,79,8,119)+r(steel,352,79,4,118)+
        [203,225,247,269,291].map(x=>r(gold,x,101,11,5,2)).join('')+
        p(orange,'M166 162H321L333 179L315 209H156Z')+
        p(red,'M165 168L209 170L215 217L158 212ZM317 168L275 171L269 217L321 212Z')+
        r(ice,199,169,88,57,8)+r(ink,204,173,78,50,5)+repeat(8,i=>r(steel,208+i*9,175,4,46,1))+
        r(steel,155,196,43,24,5)+r(steel,288,196,43,24,5)+r(white,159,199,33,11,2)+r(white,292,199,33,11,2)+
        r(gold,158,212,32,6,2)+r(gold,292,212,32,6,2)+
        r(steel,151,221,180,17,3)+r(white,151,221,180,5,1)+r(ink,219,229,43,10,2);
      const officer=p(ink,'M448 300L452 234L459 162L497 150L535 168L560 229L539 257L542 300Z')+
        p('#bb734a','M476 118L482 149L497 161L508 144L507 112Z')+
        p('#e19a66','M466 103L497 99L504 111V123L493 137H471L466 124L459 122L465 113Z')+
        p(ink,'M457 106L444 99L465 97Q471 80 495 85Q514 86 514 107L507 120H499V108Z')+
        p('#2c5062','M473 94Q481 84 497 89L510 100L471 99Z')+
        p(ink,'M464 109L481 110L478 118H466ZM480 111L497 110V113H480Z')+c('#ffbc71',496,116,4)+
        p('#d4eb4f','M451 159L479 146L494 165L508 147L535 161L524 208L535 253L499 263L447 248L461 191Z')+
        p('#356573','M478 145L494 171L508 146L498 191L491 201Z')+
        l('#fffff2',7,'M465 155L481 203L472 250M522 156L506 203L516 254M453 220L530 228')+
        p(ink,'M463 152L420 167L415 156L387 170L416 203L461 191Z')+
        p('#e39a69','M393 177L380 152L378 139L364 131Q362 125 367 126L380 129L371 123Q369 119 374 120L386 126L384 119Q386 115 389 120L394 132L394 146L409 166Z')+
        p('#376477','M542 172L556 206L547 225L519 216L528 192Z')+
        p('#092134','M478 208L516 194L533 247L497 257Z')+p(ice,'M484 212L512 202L524 243L500 250Z')+
        p('#d58d59','M551 217L554 230Q552 249 522 245L508 242L506 228L521 231L531 224L537 209Z')+
        p(teal,'M456 244L499 251L535 244V258L493 266L450 260Z');
      art=clouds()+desert()+r('#758e98',0,184,600,116)+
        p('#495e72','M0 244L159 207L474 190L600 228V300H0Z')+
        p('#ffe09a','M0 299L179 205L186 205L38 300ZM424 196L435 195L600 262V274Z')+
        building+booth+p('#20394c','M99 251L212 226L467 202L423 220L294 260 142 257Z')+tractor+officer;
      break;
    }
    case 'flap':{
      label='Vista posterior del remolque. Del lado izquierdo cuelga una pieza negra y del lado derecho se ve un contorno discontinuo.';
      const dual=(x)=>at(x,0,1,repeat(2,i=>at(i*54,0,1,r(tire,0,120,51,146,17)+
        repeat(5,j=>r('#2a4052',6+j*9,125,4,138,2))+l('#334954',2,'M7 241H45M5 212H46M5 183H46'))));
      const lamps=(x)=>at(x,0,1,r(ink,0,96,111,38,8)+repeat(3,i=>c('#a3232b',20+i*35,115,14)+c('#ff5a36',20+i*35,115,10)+c('#ffad54',17+i*35,112,4)));
      const door=(x)=>at(x,0,1,r(white,0,-3,222,85)+r('#dce8e8',0,59,222,24)+
       [30,187].map(a=>r('#6a8c9c',a-3,-2,12,84)+r('#cddedc',a,-2,4,82)+r('#496574',a-10,66,26,12,2)).join('')+
       p('#abc2c8','M7 4H21V23H7ZM201 4H215V23H201Z'));
      art=clouds()+desert()+r('#627d8b',0,209,600,91)+p('#30485d','M0 288L144 222L508 222L600 282V300H0Z')+
       p(ice,'M0 253L54 211H68L0 273ZM600 253L546 211H532L600 273Z')+
       p(ink,'M91 271L127 230H488L532 271L467 282H126Z')+r('#30495b',104,137,392,34)+
       r(ink,119,185,360,22)+c(ink,300,194,32)+c('#203e50',300,194,21)+dual(111)+dual(384)+
       r('#586f7a',67,0,466,139)+door(74)+door(304)+
       r('#869eaa',62,83,476,58,3)+r('#587785',62,134,476,9)+r(ice,63,82,474,11)+
       repeat(10,i=>r('#d32c2c',63+i*48,82,31,11))+lamps(106)+lamps(383)+
       r(ink,260,104,80,28,4)+r('#eef1e1',265,108,70,20,2)+
       r(ink,105,145,118,110,2)+r('#304858',111,153,106,96,3)+r('#1c3343',111,233,106,19)+
       repeat(7,i=>r('#273e4c',119+i*14,167,6,60,2))+
       [105,378].map(x=>r('#1e3547',x,140,117,14,1)+repeat(4,i=>c(steel,x+13+i*30,147,3.7))).join('')+
       '<rect x="381" y="157" width="111" height="95" rx="5" fill="#ffbd42" fill-opacity=".16" stroke="#ffcd53" stroke-width="5" stroke-dasharray="10 6"/>'+
       r(steel,231,143,17,102)+r(steel,352,143,17,102)+r(steel,64,226,472,20,2)+r(white,65,226,470,5)+
       r(ice,65,231,470,10)+repeat(10,i=>r('#d33634',65+i*48,231,29,10));
      break;
    }
    case 'rocks':
      label='Rombo amarillo con un acantilado y varias rocas que se desprenden del lado derecho.';
      art=g('rotate(45 300 150)',r('#ffc817',198,48,204,204,10)+r(black,206,56,188,188,6)+r('#ffc817',212,62,176,176,4))+
       p('#111','M234 183L284 183L306 170L320 153L330 127L323 113L338 82L395 139L393 165L359 199H250Z'+
         'M305 84L317 91L309 107L290 102L289 90ZM283 116L294 121L290 133L276 134L271 124ZM261 140L277 151L271 168L249 165L247 150ZM302 146L312 153L303 164L293 159L294 148ZM226 171L236 170L240 179H222Z');
      break;
    case 'stop':
      label='Señal octagonal de color rojo con las letras STOP.';
      art=p('#c01728','M242 10H358L440 92V208L358 290H242L160 208V92Z')+
       l(white,7,'M246 20H354L430 96V204L354 280H246L170 204V96Z')+
       '<g fill="white">'+word('STOP',104,227,92)+'</g>';
      break;
    case 'speed':
      label='Rectángulo blanco de borde negro con las letras SPEED LIMIT y el número 55.';
      art=r('#a7b1b2',185,7,230,286,15)+r(white,186,8,228,284,14)+r(black,192,14,216,272,11)+r(white,199,21,202,258,6)+
       '<g fill="#111">'+word('SPEED',36,175,42)+word('LIMIT',89,143,42)+word('55',148,164,112)+'</g>';
      break;
    default:return '';
  }
  return `<svg aria-label="${label}" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 300" class="art68">${art}</svg>`;
}

// Illustrations shared by the interactive lesson and the print edition.
// Geometry is local to each SVG so multiple illustrations can share a page.
function cabArt68(id) {
  const ink='#0c2035', blue='#1a405c', trim='#628399', pale='#b6ced7',
    sky='#d6eeea', cream='#ffedbb', paper='#fffdf4', gold='#ffbd44', amber='#e18b32',
    teal='#10847e', mint='#7ddac6', red='#c42d38', dark='#071524';
  const rect=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const path=(f,d)=>`<path fill="${f}" d="${d}"/>`;
  const line=(f,w,d)=>`<path fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
  const disk=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const oval=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const group=(t,s)=>`<g transform="${t}">${s}</g>`;
  const at=(x,y,s)=>group(`translate(${x} ${y})`,s);
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const pair=(x,s)=>s+group(`translate(${2*x} 0) scale(-1 1)`,s);
  const text=(x,y,size,f,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="NF,Arial,sans-serif" font-size="${size}" font-weight="700" fill="${f}">${s}</text>`;
  const marker=(x,y,n)=>disk(x,y,22,ink)+disk(x,y,18,paper)+text(x,y+9,25,ink,n);
  let label, art;
  switch(id){
    case 'lights': {
      label='Dos vistas al anochecer. El número uno señala los faros delanteros y el dos las luces traseras de la caja.';
      const cab=pair(150,
        rect(60,91,10,107,4,trim)+rect(61,86,6,34,2,pale)+
        line(ink,6,'M88 99H45V129L81 137')+rect(40,92,16,42,5,ink)+rect(40,94,11,35,4,pale)+
        rect(64,167,36,70,8,dark)+rect(66,222,32,4,2,blue)+
        rect(79,54,72,128,12,teal)+path(mint,'M80 71Q81 55 92 55H151V62H90Z')
      )+path(teal,'M95 60L100 40Q102 36 108 36H192Q198 36 200 40L205 60Z')+
        rect(84,73,132,61,8,ink)+rect(89,78,122,49,4,blue)+
        path('#315974','M94 78H127L96 127H89V88ZM148 78H157L125 127H116ZM189 78H211V90L187 127H158Z')+
        rect(148,77,4,51,0,ink)+line(ink,3,'M97 119L131 114M163 119L197 114')+
        rect(72,60,156,16,4,sky)+repeat(5,i=>rect(89+i*28,64,10,7,2,amber))+
        path('#086469','M96 131H204L220 179H80Z')+path(teal,'M106 130H194L204 166H96Z')+
        pair(150,
          path(mint,'M59 211V181Q59 160 79 160H111V211Z')+rect(60,166,50,45,7,teal)+
          rect(60,186,9,10,3,gold)+rect(70,176,34,28,5,ink)
        )+
        rect(103,139,94,76,10,pale)+rect(108,144,84,64,5,dark)+
        repeat(11,i=>rect(112+7*i,147,3,58,1,trim))+rect(140,149,20,8,2,pale)+
        rect(52,207,196,18,4,trim)+rect(52,207,196,8,3,sky)+rect(131,209,38,14,2,cream)+
        pair(150,
          path('#ffce5d29','M75 187H101L139 300H0V278Z')+
          path('#ffcc6227','M77 190H97L103 300H25Z')+
          disk(87,190,33,'#ffd05327')+disk(87,190,21,'#ffd05355')+
          rect(72,181,29,17,4,gold)+rect(75,184,23,10,3,'#fffdea')+
          line('#fffbd2aa',1.5,'M58 190H116')
        );
      const trailer=pair(450,
        rect(364,164,41,74,7,dark)+rect(371,171,4,64,1,ink)+rect(391,171,4,64,1,ink)+
        rect(390,186,9,40,3,trim)+
        rect(349,31,102,162,3,pale)+rect(355,37,94,138,1,sky)+rect(359,42,87,129,2,paper)+
        line(pale,2,'M369 46V169M438 46V169')+
        rect(353,40,10,128,2,trim)+
        repeat(3,i=>rect(351,55+i*48,26,9,2,pale)+rect(351,55+i*48,7,9,1,blue))+
        rect(415,37,6,138,2,trim)+rect(416,39,2,133,1,pale)+
        rect(409,43,17,8,1,blue)+rect(409,159,17,8,1,blue)+
        line(blue,5,'M418 127V143H395')+rect(392,139,13,8,2,trim)+
        rect(354,32,9,5,2,red)+
        path('#7495ae1c','M366 42H418L366 128Z')+
        rect(354,177,97,7,1,paper)+repeat(3,i=>rect(354+i*32,177,16,7,0,red))
      )+
        rect(446,37,8,138,1,blue)+rect(344,184,212,24,3,blue)+
        rect(354,218,192,10,1,pale)+repeat(6,i=>rect(354+i*34,219,21,8,0,red))+
        rect(431,188,38,15,2,cream)+repeat(3,i=>rect(434+i*12,31,8,5,2,red))+
        pair(450,
          path('#ff54512b','M355 198H391L410 300H321Z')+
          repeat(2,i=>disk(365+i*22,196,21,'#ff544636')+disk(365+i*22,196,10,dark)+disk(365+i*22,196,8,'#ff3840')+disk(365+i*22,196,4,'#ffb588'))
        );
      art=rect(0,0,600,300,0,blue)+rect(0,88,600,99,0,'#486f83')+
        path('#365870','M0 117L21 108L94 130L192 132L259 112L333 150L422 87L519 99L589 79L600 84V200H0Z')+
        path(ink,'M0 146L73 148L225 126L307 156L387 149L500 166L600 124V300H0Z')+
        rect(0,201,600,99,0,'#24445a')+oval(150,238,125,12,dark)+oval(450,238,122,12,dark)+
        pair(300,path(pale,'M13 209H17L0 256V241Z'))+
        path('#fff5c68c','M298 212H302L304 239H296ZM295 256H305L309 300H291Z')+
        [[35,54],[543,19],[324,80],[226,22],[66,18],[25,77],[274,39],[577,54],[319,33],[262,90]].map(([x,y])=>disk(x,y,1.5,sky)).join('')+
        cab+trailer+
        line(ink,6,'M210 208L180 263H150M498 212L478 263H450')+
        line(paper,3,'M210 208L180 263H150M498 212L478 263H450')+
        marker(150,263,1)+marker(450,263,2);
      break;
    }
    case 'belt': {
      label='Interior de la cabina. Cinturón diagonal y de cintura conectado a una hebilla con botón rojo junto al asiento.';
      const seat=
        rect(153,8,162,80,25,ink)+rect(162,12,144,73,24,trim)+rect(172,17,124,54,20,pale)+
        rect(174,63,8,22,3,blue)+rect(287,63,8,22,3,blue)+
        path(ink,'M86 259L96 128Q99 79 157 74H307Q355 75 367 119L383 249L395 300H69Z')+
        path(trim,'M94 245L106 126Q110 85 158 82H309Q349 84 358 125L374 243Z')+
        path(pale,'M125 227L134 123Q136 89 163 89H301Q328 89 332 119L345 227Z')+
        path(sky,'M150 208L155 122Q156 91 180 91H286Q309 91 310 117L315 208Z')+
        line('#a7c2c9',3,'M153 129H310M152 153H311M151 177H313M150 201H314')+
        line(blue,2,'M127 111L114 218M338 109L354 220')+
        path(trim,'M101 218Q120 203 156 207H313Q356 206 369 221L390 283H76Z')+
        path(pale,'M154 215H316Q341 215 359 264H113Q128 215 154 215Z')+
        path(sky,'M164 217H302L326 258H140Z')+rect(76,262,315,45,15,blue)+rect(82,264,302,17,8,trim);
      const wheel=group('translate(525 195) rotate(-28)',
        path(ink,'M-10 16L-17 137H60L7 12Z')+
        line(blue,15,'M-56 -31L0 4L56 -31M0 4V77')+
        line(dark,22,'M0 -79A58 79 0 1 1 -1 -79Z')+
        line(trim,3,'M-64 8Q-62 -90 0 -89Q42 -88 57 -40')+
        rect(-32,-15,64,44,12,ink)+rect(-21,-4,42,20,8,blue)+rect(-10,4,20,4,2,pale)
      );
      const straps='M398 49L140 224L364 252';
      art=rect(0,0,600,300,0,blue)+rect(10,16,420,245,18,'#365a71')+
        rect(414,8,212,230,17,ink)+rect(424,17,200,204,15,sky)+
        disk(545,62,30,gold)+path('#8ccbc2','M424 109L494 74L543 109L600 91V204H424Z')+
        path('#468f89','M424 140L475 114L568 134L600 125V215H424Z')+
        path('#fff9','M425 34L445 18H474L424 87ZM425 103L485 18H493L425 119Z')+
        rect(410,176,209,109,12,trim)+rect(410,187,210,123,14,blue)+rect(437,200,79,12,6,ink)+
        seat+wheel+
        rect(376,18,46,68,13,ink)+rect(383,26,32,51,9,trim)+disk(399,36,5,pale)+
        rect(378,47,42,25,5,dark)+line('#0d2b4444',29,'M399 56L140 231L364 259')+
        line(dark,26,straps)+line(ink,21,straps)+
        line('#607989',1.5,'M396 42L120 229L365 260M402 56L164 218L367 244')+
        group('translate(129 227) rotate(-33)',
          rect(-24,-14,62,27,3,pale)+rect(17,-9,10,18,2,dark)+
          rect(-68,-20,56,42,9,dark)+rect(-64,-16,48,32,7,blue)+
          rect(-49,-13,35,26,5,red)+rect(-46,-12,31,9,4,'#ff6f59'))+
        rect(352,235,31,35,8,ink)+rect(358,239,16,27,4,trim)+disk(366,253,4,ink);
      break;
    }
    case 'spare': {
      label='Perfil de la caja. La flecha señala la llanta de repuesto sujeta en posición horizontal, separada del pavimento.';
      const tire=disk(0,0,69,dark)+disk(0,0,61,ink)+disk(0,0,48,dark)+disk(0,0,41,trim)+
        disk(0,0,37,pale)+disk(0,0,31,trim)+repeat(8,i=>group('rotate('+45*i+')',disk(0,23,5,ink)))+
        disk(0,0,14,blue)+disk(0,0,10,pale)+disk(0,0,5,trim);
      const carrier=
        line(ink,11,'M66 84V177H276V84')+
        oval(171,133,100,21,dark)+rect(71,130,200,44,13,ink)+oval(171,167,100,16,ink)+
        rect(74,126,194,32,12,blue)+oval(171,129,97,13,'#35576b')+
        oval(171,128,65,8,dark)+oval(171,129,58,6,trim)+
        repeat(3,i=>line(dark,3,'M75 '+(142+11*i)+' Q171 '+(153+11*i)+' 267 '+(142+11*i)))+
        repeat(10,i=>line(ink,4,'M'+(85+i*18)+' 133l6 11m-6 20l6 12'))+
        line(trim,8,'M64 102V184H279V102')+
        rect(61,180,221,11,2,pale)+rect(61,192,221,5,1,trim)+
        pair(171,rect(87,86,12,109,1,trim)+rect(88,89,7,104,1,pale)+disk(92,185,3,ink));
      art=rect(0,0,600,300,0,'#bce1dc')+rect(0,228,600,72,0,'#718b95')+
        path('#ddaa69','M0 169L30 156L117 211L297 173L409 209L514 180L600 165V228H0Z')+
        path('#316f72','M0 198L157 221L301 190L412 212L571 204L600 184V228H0Z')+
        rect(0,233,600,5,0,sky)+rect(0,116,598,10,1,blue)+oval(302,255,276,14,'#23415688')+
        rect(325,89,243,112,13,ink)+rect(569,99,13,131,1,blue)+
        at(370,187,tire)+at(515,187,tire)+carrier+
        rect(0,0,600,72,0,paper)+rect(0,16,600,9,0,teal)+
        repeat(7,i=>at(18+93*i,0,rect(0,0,5,67,0,pale)+repeat(4,j=>disk(2,6+j*18,1.3,trim))))+
        rect(0,69,600,31,0,trim)+rect(0,73,600,19,0,pale)+rect(0,79,600,11,0,paper)+
        repeat(8,i=>rect(i*79,79,43,11,0,red))+rect(296,76,32,17,6,ink)+rect(300,79,24,11,5,gold)+
        line(ink,18,'M111 254L162 209M135 211L162 209L158 238')+
        line(gold,10,'M111 254L162 209M135 211L162 209L158 238');
      break;
    }
    case 'docs': {
      label='Tres documentos de práctica. Una tarjeta CDL, una tarjeta médica y una hoja de embarque BOL.';
      const cdl=group('translate(35 39) rotate(-6 132 71)',
        rect(4,7,261,142,12,dark)+rect(0,0,261,142,12,sky)+path('#b5e8dc','M0 97L83 35L142 90L207 47L261 96V129Q261 142 249 142H12Q0 142 0 130Z')+
        rect(0,0,261,31,12,teal)+rect(0,17,261,14,0,teal)+rect(14,11,56,8,4,mint)+
        rect(14,42,88,86,9,paper)+disk(58,72,19,trim)+path(trim,'M25 120Q27 94 58 94T91 120Z')+
        text(172,86,43,ink,'CDL')+rect(124,99,112,5,2,teal)+rect(124,111,74,5,2,teal)+disk(232,15,7,gold));
      const medical=group('translate(84 142) rotate(4 142 63)',
        rect(4,8,293,128,13,'#06152499')+rect(0,0,293,128,13,paper)+
        rect(0,0,293,18,10,mint)+rect(0,10,293,8,0,mint)+
        disk(57,72,38,teal)+path(paper,'M48 47H66V63H82V81H66V97H48V81H32V63H48Z')+
        text(186,69,32,ink,'MEDICAL')+text(186,103,32,ink,'CARD'));
      const bol=group('translate(339 23) rotate(6 106 119)',
        rect(8,9,216,235,6,dark)+rect(-5,4,216,235,5,pale)+rect(0,0,216,235,5,paper)+
        rect(0,0,216,12,1,gold)+text(64,63,41,ink,'BOL')+
        at(119,28,rect(0,0,48,30,2,teal)+path(ink,'M51 30V5H64L77 19V30Z')+path(sky,'M55 10H63L70 18H55Z')+disk(14,31,7,ink)+disk(60,31,7,ink))+
        rect(17,82,182,3,0,ink)+rect(17,97,110,6,3,trim)+rect(17,112,161,6,3,trim)+
        rect(17,133,182,35,3,sky)+rect(28,142,93,6,2,teal)+rect(28,154,61,5,2,teal)+
        repeat(18,i=>rect(24+7*i,183,2+i%4,27,0,ink))+
        disk(181,196,20,teal)+line(paper,5,'M171 196L178 203L191 189'));
      art=rect(0,0,600,300,0,ink)+path(blue,'M0 0H600L0 300Z')+
        path('#1a5161','M0 0H280L0 100Z')+bol+cdl+medical;
      break;
    }
    default:return '';
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" viewBox="0 0 600 300">${art}</svg>`;
}


// Session 68: isolate the edition from the generated recording/catalog file.
// Only the exact group's original video ID gets these exercises and pages.
const exam68=[{"q":"¿Qué dato de la ficha le darías al oficial?","opts":["The load weighs 53 pounds.","The trailer is 53 feet long.","The load weighs 78,000 pounds.","The truck is a 2020 model."],"key":2,"note":"Weight pide peso. La carga es load. Lee la cifra junto a lb y exprésala en pounds.","unit":0,"chapter":0,"src":1,"audio":"118","art":"rig"},{"q":"El operador quiere decir «el peso de mi carga». ¿Cómo completa “the weight ___ my load”?","opts":["of","for","at","on"],"key":0,"note":"Of une weight con aquello que estás pesando. Di la frase de corrido, the weight of my load.","unit":0,"chapter":0,"src":2},{"q":"Entre tres operadores, uno es el más fuerte. Completa “He is the ___ driver of the three.”","opts":["stronger","strong","most strongest","strongest"],"key":3,"note":"Entre tres, el más fuerte es the strongest. Al comparar dos, usa stronger than.","unit":0,"chapter":2,"src":5},{"q":"Escucha y responde con la distancia que marca el letrero.","opts":["It’s ten feet long.","It’s ten miles away.","It’s ten hours away.","It’s ten miles long."],"key":1,"note":"How far pide distancia hasta el lugar. Ten miles away lo sitúa a diez millas. Long describiría la longitud.","unit":0,"chapter":1,"src":6,"audio":"119","art":"truckstop"},{"q":"¿Cómo contestas sobre la medida de la caja?","opts":["My trailer is 53 feet away.","My trailer is 53 feet high.","My trailer is 53 feet long.","My trailer is 53 feet wide."],"key":2,"note":"Con trailer, how long pregunta por el largo. La fórmula es sujeto + is + medida + long.","unit":0,"chapter":1,"src":7,"audio":"002","art":"rig"},{"q":"Vas al Love’s más cercano. ¿Cuál completa “The nearest Love’s is ___”?","opts":["fifteen miles away","ten miles away","twenty miles away","twenty-five miles away"],"key":1,"note":"Nearest pide la menor de las distancias. Entre 25, 10, 15 y 20 millas, la más corta es 10.","unit":0,"chapter":2,"src":null,"facts":[["Norte","25 mi"],["Sur","10 mi"],["Este","15 mi"],["Oeste","20 mi"]]},{"q":"Escucha. Empezaste a las 6 a. m. y no has hecho pausas. ¿Qué respondes?","opts":["I’ve been driving for six hours.","I’ve been driving for ten hours.","I’ve been driving for five hours.","I’ve been driving for four hours."],"key":3,"note":"Have you been driving pregunta por el tiempo transcurrido. De las seis a las diez van cuatro horas.","unit":1,"chapter":3,"src":3,"audio":"004","facts":[["Inicio","6 a. m."],["Ahora","10 a. m."],["Quedan","5 h"]]},{"q":"Completa los dos espacios en el orden en que aparecen.","opts":["for / since","since / for","since / since","for / for"],"key":0,"note":"For va con la duración, four hours. Since marca el punto de inicio, six this morning.","unit":1,"chapter":3,"src":4,"focus":"I’ve been driving ___ four hours. I’ve been driving ___ six this morning."},{"q":"Escucha al oficial. ¿Qué respuesta coincide con la ruta?","opts":["I loaded in Dallas.","I loaded in Laredo.","I loaded in Houston.","I loaded in Austin."],"key":1,"note":"Did sitúa la acción en el pasado. Load significa cargar. Elige el lugar de carga, aunque ya estés en otra ciudad.","unit":1,"chapter":4,"src":13,"audio":"010","facts":[["Carga","Laredo"],["Escala","Houston"],["Ahora","Austin"],["Entrega","Dallas"]]},{"q":"Según la bitácora de práctica, ¿qué cantidad te está pidiendo?","opts":["I have four hours left.","I have nine hours left.","I have two hours left.","I have five hours left."],"key":3,"note":"Have left significa «te quedan». Busca el tiempo disponible, no el que ya manejaste.","unit":1,"chapter":3,"src":15,"audio":"090","facts":[["Manejo","4 h"],["Quedan","5 h"],["Pausa","2 h"]]},{"q":"Escucha al operador. ¿Qué entendiste del mensaje?","opts":["Mi jefe me dijo.","Mi jefe me dirá.","Yo le dije a mi jefe.","Mi jefe me llamó."],"key":0,"note":"Told es el pasado de tell. My boss es quien habló y me identifica a quien recibió el mensaje.","unit":1,"chapter":13,"src":19,"audio":"128"},{"q":"¿Qué lugar debes mencionar al oír esta pregunta?","opts":["Laredo","Austin","Dallas","Houston"],"key":2,"note":"Where are you headed? pide tu destino. Where are you? pediría tu ubicación actual.","unit":1,"chapter":4,"src":null,"audio":"123","facts":[["Salida","Houston"],["Escala","Austin"],["Ahora","Laredo"],["Destino","Dallas"]]},{"q":"¿Qué dos documentos te están pidiendo?","opts":["Licencia comercial y carta de porte","Tarjeta médica y carta de porte","Licencia comercial y tarjeta médica","Tarjeta médica y pasaporte"],"key":2,"note":"Escucha las dos partes unidas por and. CDL es la licencia comercial y medical card es la tarjeta médica.","unit":2,"chapter":5,"src":8,"audio":"008"},{"q":"El oficial te pide ver la pieza señalada. ¿Cómo se llama en inglés?","opts":["Spare tire","Front tire","Steering wheel","Seat belt"],"key":0,"note":"Spare indica que está de repuesto. En el dibujo se ve en el soporte bajo la caja.","unit":2,"chapter":7,"src":10,"art":"spare"},{"q":"¿Qué parte de la cabina pide el oficial que le muestres?","opts":["El respaldo del asiento","El volante de la cabina","El seguro de la puerta","El cinturón de seguridad"],"key":3,"note":"En seat belt, seat es asiento y belt es cinturón. Juntas nombran el cinturón de seguridad.","unit":2,"chapter":7,"src":12,"audio":"135"},{"q":"¿Qué luces te pide revisar y en qué punto están?","opts":["Las delanteras, punto 1","Las traseras, punto 2","Las delanteras, punto 2","Las traseras, punto 1"],"key":1,"note":"Tail se refiere a la parte trasera. Headlights son las de enfrente. Check significa revisar.","unit":2,"chapter":6,"src":14,"audio":"136","art":"lights"},{"q":"Escucha la instrucción. ¿Qué combinación de acción y luces corresponde?","opts":["Encender las delanteras","Apagar las traseras","Apagar las delanteras","Encender las traseras"],"key":2,"note":"Turn off significa apagar. Headlights nombra las luces delanteras. Cambiar off por on invierte la acción.","unit":2,"chapter":6,"src":null,"audio":"121"},{"q":"¿Cuál es el documento que falta?","opts":["La licencia comercial","El de la carga","La tarjeta médica","La identificación personal"],"key":1,"note":"Bill of lading es el documento de la carga, también llamado BOL. Missing avisa que falta.","unit":2,"chapter":5,"src":null,"audio":"137"},{"q":"Completa las dos frases. Fíjate en la ortografía y el número.","opts":["breaks / brake","brake / brakes","break / breaks","brakes / break"],"key":3,"note":"Brakes son los frenos. Break es romper. Brake y break suenan igual. Al decir brakes se escucha la s final.","unit":3,"chapter":10,"src":9,"focus":"The ___ are out of adjustment. Don’t ___ the windshield."},{"q":"Estás arriba, en la cabina. ¿Qué movimiento te están pidiendo?","opts":["Bajar de la cabina","Subir a la cabina","Mover la unidad","Acercar la unidad"],"key":0,"note":"Step down indica bajar. Step out of the truck también puede usarse para pedirte que salgas del camión. Aquí la pista que escuchas es down.","unit":3,"chapter":9,"src":11,"audio":"122"},{"q":"¿Qué te diría el oficial al ver la parte trasera de tu caja?","opts":["Your mudflap is dirty.","Your mudflap is missing.","Your mudflap is loose.","Your mudflap is damaged."],"key":1,"note":"Missing indica ausencia. Si la lodera estuviera colocada pero rota, hablarías de daño.","unit":3,"chapter":8,"src":16,"art":"flap"},{"q":"Hace un rato tenías horas disponibles. Ahora el contador marca cero. ¿Qué frase comunica que se agotaron?","opts":["I have an hour left.","I’ve been driving for an hour.","I’m out of diesel.","I’m out of hours."],"key":3,"note":"Out of hours indica que se agotaron las horas disponibles. Out of diesel diría que se terminó el combustible.","unit":3,"chapter":8,"src":17,"facts":[["Antes","1 h"],["Ahora","0 h"]]},{"q":"¿Dónde debe terminar el movimiento que pide el oficial?","opts":["Dentro del área de inspección","En el acotamiento de la carretera","Fuera del área de inspección","En el carril de salida"],"key":0,"note":"Pull into pide entrar con el vehículo a un lugar. Pull over pide orillarse.","unit":3,"chapter":9,"src":18,"audio":"110"},{"q":"¿Qué prueba solicita el oficial?","opts":["Prueba de luces","Prueba de velocidad","Prueba de frenos","Prueba de presión de llantas"],"key":2,"note":"En brake test, brake identifica el sistema y test indica una prueba. Escucha el conjunto.","unit":3,"chapter":10,"src":null,"audio":"125"},{"q":"¿Cómo nombrarías esta señal en inglés?","opts":["Speed limit","No entry","Stop sign","No passing"],"key":2,"note":"El octágono rojo identifica el alto. El nombre completo es stop sign.","unit":4,"chapter":11,"src":20,"audio":"098","art":"stop"},{"q":"Escucha y elige cómo se llama esta señal.","opts":["No entry","No passing","Stop sign","Right turn"],"key":0,"note":"La barra blanca sobre rojo indica entrada prohibida. Entry es el sustantivo y enter es la acción.","unit":4,"chapter":11,"src":20,"audio":"098","art":"entry"},{"q":"¿Qué expresión corresponde a esta señal?","opts":["Stop sign","No entry","No passing","Speed limit"],"key":3,"note":"El número forma parte de la señal. Speed limit es el nombre y 55 es el valor que muestra.","unit":4,"chapter":11,"src":20,"audio":"098","art":"speed"},{"q":"¿Qué nombre corresponde a esta señal de advertencia?","opts":["Deer crossing","Rock slide","Intersection","Right turn"],"key":1,"note":"Las rocas que caen junto a la pendiente identifican el deslave. La expresión de clase es rock slide.","unit":4,"chapter":12,"src":20,"audio":"098","art":"rocks"},{"q":"Identifica la señal por su nombre en inglés.","opts":["Rock slide","Right turn","Deer crossing","Intersection"],"key":2,"note":"Deer identifica al venado y crossing indica el cruce. Nombra la señal antes de explicar su significado.","unit":4,"chapter":12,"src":null,"audio":"098","art":"deer"},{"q":"¿Qué opción nombra la señal sin dar una orden?","opts":["Turn right","Right turn","Left turn","Turn left"],"key":1,"note":"Right turn nombra el giro. Turn right es la instrucción. El oficial pidió el nombre.","unit":4,"chapter":12,"src":null,"audio":"098","art":"right"}];
const pages68=[{"title":"El peso de la carga","area":"La ficha del viaje","art":"rig","hook":"Si dices my weight, estás hablando de tu propio peso. ¿El peso de qué te está pidiendo el oficial?","formula":["The weight","of the load","is","78,000 pounds."],"examples":[["118","¿Cuál es el peso de tu carga?"],["001","El peso de la carga es de 78,000 libras."]],"tip":"78,000 se lee seventy-eight thousand. Of une dos ideas. The weight of the load es el peso de la carga. What is the model of your truck? pregunta por el modelo de tu camión. En el ejemplo es 2020.","ask":"¿Cómo dirías «el peso de mi carga»?","opts":["My weight on the truck","The weight of my load","The weight of my truck"],"key":1,"why":"Cambia the load por my load. El núcleo del sujeto es weight, por eso usas is."},{"title":"¿Qué unidad necesitas?","area":"Medidas","art":"truckstop","hook":"La caja mide 53 pies. El Love’s más cercano está a 10 millas. Escucha cómo cambia la pregunta.","formula":["My trailer","is","53 feet","long."],"examples":[["002","¿Cuánto mide de largo tu caja?"],["003","Mi caja mide 53 pies de largo."],["119","¿Qué tan lejos está el Love’s más cercano?"],["120","El Love’s más cercano está a diez millas."]],"tip":"Con una caja, how long pide longitud. Con un destino, how far pide distancia. Usa is para una caja y are para varias.","ask":"Tu caja mide 53 pies. ¿Con qué expresión das su longitud?","opts":["53 feet long","53 feet away","53 hours left"],"key":0,"why":"Long expresa la dimensión. Away señala qué tan lejos queda un lugar."},{"title":"El más cercano","area":"Superlativos","art":"distance","hook":"En esta ficha de práctica hay tres paradas. Antes de dar una distancia, identifica cuál te están pidiendo.","formula":["near","nearer","the nearest"],"examples":[["092","¿Qué tan lejos está la gasolinera más cercana?"],["093","Está a diez millas."],["154","El más fuerte."]],"tip":"En este grupo, the nearest es el más cercano y the farthest, el más lejano. Strong da the strongest. Long da the longest. Con otros adjetivos puedes usar the most, como en the most important.","ask":"¿Qué distancia corresponde a the farthest en la ficha?","opts":["10 miles","15 miles","25 miles"],"key":2,"why":"De las tres opciones, 25 millas es la mayor distancia. The nearest queda a 10."},{"title":"Lo recorrido y lo que queda","area":"Bitácora","art":"clock","hook":"Iniciaste a las 6 a. m. y ya son las 10 a. m. En este ejercicio te quedan cinco horas. ¿Cuál cifra corresponde a cada pregunta?","formula":["I","have been driving","for","four hours."],"examples":[["004","¿Cuántas horas llevas manejando hoy?"],["005","Llevo cuatro horas manejando."],["090","¿Cuántas horas te quedan en tu reloj?"],["091","Me quedan cinco horas."]],"tip":"For introduce una duración, como for four hours. Como contraste, since marca el inicio, como since six this morning. Left al final indica lo que queda.","ask":"¿Qué palabra completa “I’ve been driving ___ six this morning”?","opts":["for","since","left"],"key":1,"why":"Las seis son el punto de inicio. Si expresas las cuatro horas transcurridas, usa for four hours."},{"title":"¿En qué ciudad?","area":"Preguntas en ruta","art":"trip","hook":"En esta ruta de práctica cargaste en Laredo, estás en Austin y vas a Dallas. La primera palabra de las tres preguntas es la misma.","formula":["Where","did you","load?"],"examples":[["010","¿Dónde cargaste?"],["011","Cargué en Laredo."],["124","¿Dónde estás?"],["123","¿Hacia dónde vas?"]],"tip":"Did coloca la pregunta en el pasado. Load conserva la forma base después de did. Al contestar, el pasado va en loaded.","ask":"Where are you headed?","opts":["I’m in Austin.","I loaded in Laredo.","I’m headed to Dallas."],"key":2,"why":"Headed apunta al destino. In Austin da tu ubicación e I loaded in Laredo cuenta dónde cargaste."},{"title":"Dos documentos, una pregunta","area":"Documentos","art":"docs","hook":"Escucha el conector and. El oficial puede pedir dos documentos en la misma oración.","formula":["your CDL","and","your medical card"],"examples":[["008","¿Puedo ver tu licencia comercial y tu tarjeta médica?"],["009","Aquí tiene los dos documentos."],["137","Te falta el documento de la carga."]],"tip":"CDL se refiere a la licencia comercial. Medical card es la tarjeta médica. BOL abrevia bill of lading, el documento de la carga.","ask":"You are missing the BOL. ¿Qué falta?","opts":["El documento de la carga","La licencia comercial","La tarjeta médica"],"key":0,"why":"Missing indica que algo falta. Lo que sigue identifica el documento."},{"title":"De frente y de atrás","area":"Partes del camión","art":"lights","hook":"Ubica el frente y la parte trasera. Luego escucha la acción que acompaña a cada pieza.","formula":["Turn off","your","headlights."],"examples":[["121","Apaga las luces delanteras."],["136","Revisa las luces traseras."],["156","Parabrisas."]],"tip":"Headlights, en el punto 1, son los faros delanteros. Tail lights, en el 2, son las luces traseras. Turn off es apagar. Turn on es encender.","ask":"¿Cuál instrucción corresponde al punto 2?","opts":["Check your headlights.","Check your windshield.","Check your tail lights."],"key":2,"why":"Tail te lleva a la parte trasera. Check pide revisar, aunque la luz ya esté encendida."},{"title":"En la cabina y bajo la caja","area":"Equipo","art":"equipment","hook":"Observa las dos piezas. Una palabra aporta el contexto y la otra identifica el objeto.","formula":["seat + belt","spare + tire"],"examples":[["135","Muéstrame el cinturón de seguridad."],["134","¿Puedo ver tu llanta de repuesto?"],["141","¿Tienes una llanta de repuesto?"]],"tip":"Seat significa asiento y belt significa cinturón. Spare señala una pieza de repuesto. Safety significa seguridad, como en el nombre del departamento de seguridad.","ask":"¿Qué cambia entre “Do you have…?” y “Can I see…?”?","opts":["Verla y repararla","Tenerla y mostrarla","Tenerla y cambiarla"],"key":1,"why":"La primera pregunta si tienes la pieza. La segunda pide verla."},{"title":"Falta, se acabó o no funciona","area":"Inspección visual","art":"flap","hook":"Mira la parte trasera. En uno de los lados falta la lodera. ¿Qué palabra describe lo que ves?","formula":["Your mudflap","is","missing."],"examples":[["126","Te falta una lodera."],["127","Se me acabaron las horas."],["157","Se me acabó el diésel."]],"tip":"I don’t have indica que no tienes algo. I’m out of indica que se agotó. Out of service es otra expresión. Significa fuera de servicio.","ask":"Ayer había diésel y ya se agotó. ¿Cómo lo expresas?","opts":["I’m out of diesel.","My tire is out of service.","My mudflap is missing."],"key":0,"why":"Out of diesel habla de combustible agotado. Missing señala una ausencia y out of service indica que algo está fuera de servicio."},{"title":"Entrar, orillarse o bajar","area":"Instrucciones","art":"bay","hook":"¿La instrucción se refiere al movimiento del vehículo o al tuyo? Escucha la palabra que sigue a pull o step.","formula":["Pull","into","the inspection bay."],"examples":[["110","Entra al área de inspección, por favor."],["122","Baja, por favor."],["131","Gracias, señor. Lo mandaré reparar de inmediato."]],"tip":"Pull into pide entrar con el vehículo a un lugar. Pull over pide orillarse. Step down destaca el movimiento al bajar. Step out of the truck también puede pedir salir de la cabina.","ask":"La unidad está frente al área techada. ¿Qué oyes si te piden entrar con ella?","opts":["Pull over.","Step down, please.","Pull into the inspection bay."],"key":2,"why":"Into indica movimiento hacia el interior. Bay ubica el espacio asignado."},{"title":"Frenos y prueba de frenos","area":"Taller","art":"brakes","hook":"Dos palabras pueden sonar igual y escribirse distinto. Primero identifica qué pieza o acción encaja en la frase.","formula":["brake","freno","break","romper"],"examples":[["130","Tus frenos están desajustados."],["125","Necesito que hagas una prueba de frenos."],["155","Presión de aire."]],"tip":"Brake y break suenan igual. Brakes lleva un sonido de s al final. En brake test, la palabra brake especifica qué se va a probar. Air pressure es presión de aire.","ask":"¿Cómo completas “Your ___ are out of adjustment”?","opts":["breaks","brakes","brake"],"key":1,"why":"Are acompaña al plural brakes. La forma escrita breaks corresponde a otra palabra."},{"title":"Nombra la señal","area":"Señalamientos · 1","art":"signs1","hook":"Tapa los nombres, mira cada señal y di su nombre en inglés. Luego escucha el modelo. La cifra es un dato y el nombre identifica la señal.","formula":["What is","the name","of this sign?"],"examples":[["145","Señal de alto."],["146","Entrada prohibida."],["147","Límite de velocidad."],["149","Prohibido rebasar."]],"tip":"Entry nombra la entrada. Enter es el verbo entrar. El texto Do Not Enter aparece en la señal que aquí llamamos no entry.","ask":"¿Cómo se llama la señal que muestra el número 55?","opts":["Stop sign","No passing","Speed limit"],"key":2,"why":"El nombre es speed limit. Si te preguntan por el valor indicado en esa señal, la respuesta es fifty-five."},{"title":"¿Nombre o instrucción?","area":"Señalamientos · 2","art":"signs2","hook":"Una flecha hacia la derecha puede provocar dos respuestas. Escucha si el oficial quiere el nombre o te está indicando una acción.","formula":["right turn","turn right"],"examples":[["148","Vuelta a la derecha."],["153","Gira a la derecha."],["150","Cruce de venados."],["151","Deslave de rocas."],["152","Intersección."]],"tip":"Right turn nombra la vuelta. Turn right comienza con la acción. Left turn nombra la vuelta a la izquierda. Intersection es intersección y cross puede nombrar una cruz.","ask":"El oficial pregunta por el nombre de la señal de giro a la derecha. ¿Qué dices?","opts":["Right turn","Turn right","Turn left"],"key":0,"why":"El nombre termina con turn. Cuando das la orden, turn va al principio."},{"title":"Quién dijo qué","area":"Conversación","art":"exchange","hook":"En una conversación, distingue lo que dijo otra persona de lo que hiciste tú. Separa sujeto, verbo y contexto.","formula":["I","did","nothing wrong."],"examples":[["128","Mi jefe me dijo."],["129","¿Por qué ibas a exceso de velocidad?"],["132","No hice nada malo."],["139","No sé."],["140","Lo sé."]],"tip":"Told es el pasado de tell. Did es el pasado de do. Speeding significa ir a exceso de velocidad. I know es «sé» y I don’t know es «no sé». Cada frase se usa solo si describe lo ocurrido.","ask":"¿Cómo dices «mi jefe me dijo»?","opts":["I told my boss.","My boss told me.","My boss called me."],"key":1,"why":"My boss es la persona que habló. Me identifica a quien recibió el mensaje."},{"title":"¿Desde cuándo?","area":"Duración","art":"years","hook":"La estructura de una duración también sirve para hablar de años de experiencia y de una situación personal.","formula":["I have been","married","for eleven years."],"examples":[["138","¿Cuánto tiempo llevas como operador B1?"],["133","Llevo once años de casado."],["142","Manejo desde las seis de esta mañana."]],"tip":"Después de have been puedes encontrar una actividad en progreso, como driving, o un estado, como married. Usa for con la duración. El ejemplo con since es un contraste de práctica.","ask":"Completa “I have been a B1 driver ___ eleven years”.","opts":["for","since","at"],"key":0,"why":"Once años es un periodo. Usa los años que correspondan a tu experiencia."},{"title":"Una palabra cambia la pieza","area":"Vocabulario de taller","art":"parts","hook":"Lee primero la última palabra. Tank nombra el depósito y leak señala la fuga. La otra palabra te dice de qué se trata.","formula":["air tank","air leak","oil tank","oil leak"],"examples":[["155","Presión de aire."],["156","Parabrisas."],["157","Se me acabó el diésel."]],"tip":"Fuel tank es tanque de combustible. Water tank es tanque de agua. Broken seal indica un sello roto y cracked windshield, un parabrisas agrietado.","ask":"Si el operador dice “oil leak”, ¿qué está reportando?","opts":["Una fuga de aire","Un tanque de aceite","Una fuga de aceite"],"key":2,"why":"Oil identifica el aceite. Leak describe una fuga, mientras que tank nombra el tanque."},{"title":"Tu turno con el oficial","area":"Cierre de sesión","art":"bay","hook":"Haz la última vuelta sin mirar las respuestas. Di qué entendiste en español y contesta en inglés con los datos de la ficha.","formula":["78,000 lb","53 ft","4 horas","Blanca"],"examples":[["000","¿Cuánto pesa tu carga?"],["143","¿De qué color es tu caja?"],["144","Mi caja es blanca."],["004","¿Cuántas horas llevas manejando hoy?"],["002","¿Cuánto mide tu caja de largo?"]],"tip":"Comprueba tus respuestas. The load weighs 78,000 pounds. My trailer is white. I have been driving for four hours. My trailer is 53 feet long.","ask":"El oficial cambia la última pregunta a “How far is the nearest Love’s?” ¿Qué dato hace falta?","opts":["La longitud de la caja","La distancia hasta el establecimiento","La duración del viaje"],"key":1,"why":"How far requiere una distancia. En el ejemplo de la clase, The nearest Love’s is ten miles away."}];
const guide68={sections:pages68};
const topics68=['Carga y medidas','Tiempo y ruta','Cabina y documentos','Inspección','Señalamientos'];
const lines68=Object.fromEntries(Object.entries(voiceIDs).map(([line,id])=>[id,line]));
function choose68(practice){
  // Preserve a representative mix on every attempt, including one visual sign.
  const count=practice?1:3;
  return shuffle(topics68.flatMap((_,unit)=>shuffle(exam68.map((q,n)=>q.unit===unit?n:-1).filter(n=>n>=0)).slice(0,count)));
}
function draw68(id){
  if(id==="cross")return '<svg viewBox="0 0 160 160" role="img" aria-label="Rombo amarillo con una cruz negra" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(45 80 80)"><rect x="24" y="24" width="112" height="112" rx="7" fill="#ffcc0a"/><rect x="29" y="29" width="102" height="102" rx="4" fill="none" stroke="#121820" stroke-width="4"/></g><path d="M70 32h20v37h30v20H90v39H70V89H40V69H70Z" fill="#111"/></svg>';
  const isSmall=['entry','right','pass','deer','ahead'].includes(id);
  return isSmall?g3Sign(id):['lights','belt','spare','docs'].includes(id)?cabArt68(id):art68(id);
}
function figure68(id){
  return `<div class="nf68pic ${['rocks','speed','stop','entry','right','pass','deer','ahead'].includes(id)?'isSign':''}">${draw68(id)}</div>`;
}
function hear68(id,show=true){
  const line=lines68[id];if(!line)return '';
  return `<div class="nf68sound">${btn('listen68',icon('speaker')+'Escuchar','nf68listen',id)}${btn('listen68','Lento','nf68listen',id,'data-slow="1" aria-label="Escuchar lento"')}
   ${show?`<details><summary>Ver frase</summary><p lang="en">${esc(line)}</p></details>`:''}</div>`;
}
function fields68(fields){
 return `<div class="nf68facts ${fields.length===4?'nf68four':''}">${fields.map(([k,v])=>`<div>${esc(k)}<strong>${esc(v)}</strong></div>`).join('')}</div>`;
}
function stimulus68(q){
 return `<div class="nf68prompt">${q.art?figure68(q.art):''}${q.facts?fields68(q.facts):''}${q.focus?`<div class="nf68focus" lang="en">${esc(q.focus)}</div>`:''}${q.audio?hear68(q.audio):''}</div>`;
}
function outcome68(s,answers){
 const items=topics68.map((topic,n)=>{
  const part=answers.filter(a=>s.quiz[a.index].unit===n);
  if(!part.length)return '';
  const hit=part.filter(a=>s.quiz[a.index].key===a.answer).length;
  return `<div><span>${topic}</span><meter min="0" max="${part.length}" value="${hit}" aria-label="${topic}"></meter><b>${hit} / ${part.length}</b></div>`;
 });
 return `<div class="nf68report"><h3>Por tema</h3>${items.join('')}</div>`;
}
function miss68(q){
 return `<div class="nf68again">${q.art?figure68(q.art):''}${q.facts?fields68(q.facts):''}${q.focus?`<strong lang="en">${esc(q.focus)}</strong>`:''}
  ${q.audio?`<p lang="en">${esc(lines68[q.audio])}</p>${hear68(q.audio,false)}`:''}
  ${btn('study68','Repasar · '+esc(pages68[q.chapter].title)+icon('arrow'),'textbtn',q.chapter)}</div>`;
}

// Graphics shared between the study cards and downloadable booklet.
function scene68(id){
 const sign=(s,label)=>`<div>${draw68(s)}<b>${label}</b></div>`;
 const scene=(label,inside)=>`<svg viewBox="0 0 600 300" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect width="600" height="300" fill="#102d47"/>${inside}</svg>`;
 const text=(x,y,value,n=22,color='#fff',anchor='middle')=>`<text x="${x}" y="${y}" font-family="NF, sans-serif" text-anchor="${anchor}" font-size="${n}" font-weight="700" fill="${color}">${value}</text>`;
 const small=(x,y,v)=>text(x,y,v,19,'#93dcd4');
 const line=(x1,y1,x2,y2,c,w=6)=>`<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" stroke="${c}" stroke-linecap="round" stroke-width="${w}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const accent='#ffc052',mint='#4dd7b6';
 const arrow=(x,y)=>`<path d="M${x} ${y-9} l13 9 -13 9" stroke="${accent}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(id==='clock')return scene('De las seis a las diez, cuatro horas de manejo. En el ejercicio quedan cinco horas.',small(300,42,'BITÁCORA DE PRÁCTICA')+
   text(96,107,'6 a. m.',29)+text(319,107,'10 a. m.',29)+small(96,202,'Inicio')+small(319,202,'Ahora')+
   line(96,154,514,154,'#43607a',14)+line(96,154,319,154,mint,14)+dot(96,154,19,'#fff')+dot(96,154,11,'#0f5661')+
   dot(319,154,19,'#fff')+dot(319,154,11,'#0f5661')+arrow(508,154)+text(207,144,'4 h',24,mint)+text(447,245,'5 h disponibles',25,accent)+text(152,245,'4 h de manejo',25,mint));
 if(id==='distance')return scene('Paradas a 10, 15 y 25 millas desde el mismo punto.',small(300,43,'DISTANCIA DESDE TU UBICACIÓN')+
   [10,15,25].map((v,i)=>{let y=i*68+93,end=110+v*13;return text(55,y+7,'ABC'[i],25,accent)+line(110,y,435,y,'#28475e',14)+line(110,y,end,y,i===0?mint:'#89b4cc',14)+dot(end,y,12,'#fff')+text(519,y+8,v+' mi',27)}).join(''));
 if(id==='trip')return scene('De Laredo a Dallas. Ubicación actual en Austin.',small(300,45,'RUTA DE PRÁCTICA')+line(84,157,516,157,'#48657c',11)+line(84,157,300,157,mint,11)+[84,300,516].map((x,i)=>dot(x,157,20,'#ddf6f0')+dot(x,157,11,i===1?accent:'#05736b')+text(x,104,['Laredo','Austin','Dallas'][i],28)+small(x,219,['Cargaste','Estás aquí','Destino'][i])).join('')+arrow(392,157)+arrow(416,157));
 if(id==='years')return scene('Inicio de un periodo y el tiempo transcurrido hasta hoy.',small(300,46,'DEL INICIO HASTA HOY')+line(80,151,520,151,mint,8)+
   Array.from({length:12},(_,i)=>dot(80+i*40,151,i===0||i===11?17:6,i===11?accent:'white')).join('')+text(300,112,'11 years',35)+small(80,201,'Inicio')+small(520,201,'Hoy')+text(300,254,'for eleven years',25,accent));
 if(id==='brakes')return scene('Disco, birlos y pinza del freno. Brake en singular y brakes en plural.',dot(152,150,121,'#091d31')+dot(152,150,108,'#dbe6e8')+dot(152,150,69,'#859fad')+dot(152,150,42,'#31516a')+
   Array.from({length:24},(_,i)=>dot(152+89*Math.cos(Math.PI*i/12),150+89*Math.sin(Math.PI*i/12),4,'#547082')).join('')+
   Array.from({length:6},(_,i)=>dot(152+55*Math.cos(Math.PI*i/3),150+55*Math.sin(Math.PI*i/3),8,'#dbe6e8')).join('')+
   '<path d="M206 49 Q285 88 261 185 L215 175 Q225 118 183 84Z" fill="#fb724d"/><path d="M222 88L247 118M219 105L244 135" stroke="#b84736" stroke-width="6"/>'+text(418,89,'brake',35)+small(418,119,'freno')+line(323,151,511,151,'#355870',2)+text(418,197,'brakes',35,accent)+small(418,231,'frenos'));
 if(id==='parts')return scene('Depósito de aire y una fuga de aire identificados en inglés.', '<rect x="34" y="83" rx="48" width="218" height="116" fill="#84a9be"/><rect x="34" y="85" width="218" height="92" rx="42" fill="#dbe6e8"/><path d="M93 82v118M188 82v118" stroke="#42718b" stroke-width="15"/><path d="M252 136H433" stroke="#829caa" stroke-width="22"/><path d="M252 130H433" stroke="#e1ebf3" stroke-width="6"/><path d="M379 120L365 137L386 153" fill="none" stroke="#112f48" stroke-width="8"/><path d="M420 108q48 -20 93 -6M441 135h100M420 164q45 24 93 10" stroke="#59d6bd" stroke-width="7" fill="none" stroke-linecap="round"/>'+text(145,247,'air tank',28)+text(445,247,'air leak',28,accent));
 if(id==='exchange')return scene('De mi jefe a mí, y de mí a mi jefe.',small(300,41,'¿QUIÉN HABLÓ?')+text(300,100,'My boss told me.',34)+text(300,142,'Mi jefe     →     Yo',25,accent)+line(95,163,505,163,'#44677b',2)+text(300,216,'I told my boss.',34)+text(300,256,'Yo     →     Mi jefe',25,mint));
 if(id==='signs1'||id==='signs2'){
  const data=id==='signs1'?[['stop','Stop sign'],['entry','No entry'],['speed','Speed limit'],['pass','No passing']]:[['right','Right turn'],['deer','Deer crossing'],['rocks','Rock slide'],['cross','Intersection']];
  return '<div class="nf68plates">'+data.map(x=>sign(...x)).join('')+'</div>';
 }
 if(id==='equipment')return '<div class="nf68pair">'+draw68('belt')+draw68('spare')+'</div>';
 return draw68(id);
}

function reader68(){
 const pg=pages68[lesson],total=pages68.length,last=lesson===total-1;
 if(!pg)return '';
 const directory=pages68.map((s,n)=>btn('slide',`<span>${String(n+1).padStart(2,'0')}</span>${esc(s.title)}`,'nf68jump',n,n===lesson?'aria-current="page"':'')).join('');
 const next=last?btn('practice','Práctica de 5 preguntas '+icon('arrow'),'btn primary nf68next'):btn('slide','Siguiente '+icon('next'),'btn primary nf68next',lesson+1);
 return `<article class="nf68book">
  <div class="nf68tools">
   <details><summary>${icon('list')} Índice · ${lesson+1}/${total}</summary><div class="nf68index">${directory}</div></details>
   <a href="${pilot?'https://northfrontlanguagegroup.github.io/materiales/':'./'}portal/g3-s68.pdf"  download="NorthFront-G3-68-Libro.pdf" class="nf68download">${icon('down')}Libro PDF</a>
  </div>
  <div class="nf68track" aria-label="Página ${lesson+1} de ${total}"><span style="width:${(lesson+1)*100/total}%"></span></div>
  <div class="nf68spread">
   <div class="nf68intro">
    <div class="nf68head"><span>${esc(pg.area)}</span><h2>${esc(pg.title)}</h2><p>${esc(pg.hook)}</p></div>
    <div class="nf68art">${scene68(pg.art)}</div>
    <div class="nf68formula" lang="en">${pg.formula.map(x=>`<span>${esc(x)}</span>`).join('')}</div>
   </div>
   <div class="nf68study">
    <div class="nf68listenhead"><h3>Escucha y repite</h3>${btn('hide68','Ocultar texto','textbtn','','aria-pressed="false"')}</div>
    <div class="nf68lines">${pg.examples.map(([id,es],n)=>`<div class="nf68line"><div><span class="nf68serial">${n+1}</span><div class="nf68copy"><strong lang="en">${esc(lines68[id])}</strong><p>${esc(es)}</p></div></div>${hear68(id,false)}</div>`).join('')}</div>
    <div class="nf68tip"><strong>Fíjate en esto</strong><p>${esc(pg.tip)}</p></div>
   </div>
  </div>
  <section class="nf68test">
   <div><div class="nf68tag">Tu turno · Sin calificación</div><h3>${esc(pg.ask)}</h3></div>
   <div class="nf68choices">${pg.opts.map((value,n)=>btn('key68',`<span>${'ABC'[n]}</span> ${esc(value)}`,'nf68pick',n)).join('')}</div>
   <div role="status" class="nf68why" aria-live="polite"></div>
  </section>
  <div class="nf68foot">${btn('slide',icon('back')+'Anterior','textbtn',lesson-1,lesson?'':'disabled')}${next}</div>
  ${last?'':btn('practice','Practicar sin gastar intentos','textbtn nf68drill')}
 </article>`;
}
function test68(el){
 const page=pages68[lesson],ok=Number(el.dataset.value)===page.key,why=$('.nf68why');
 for(const b of document.querySelectorAll('.nf68pick')){
  b.classList.toggle('nf68right',ok&&b===el);
  b.classList.toggle('nf68wrong',!ok&&b===el);
  b.setAttribute('aria-pressed',String(b===el));
 }
 why.classList.toggle('passed',ok);
 why.textContent=ok?'Correcto. '+page.why:'Revisa tu respuesta. '+page.why+' Intenta otra vez.';
 if(why.getBoundingClientRect().bottom>innerHeight)why.scrollIntoView({block:'nearest'});
}
function hide68(el){
 const state=el.getAttribute('aria-pressed')!=='true';
 el.setAttribute('aria-pressed',String(state));el.textContent=state?'Mostrar texto':'Ocultar texto';
 const top=el.getBoundingClientRect().top;
 for(const node of document.querySelectorAll('.nf68book .nf68copy,.nf68book .nf68plates b,.nf68book .nf68tip,.nf68book .nf68formula'))node.hidden=state;
 window.scrollBy({top:el.getBoundingClientRect().top-top,behavior:'instant'});
}

function bookView(){
  const {book,guide}=current;
  if(!book&&!guide&&!current.route)return `<div class="panel stack"><h2>Libro pendiente</h2><p class="sub">Esta sesión aún no tiene un libro vinculado. Puedes repasar la grabación.</p>${btn('tab','Ver grabación','btn outline','video')}</div>`;
  return (current.route?btn('route',roadBadge+'<span>En ruta con el oficial · Practica en el mapa</span>'+icon('next'),'btn outline mapAction'):'')+(guide?guided():'')+(book?`<div class="panel stack"><div class="lessonTop"><span class="boxicon">${icon('book')}</span><div><h2>${guide===guide68?'Libro original de clase':'Libro de estudio'}</h2><small class="muted">Sesión ${current.n} · PDF en Google Drive</small></div></div>
  <div class="actions">${btn('read',icon('book')+'Leer aquí','btn primary')}${external(drive(book),'Abrir en Drive '+icon('open'))}${external('https://drive.google.com/uc?export=download&id='+book,icon('down')+'Descargar')}</div><div id="reader" hidden></div></div>`:'');
}

const mailEndpoint='https://script.google.com/macros/s/AKfycbzaCbtskbM_vGHaMYlwrXJxSjlyIcRwJFrCVS8SEpgtDxkjU2uWZde5ygIf_dGkEmH_LQ/exec';
const mailAvailable=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]{16,180}\/exec$/.test(mailEndpoint);
const mailInput=(optional=false)=>`<div><label for="mailAddress">Correo de recuperación${optional?' (opcional)':''}</label>
  <input type="email" id="mailAddress" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" maxlength="254" placeholder="nombre@correo.com" ${optional?'':'required'}>
  ${optional?'<p class="tiny muted">Al guardar, te enviaremos un código para verificarlo. El perfil seguirá en este navegador.</p>':''}</div>`;
const mailInfo=()=>!mailAvailable?'':`<section class="nf-mail">
  ${state.recoveryEmail?`<strong>✓ Correo verificado</strong><p>${esc(state.recoveryEmail)}</p>`:'<strong>Recuperación por correo</strong><p class="small">Confirma tu correo para poder cambiar tu contraseña si la olvidas.</p>'}
  ${btn('mailLink',state.recoveryEmail?'Cambiar correo':'Vincular mi correo','btn outline full')}
  ${state.recoveryEmail?btn('mailUnlink','Desvincular correo','textbtn'):''}</section>`;
async function mailRequest(packet){
  if(!mailAvailable)throw new Error('El servicio de correo aún no está activo.');
  const problem='No se pudo confirmar el envío. Revisa tu conexión y vuelve a intentarlo.';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
  let result;
  try{
    const res=await fetch(mailEndpoint,{method:'POST',credentials:'omit',redirect:'follow',referrerPolicy:'no-referrer',
      headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(packet),signal:controller.signal});
    if(!res.ok)throw new Error();
    result=await res.json();
  }catch{throw new Error(packet.action==='send'?problem:'No se pudo verificar el código. Revisa tu conexión y solicita otro si es necesario.')}
  finally{clearTimeout(timer)}
  if(result?.ok!==true){
    const causes={wait:'Espera un minuto antes de solicitar otro código.',limit:'Se alcanzó el límite de intentos o envíos. Intenta más tarde.',
      expired:'El código venció o ya se usó. Pide uno nuevo.',invalid:packet.action==='send'?'Revisa la dirección de correo.':'El código no coincide. Revisa los seis dígitos.'};
    throw new Error(causes[result?.error]||problem);
  }
  return result;
}
// Optional delivery check. It cannot open, link, or change a student profile.
// It uses the normal provider and limits. The URL never carries an address or code.
function deliveryCheck(){
  const box=$('.gateBox');
  box.innerHTML=`<div class="eyebrow">NorthFront · Prueba de correo</div>
    <h1>Comprueba tu correo</h1>
    <p class="muted">Recibe un código de seis dígitos sin crear ni modificar un perfil. Para vincular el correo, entra a tu grupo y abre Mi perfil.</p>
    <form id="deliveryCheck">${mailInput()}
      <p class="tiny muted">NorthFront usa Google para enviarte el código. Solo solicítalo para tu propia dirección.</p>
      <button class="btn primary full" type="submit">Enviar código de prueba ${icon('arrow')}</button></form>
    <a class="classic" href="./">Ir al aula</a>`;
  const form=$('#deliveryCheck');
  form.onsubmit=async e=>{
    e.preventDefault();
    const email=$('#mailAddress').value.trim().toLowerCase();
    await mailVerify({email,binding:Vault.bindingId(),purpose:'link'},()=>{
      modal.close();
      box.innerHTML=`<div class="eyebrow">NorthFront · Prueba de correo</div>
        <h1>¡Código correcto!</h1><p class="muted">La entrega funcionó. Para usar tu dirección en un perfil, abre Mi perfil y vincúlala desde ahí.</p>
        <a class="btn primary full" href="./">Ir al aula ${icon('arrow')}</a>`;
    });
  };
}
function mailStart(purpose,address=''){
  if(!mailAvailable)return;
  const reset=purpose==='recover',remove=purpose==='unlink';
  const owner=profile,seq=epoch;
  if(reset?!!owner:!owner)return;
  modalBox(reset?'Recuperar por correo':remove?'Desvincular correo':'Vincular mi correo',`<form id="mailForm" class="stack">
    <p class="sub">${reset?'Escribe el alias y el correo que verificaste en este grupo y navegador.':remove?'Se quitará el acceso de recuperación por correo. Tu contraseña y tu avance se conservan.':'Te enviaremos un código de seis dígitos para confirmar que el correo es tuyo.'}</p>
    ${reset?'<div><label for="alias">Tu alias</label><input id="alias" autocomplete="username" minlength="2" maxlength="28" required></div>':''}
    ${remove?'':mailInput()}
    ${reset?'':`<div><label for="personal">Confirma tu contraseña personal</label><input type="password" id="personal" autocomplete="current-password" required minlength="8" maxlength="128"></div>${showPersonal()}`}
    ${remove?'':'<p class="tiny muted">NorthFront usa Google para enviar este mensaje. El perfil y las calificaciones permanecen en este navegador.</p>'}
    <div class="error" role="alert"></div><button type="submit" class="btn primary">${remove?'Quitar correo':'Enviar código'}</button>
    ${btn('profile','Volver a Mi perfil','textbtn')}</form>`);
  const form=$('#mailForm');
  if(address&&!remove)$('#mailAddress').value=address;
  const active=()=>form.isConnected&&modal.open&&epoch===seq&&owner===profile;
  form.onsubmit=async e=>{
    e.preventDefault();
    const submit=form.querySelector('[type=submit]'),error=form.querySelector('.error');
    if(submit.disabled)return;
    submit.disabled=true;error.textContent='';
    try{
      if(owner&&(pending||saveError))throw new Error('Espera a que se guarde tu avance antes de continuar.');
      if(remove){
        await owner.disconnectMail($('#personal').value,active);
        if(active()){profileView();toast('Correo desvinculado.')}
        return;
      }
      const email=$('#mailAddress').value.trim().toLowerCase(),alias=reset?$('#alias').value:'';
      const link=reset?null:await owner.authorizeMail($('#personal').value);
      const binding=reset?await Vault.mailBinding(group.id,alias):Vault.bindingId();
      if(active())await mailVerify({purpose,binding,email},link,alias);
    }catch(err){if(active())error.textContent=err.message}
    finally{submit.disabled=false}
  };
}
async function mailVerify(details,link,alias=''){
  const owner=profile,seq=epoch,reset=details.purpose==='recover';
  const test=!group&&!owner&&!reset;
  modalBox(test?'Prueba de correo':reset?'Recuperar mi perfil':'Verificar correo',`<form id="mailVerify" class="stack">
    <p>Correo de recuperación<br><strong class="nf-address">${esc(details.email)}</strong></p>
    <div class="nf-mail" role="status" id="mailStatus"></div>
    <div><label for="mailCode">Código de seis dígitos</label><input id="mailCode" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required autocomplete="one-time-code" placeholder="000000"></div>
    ${reset?`<div><label for="personal">Nueva contraseña personal</label><input id="personal" type="password" autocomplete="new-password" minlength="8" maxlength="128" required></div>
      <div><label for="again">Repite la contraseña</label><input id="again" type="password" autocomplete="new-password" minlength="8" maxlength="128" required></div>${showPersonal(true)}`:''}
    <div class="error" role="alert"></div>
    <button class="btn primary" type="submit" disabled>${reset?'Guardar contraseña nueva':'Verificar mi correo'}</button>
    <button type="button" id="sendAgain" class="btn outline">Reenviar código</button>
    ${test?btn('close','Cambiar dirección','textbtn'):btn('profile','Volver a Mi perfil','textbtn')}</form>`);
  const form=$('#mailVerify'),status=$('#mailStatus'),again=$('#sendAgain'),field=$('#mailCode');
  const submit=form.querySelector('[type=submit]'),error=form.querySelector('.error');
  const active=()=>seq===epoch&&owner===profile&&form.isConnected&&modal.open;
  let accepted=false;
  async function send(){
    if(again.disabled)return;
    submit.disabled=again.disabled=true;error.textContent='';status.textContent='Solicitando el envío…';
    try{
      await mailRequest({...details,action:'send'});
      if(!active())return;
      accepted=true;field.value='';
      status.textContent='Código enviado. Vence en 10 minutos. Si no lo ves, revisa el correo no deseado.';
      field.focus();
    }catch(err){
      status.textContent=accepted?'Usa el último código que recibiste.':'Correo pendiente de verificación.';
      error.textContent=err.message;
    }finally{again.disabled=false;submit.disabled=!accepted}
  }
  again.onclick=send;
  form.onsubmit=async e=>{
    e.preventDefault();
    if(submit.disabled||!accepted)return;
    submit.disabled=again.disabled=true;error.textContent='';
    try{
      const pass=reset?$('#personal').value:'';
      if(reset&&(!pass.trim()||[...pass].length<8||[...pass].length>128))throw new Error('Usa de 8 a 128 caracteres.');
      if(reset&&pass!==$('#again').value)throw new Error('Las contraseñas personales no coinciden.');
      if(reset&&groups.some(g=>g.clave===pass.trim()))throw new Error('Usa una contraseña personal distinta a la del grupo.');
      if(owner&&(pending||saveError))throw new Error('Espera a que termine el guardado.');
      const verified=await mailRequest({...details,action:'verify',code:field.value});
      if(!active())return;
      const {email,binding}=details;
      if(test){
        if(!/^[0-9a-f]{32}$/.test(verified.key))throw new Error('No se pudo confirmar el código.');
        link();
      }else if(reset){
        const account=await Vault.resetByEmail(group.id,alias,email,binding,verified.key,pass,active);
        if(!active())return;
        profile=account;state=account.data;run=summary=null;saveError='';modal.close();
        home();watchUpdates();toast('Contraseña actualizada. Genera otro código local si lo necesitas.');
      }else{
        await link(email,binding,verified.key,active);
        if(active()){profileView();toast('Correo verificado y vinculado a tu perfil.')}
      }
    }catch(err){if(active())error.textContent=err.message}
    finally{submit.disabled=again.disabled=false}
  };
  await send();
}
const guestNotes=()=>!profile&&group&&Object.keys(state.notes||{}).length>0;
function guestWarning(action){
  if(profile||!group||!['onlineCreate','cloud','openLocal','exit'].includes(action))return false;
  const notes=guestNotes();
  if(!notes&&(!onlineGroup()||action==='exit'||!state.stars.length&&!state.done.length))return false;
  modalBox('Tu avance de invitado',`<div class="stack">
    <p>Las marcas${notes?' y los apuntes':''} de esta visita son temporales. Se perderán al salir del grupo o cambiar de perfil.</p>
    ${notes?btn('exportNotes',icon('down')+'Descargar mis apuntes','btn primary full'):''}
    ${btn('close','Seguir como invitado','btn outline full')}
    ${btn('guestContinue',action==='exit'?'Salir sin guardar':'Continuar sin copiar mi avance','textbtn full',action)}
  </div>`);
  return true;
}
function localUpgrade(){
  if(!onlineGroup()||!profile||profile.cloud)return;
  const verified=state.recoveryEmail;
  modalBox('Usa tu avance en otros equipos',`<div class="stack">
    <p>Tu perfil <strong>${esc(state.name)}</strong> y su avance se conservarán en este navegador.</p>
    ${verified?`<p>Abre tu cuenta de ${esc(group.nombre)} con el mismo correo verificado, <strong class="nf-address">${esc(verified)}</strong>.</p>
      <p class="nf-device sub">Entra a <strong>Mi perfil</strong>, abre <strong>Mi cuenta y dispositivos</strong> y elige <strong>Copiar desde mi perfil local</strong>. Necesitarás tu alias y contraseña de este navegador.</p>
      <p class="sub">Tú confirmas la copia de apuntes, marcas y exámenes compatibles. Los viajes, saldos y borradores anteriores se quedan aquí.</p>
      ${btn('leaveLocal','Cerrar perfil local y crear cuenta','btn primary full','new')}
      ${btn('leaveLocal','Cerrar perfil local y entrar con correo','btn outline full','login')}`:
      `<p>Para copiar tus apuntes, marcas y exámenes, primero verifica tu correo en el perfil local. Después vuelve a esta opción para continuar con el mismo correo.</p>
       ${mailAvailable?btn('mailLink','Vincular mi correo','btn primary full'):'<p class="sub">La verificación local por correo no está disponible en este momento.</p>'}`}
    ${btn('profile','Volver a Mi perfil','textbtn full')}
  </div>`);
}
function closeLocal(){
  if(saveError||pending){modal.close();toast(saveError||'Guardando…');return false}
  signOutDevice();epoch++;state=blank();profile=null;onlyStars=false;query=saveError='';view='lessons';home();
  return true;
}
function profileView(create=false,local=false){
  if(profile){
    const count=group.sessions.filter(s=>state.results[s.id]).length;
    const done=group.sessions.filter(s=>state.done.includes(s.id)).length;
    modalBox('Mi perfil',`<div class="stack"><div><h3>${esc(state.name)}</h3><p class="sub">${esc(group.nombre)} · ${esc(group.nivel)}</p></div>
     <div class="stats"><div><strong>${done}</strong>Estudiadas</div><div><strong>${state.stars.length}</strong>Guardadas</div><div><strong>${count}</strong>Exámenes</div></div>
     ${progress(done,group.sessions.length)}
     ${profile.cloud?`<section class="nf-id"><div>${cloud.badge(profile.badge)}<span><small>Correo confirmado</small><strong>${esc(profile.email)}</strong></span></div>
      <div class="nf-credit"><span>${Number(state.career?.trips)||0} viajes</span><span>${Number(state.career?.xp)||0} XP</span><span>${Number(state.career?.coins)||0} monedas</span></div></section>
      ${btn('manageCloud','Mi cuenta y dispositivos','btn solid full')}`:
      (onlineGroup()?btn('linkCloud',icon('devices')+'Usar mi avance en otros equipos','btn solid full'):'')+mailInfo()}
     <div class="checklist">${group.sessions.filter(s=>state.results[s.id]||state.drafts[s.id]).map(s=>btn('result',`Sesión ${s.n}<span>${state.drafts[s.id]?'Continuar':state.results[s.id].best+'/100'} →</span>`,'',s.n)).join('')}</div>
     <p class="sub" id="profileSaveStatus" role="status">${esc(profileSaveMessage())}</p>
     ${profile.cloud?'<p class="tiny muted">'+(profile.remember?'Sesión de hasta 30 días.':'Se pedirá tu contraseña al volver.')+'</p>':rememberBox()+btn('getRecovery','Crear código de recuperación','btn outline full')}
     ${btn('myNotes',icon('book')+'Mis apuntes','btn outline full')}
    ${btn('stars','Ver mis guardadas','btn outline full') }
     ${btn(profile.cloud?'exit':'signout',icon('exit')+(profile.cloud?'Cerrar sesión':'Cerrar mi perfil'),'btn outline full')}</div>`);
    return;
  }
  const available=onlineGroup(),live=available||(livePage&&sharedGroup()&&!cloud);
  if(live&&!local){
    modalBox('Mi perfil',`<div class="stack" ${available?'':'id="nf-connect-profile"'}>
      <div class="nf-account-intro"><span class="nf-join-icon">${icon('devices')}</span>
        <div><strong>${esc(group.nombre)} · NorthFront</strong><p class="sub">Guarda apuntes, exámenes y viajes. Entra con tu correo desde cualquier equipo.</p></div>
      </div>
      ${available?btn('onlineCreate','Crear perfil'+icon('arrow'),'btn primary full')+cloudButton():connectionNotice()}
      <div class="nf-local-choice"><p class="sub">¿Ya usabas un alias en este navegador?</p>
        ${btn('openLocal','Abrir mi perfil local','textbtn full')}</div>
    </div>`);
    return;
  }
  modalBox(live?'Perfil local':'Mi perfil',`<div class="stack">
    ${live?btn('profile','Volver a los perfiles en línea','textbtn left'):cloudButton()}
    <p class="sub">${cloud&&!live?'Perfil local · ':''}Tu avance se guarda solo en este navegador.</p>
    <div class="chooser">${btn('auth','Entrar',create?'':'active','access',`aria-pressed="${!create}"`)}${btn('auth',live?'Crear solo aquí':'Crear perfil',create?'active':'','create',`aria-pressed="${create}"`)}</div>
    <form id="profileForm" class="stack" data-new="${create}">
     <div><label for="alias">Tu alias</label><input id="alias" placeholder="Nombre o apodo" autocomplete="username" minlength="2" maxlength="28" required></div>
     ${create&&mailAvailable?mailInput(true):''}
     <div><label for="personal">Contraseña personal</label><input id="personal" placeholder="Mínimo 8 caracteres" type="password" autocomplete="${create?'new':'current'}-password" minlength="8" maxlength="128" required></div>
     ${create?'<div><label for="again">Repite la contraseña</label><input id="again" type="password" autocomplete="new-password" required></div><p class="tiny muted">Elige una contraseña distinta a la del grupo.</p>':''}
     ${showPersonal(create)}${rememberBox()}
     <div class="error" role="alert"></div><button class="btn primary" type="submit">${create?(live?'Guardar solo en este navegador':'Guardar mi perfil'):'Entrar a mi perfil'}</button>
    </form>
    ${!create&&mailAvailable?btn('mailRecover','Olvidé mi contraseña · Recuperar por correo','btn outline full'):''}
    ${create?'':btn('recover','Tengo un código de recuperación','textbtn')}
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
    <div class="lessonTop"><span class="boxicon">${icon('exam')}</span><div><h2>Examen de la sesión ${s.n}</h2><span class="small">${s.quiz===exam68?"15 preguntas · 5 temas · 3 intentos":"15 preguntas al azar · 3 intentos"}</span></div></div>
    ${lookup||record.invalid?'':`<div class="stats"><div><strong>${score?.best??'—'}</strong>Mejor de 100</div><div><strong>${attempts}/3</strong>Intentos</div><div><strong>${3-attempts}</strong>Disponibles</div></div>`}
    ${s.quiz===exam68?'<div class="nf68badge"><b>Inglés en la inspección</b><br>Escucha al oficial y di qué entendiste antes de elegir. Puedes repetir el audio, bajar la velocidad o abrir «Ver frase».</div>':''}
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
  const bank=current.quiz, ids=!selection&&bank===exam68?choose68(practice):shuffle(selection||bank.map((_,i)=>i)).slice(0,selection?selection.length:practice?5:15);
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
    ${current.quiz===exam68?stimulus68(q):""}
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
    ${s.quiz===exam68?outcome68(s,answers):''}
    ${missed.length?`<div><h3>Repasa tus errores</h3>${missed.map(a=>{const q=s.quiz[a.index];return `<div class="miss"><strong>${esc(q.q)}</strong><p class="muted">Tu respuesta · ${esc(q.opts[a.answer])}</p><p class="good">Correcta · ${esc(q.opts[q.key])}</p>${q.note?'<p>'+esc(q.note)+'</p>':''}${s.quiz===exam68?miss68(q):''}</div>`}).join('')}</div>${btn('retry','Practicar solo mis errores','btn primary')}`:'<p class="notice">¡Todas correctas! Ya puedes repasar otra sesión.</p>'}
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
document.addEventListener('change',async e=>{
  const field=e.target;
  if(field.id==='showPassword')$('#groupKey').type=field.checked?'text':'password';
  if(field.id==='showPersonal'){
    for(const input of modal.querySelectorAll('#personal,#again'))input.type=field.checked?'text':'password';
  }
  if(field.id==='rememberProfile'&&profile){
    const owner=profile;
    field.disabled=true;
    const ok=await setRemember(owner,field.checked,()=>profile===owner);
    if(owner!==profile)return;
    field.checked=!!activeDevice;field.disabled=false;
    toast(ok?activeDevice?'Sesión guardada en este dispositivo por 30 días.':'Se pedirá la contraseña al volver.':'No se pudo guardar la sesión. Revisa los permisos del navegador.');
  }
});
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;$('#list').innerHTML=rows()}});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target;
  if(!['profileForm','access','recoveryForm'].includes(form.id))return;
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
    }else if(form.id==='recoveryForm'){
      const pass=$('#personal').value,reset=form.dataset.reset==='true';
      const active=()=>epoch===token&&form.isConnected&&modal.open;
      if(!reset){
        if(!profile||pending||saveError)throw new Error('Espera a que termine de guardarse el perfil.');
        const code=await profile.recovery(pass,active);
        if(active())displayCode(code);
        return;
      }
      if(pass!==$('#again').value)throw new Error('Las contraseñas personales no coinciden.');
      if(groups.some(g=>g.clave===pass.trim()))throw new Error('Usa una contraseña personal distinta a la del grupo.');
      const p=await Vault.recover(group.id,$('#alias').value,$('#rescue').value,pass,active);
      if(!active())return;
      profile=p;state=p.data;run=summary=null;saveError='';modal.close();
      home();watchUpdates();toast('Contraseña actualizada. Ya puedes generar otro código en Mi perfil.');
    }else if(form.id==='profileForm'){
      const create=form.dataset.new==='true',pass=$('#personal').value;
      if(create&&groups.some(g=>g.clave===pass.trim()))throw new Error('Elige una contraseña personal diferente a la de acceso del grupo.');
      if(create&&pass!==$('#again').value)throw new Error('Las contraseñas personales no coinciden.');
      const email=create&&mailAvailable?$('#mailAddress').value.trim().toLowerCase():'';
      const initial={...state,results:{},drafts:{}};delete initial.career;
      delete initial.recoveryEmail;
      const p=await Vault.open(group.id,$('#alias').value,pass,create,create?initial:blank());
      if(epoch!==token||!form.isConnected||!modal.open)return;
      const active=()=>epoch===token&&form.isConnected&&modal.open;
      const ok=await setRemember(p,$('#rememberProfile').checked,active);
      if(!active())return;
      profile=p;state=p.data;run=summary=null;saveError='';modal.close();
      watchUpdates();
      if(current){
        lesson=Math.max(0,Math.min(state.positions?.[current.id]?.section||0,(current.guide?.sections.length||1)-1));
        state.recent=current.id;rememberPlace();
      }
      if(current)detail();else home();
      if(email){
        const activeProfile=profile;
        try{
          const link=await p.authorizeMail(pass);
          if(activeProfile===profile&&epoch===token&&!modal.open)await mailVerify({purpose:'link',email,binding:Vault.bindingId()},link);
        }catch{
          if(activeProfile===profile)toast('Perfil creado. Para vincular tu correo, abre Mi perfil.');
        }
        return;
      }
      toast(!ok?'Perfil abierto. El navegador no permitió guardar la sesión.':create?'Perfil creado. En Mi perfil puedes generar tu código de recuperación.':'Perfil abierto en este navegador.');
    }
  }catch(e){error.textContent=e.message}
  finally{submit.disabled=false;submit.innerHTML=label}
});
document.addEventListener('click',async e=>{
  const el=e.target.closest('button[data-act]');
  if(!el||el.disabled)return;
  const v=el.dataset.value,i=Number(v);
  let a=el.dataset.act;
  if(a==='guestContinue')a=v;
  else if(guestWarning(a))return;
  if(a==='close'){modal.close();return}
  if(a==='accountRetry'&&!cloud&&!loadingAccount){
    loadingAccount=true;refreshAccess();
    try{await setupCloud()}catch{cloudLoader=null;loadingAccount=false}
    refreshAccess();return;
  }
  if(a==='pilotRetry'&&pilot&&!profile){await initialScreen();return}
  if(pilot&&cloud&&!profile&&(a==='pilotNew'||a==='pilotForgot')){cloud.form(a==='pilotNew'?'new':'forgot');return}
  if(a==='manageCloud'&&profile?.cloud){
    const owner=profile;
    cloud.accountPanel({modal,modalBox,btn,esc,group,owner,
      active:()=>profile===owner&&modal.open, ready:()=>!pending&&!saveError,
      openLocal:(name,pass)=>Vault.open(group.id,name,pass,false),
      refresh(){
        if(profile!==owner)return;
        const node=$('header [data-act=profile]');
        if(node){node.querySelector('.avatar').innerHTML=cloud.badge(owner.badge);node.lastElementChild.textContent=owner.data.name}
        if(!current&&!liveLab&&$('#list'))$('#list').innerHTML=rows();
      },
      back:()=>profileView(), allowLocal:!pilot});
    return;
  }
  if(a==='cloud'&&cloud&&!profile){cloud.form('login',group?.id);return}
  if(!group)return;
  switch(a){
    case 'onlineCreate':if(onlineGroup()&&!profile)cloud.form('new',group.id);break;
    case 'openLocal':if(!profile)profileView(false,true);break;
    case 'linkCloud':localUpgrade();break;
    case 'leaveLocal':{
      const address=state.recoveryEmail;
      if(profile&&!profile.cloud&&onlineGroup()&&address&&closeLocal())cloud.form(v,group.id,address);
      break;
    }
    case 'admin':void openAdmin();break;
    case 'adminHome':showClassroom();break;
    case 'route':goLab('route');break;
    case 'life':if(group.id==='av')goLab('life');break;
    case 'career':goLab('career');break;
    case 'mission':if(training())goLab('mission');break;
    case 'labExit':exitLab();break;
    case 'remedial':remediation();break;
    case 'seenUpdates':
      if(profile){
        el.disabled=true;state.publications=releases();
        // Keep the notice visible until its acknowledgement is actually saved.
        if(await record())el.closest('.nf-news')?.remove();
        else el.disabled=false;
      }
      break;
    case 'mailLink':mailStart('link');break;
    case 'mailUnlink':mailStart('unlink');break;
    case 'mailRecover':mailStart('recover');break;
    case 'getRecovery':if(profile)recoveryForm(false);break;
    case 'recover':if(!profile)recoveryForm(true);break;
    case 'copyCode':{
      const code=$('#myRecovery');
      if(!code)break;
      try{await navigator.clipboard.writeText(code.textContent);el.textContent='Copiado ✓'}
      catch{const selection=window.getSelection();selection.selectAllChildren(code);el.textContent='Copia el texto seleccionado'}
      break;
    }
    case 'exit':
      if(profile&&pending){toast('Guardando tu avance. Vuelve a intentar en un momento.');break}
      if(profile&&saveError){modalBox('Hay cambios sin guardar',`<div class="stack"><p>${esc(saveError)}</p>${btn('close','Volver','btn primary')}${btn('discard','Salir sin guardar los últimos cambios','textbtn danger')}</div>`);break}
      await leaveAccount();signOutDevice();login();break;
    case 'discard':await leaveAccount();signOutDevice();login();break;
    case 'home':home(!!current);break;
    case 'profile':releaseMedia();stopVoice();profileView(v==='create');break;
    case 'auth':profileView(v==='create',true);break;
    case 'signout':
      if(profile&&!profile.cloud&&closeLocal()){modal.close();toast('Perfil cerrado.')}break;
    case 'myNotes':{
       const sessions=group.sessions.filter(s=>state.notes[s.id]);
       const entries=sessions.map(s=>'<article class="miss">'+btn('noteSource','Sesión '+s.n+icon('next'),'textbtn',s.n)+'<p class="nfNote">'+esc(state.notes[s.id])+'</p></article>').join('');
       modalBox('Mis apuntes','<div class="stack">'+(entries||'<p class="sub">Abre una sesión y pulsa «Añadir apuntes» para empezar.</p>')+(entries?btn('exportNotes','Descargar mis apuntes '+icon('down'),'btn outline'):'')+'</div>');break;
    }
    case 'noteSource':modal.close();openSession(i);notes();break;
    case 'exportNotes':{
       const draft=$('#notes'),notes=draft&&current?{...state.notes,[current.id]:draft.value.trim()}:state.notes;
       const lines=group.sessions.filter(s=>notes[s.id]).map(s=>'Sesión '+s.n+' · '+date(s)+'\n'+s.t+'\n'+notes[s.id]);
       if(!lines.length){draft?.focus();break}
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
      toast(saved?(profile?'Sesión guardada.':'Guardada solo durante esta visita.'):'Eliminada de guardadas.');break;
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
      if(!profile)toast('Apuntes temporales. Descárgalos antes de salir.');
      else if(await record())toast('Apuntes guardados en tu perfil.');
      break;
    }
    case 'done':{
      toggle(state.done,current.id);record();const on=state.done.includes(current.id);
      el.classList.toggle('active',on);el.setAttribute('aria-pressed',on);el.innerHTML=icon('check')+(on?'Sesión estudiada':'Marcar como estudiada');
      toast(!profile?'Marca temporal de esta visita.':on?'Sesión estudiada.':'Se quitó la marca.');break;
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
    case 'listen68':if(current?.guide===guide68&&lines68[v])speaker(lines68[v],el.dataset.slow==='1',el);break;
    case 'study68':
      if(current?.guide===guide68&&pages68[i]){tab='books';lesson=i;rememberPlace();detail();$('#pane').scrollIntoView({block:'start'})}break;
    case 'hide68':if(current?.guide===guide68)hide68(el);break;
    case 'key68':if(current?.guide===guide68)test68(el);break;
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
  guardPage();
  if(modal.open){if(!modal.querySelector('[data-copying],[data-admin-busy]'))modal.close();return}
  if($('#nf-admin')){showClassroom();return}
  if(liveLab){exitLab();return}
  if(current){home(true);return}
  if(guestWarning('exit'))return;
  modalBox('¿Salir del aula?',`<div class="stack">
    <p>${profile?.cloud?'Al salir se cerrará tu sesión en este dispositivo.':profile?'Tu avance se guarda en este navegador. Al salir se cerrará la sesión.':'Si sales del grupo perderás los apuntes temporales.'}</p>
    ${btn('close','Seguir en el aula','btn primary full')}
    ${btn('exit',profile?'Cerrar sesión y salir':'Salir del grupo','btn outline full')}</div>`);
});
window.addEventListener('storage',()=>{
  if(activeDevice&&Vault.consent()!==activeDevice){
    login();toast('La sesión de este dispositivo cambió en otra pestaña.');
  }
});
window.addEventListener('beforeunload',e=>{
  if(guestNotes()||profile&&(saveError||pending||modal.querySelector('[data-copying]'))){e.preventDefault();e.returnValue=''}
});
window.addEventListener('pageshow',e=>{if(e.persisted)initialScreen()});
window.addEventListener('pagehide',()=>{stopVoice();releaseMedia()});
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return;
  stopVoice();releaseMedia();
  for(const id of ['groupKey','personal','again']){
    const field=document.getElementById(id);
    if(field)field.type='password';
  }
  for(const box of document.querySelectorAll('#showPersonal,#showPassword'))box.checked=false;
});
// Activar solo con estilos y catálogo disponibles. El HTML de Muse queda intacto en el repo.
for(const old of document.querySelectorAll('head style')) old.disabled=true;
css.media='all';
document.documentElement.style.setProperty('--photo','url("'+photo+'")');
document.title='NorthFront · Área del alumno';
document.body.replaceChildren(...mount.children);
initialScreen();
})();
