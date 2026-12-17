// NorthFront · Web app de Apps Script. Conservar las propiedades al publicar
// nuevas versiones. Borrar nfRoot invalida las recuperaciones por correo.
function doPost(e) {
  const reply = data => ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
  const fail = error => reply({ok:false,error});
  const body = e && e.postData && e.postData.contents;
  if (typeof body !== 'string' || body.length > 1024) return fail('invalid');
  let req;
  try { req = JSON.parse(body); } catch (_) { return fail('invalid'); }
  const {action,purpose,binding,code} = req || {};
  const email = req && typeof req.email === 'string' ? req.email.trim().toLowerCase() : '';
  if (!['send','verify'].includes(action) || !['link','recover'].includes(purpose) ||
      typeof binding !== 'string' || !/^[a-f0-9]{32}$/.test(binding) ||
      email.length > 254 || email.startsWith('.') || email.includes('..') ||
      !/^[a-z0-9_+%'-][a-z0-9._+%'-]{0,63}@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(email) ||
      email.includes('.@') || (action === 'verify' && (typeof code !== 'string' || !/^\d{6}$/.test(code))))
    return fail('invalid');
  let lock;
  try {
    lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return fail('wait');
    const db = PropertiesService.getScriptProperties();
    let root = db.getProperty('nfRoot');
    if (!root) {
      if (action !== 'send') return fail('expired');
      root = Utilities.getUuid() + Utilities.getUuid();
      db.setProperty('nfRoot',root);
    }
    const mac = (...values) => Utilities.computeHmacSha256Signature(JSON.stringify(values),root,Utilities.Charset.UTF_8)
      .map(b => ('0'+(b & 255).toString(16)).slice(-2)).join('');
    const now = Date.now(), day = 86400000;
    const [user,domain] = email.split('@');
    // Agrupar variantes de Gmail solo para la cuota. La clave usa el correo completo.
    const mailbox = ['gmail.com','googlemail.com'].includes(domain)
      ? user.split('+')[0].replace(/\./g,'')+'@gmail.com' : email;
    const id = 'nfTo.'+mac('quota',mailbox);
    const entry = JSON.parse(db.getProperty(id) || '{"times":[]}');
    const tag = mac('challenge',purpose,binding,email);
    const proof = pin => mac('proof',tag,entry.until,pin);
    if (action === 'verify') {
      if (entry.tag !== tag || !(entry.until > now) || !entry.left) return fail('expired');
      const match = proof(code) === entry.proof;
      if (match || --entry.left === 0) db.setProperty(id,JSON.stringify({times:entry.times}));
      else db.setProperty(id,JSON.stringify(entry));
      if (!match) return fail(entry.left ? 'invalid' : 'limit');
      return reply({ok:true,key:mac('wrap-v1',binding,email).slice(0,32)});
    }
    const recent = t => now - t < day;
    const times = entry.times.filter(recent);
    if (times.some(t => now-t < 60000)) return fail('wait');
    const all = JSON.parse(db.getProperty('nfSends') || '[]').filter(recent);
    if (times.length >= 6 || all.length >= 90 || MailApp.getRemainingDailyQuota() < 1) return fail('limit');
    if (now - Number(db.getProperty('nfSweep') || 0) >= day) {
      const rows = db.getProperties();
      for (const k of Object.keys(rows))
        if (k.startsWith('nfTo.') && !JSON.parse(rows[k]).times.some(recent)) db.deleteProperty(k);
      db.setProperty('nfSweep',String(now));
    }
    const pin = String(parseInt(mac('pin',tag,Utilities.getUuid(),now).slice(0,12),16)%1000000).padStart(6,'0');
    entry.until = now + 600000;
    const task = purpose === 'link' ? 'confirmar tu correo' : 'recuperar tu perfil';
    MailApp.sendEmail({
      to:email,name:'NorthFront Language Group',subject:'NorthFront · Código para '+task,
      body:'Tu código para '+task+' en NorthFront es '+pin+'.\n\nEscríbelo en el aula donde lo solicitaste. Vence en 10 minutos y se usa una sola vez. No lo compartas con nadie.\n\nSi no lo solicitaste, ignora este mensaje.'
    });
    db.setProperties({
      nfSends:JSON.stringify(all.concat(now)),
      [id]:JSON.stringify({times:times.concat(now),tag,until:entry.until,left:5,proof:proof(pin)})
    });
    return reply({ok:true});
  } catch (_) { return fail('unavailable'); }
  finally { if (lock && lock.hasLock()) lock.releaseLock(); }
}
