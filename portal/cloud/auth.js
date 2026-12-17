import {config} from './config.js';

// SHA-384 of the unmodified npm distribution, identical to the jsDelivr file.
const sdkUrl='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js';
const integrity='sha384-FwcSWLQVADltHPNUvAcFYVAWQOxfo21+ooyn1d4/w2k41CctUzs4Fn9o3nO11RE7';
let sdk;
function browserClient(){
  if(!sdk)sdk=new Promise((resolve,reject)=>{
    const tag=document.createElement('script');
    tag.src=sdkUrl;tag.integrity=integrity;tag.crossOrigin='anonymous';tag.referrerPolicy='no-referrer';
    const timeout=setTimeout(()=>tag.onerror(),10000);
    tag.onerror=()=>{clearTimeout(timeout);sdk=null;tag.remove();reject(new Error('No se pudo cargar el acceso en línea.'))};
    tag.onload=()=>{
      clearTimeout(timeout);
      if(typeof globalThis.supabase?.createClient==='function')resolve(globalThis.supabase.createClient);
      else tag.onerror();
    };
    document.head.append(tag);
  });
  return sdk;
}
const maxAge=30*24*60*60*1000;
const expired=()=>new Error('La sesión cambió o venció. Vuelve a entrar.');
const invalidLink=()=>new Error('Solicita otro enlace y ábrelo en el mismo navegador donde lo pediste.');
function result({data,error}){if(error)throw error;return data}

export async function createCloudAuth(options=config){
  if(!options)return null;
  const {url,publishableKey}=options;
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey))
    throw new Error('Revisa la configuración pública de NorthFront.');
  const base=location.origin+location.pathname;
  const params=new URLSearchParams(location.search),link=params.get('nf_auth'),code=params.get('code');
  if(link)history.replaceState(history.state,'',location.pathname);
  const create=options.createClient||await browserClient();
  const key='nf.auth.1.'+new URL(url).hostname;
  const listeners=new Set();
  let active=null,timer,sequence=0,callback=link;
  function stored(){
    try{
      const raw=localStorage.getItem(key),entry=JSON.parse(raw);
      if(entry&&entry.until>Date.now()&&typeof entry.id==='string'&&typeof entry.value==='string')return entry;
      if(raw&&raw===localStorage.getItem(key))localStorage.removeItem(key);
    }catch{}
    return null;
  }

  // Each login gets its own SDK storage key (and therefore its own broadcast
  // channel). An old tab must never start sending requests as a new student.
  // PKCE verifiers are shared across the requesting tab and the email callback.
  function client(entry){
    const id=entry?.id||crypto.randomUUID(),storageKey=key+'.'+id;
    const memory=new Map();
    let durable=!!entry,until=entry?.until,disposed=false;
    const verifier=k=>k.endsWith('-code-verifier')?key+k.slice(storageKey.length):null;
    const storage={
      getItem(k){
        if(disposed)return null;
        if(verifier(k))return localStorage.getItem(verifier(k));
        if(k===storageKey&&durable){
          const now=stored();
          return now?.id===id?now.value:null;
        }
        return memory.get(k)??null;
      },
      setItem(k,value){
        if(disposed)return;
        if(verifier(k))return localStorage.setItem(verifier(k),value);
        if(k===storageKey&&durable){
          if(stored()?.id!==id)throw expired();
          localStorage.setItem(key,JSON.stringify({id,until,value}));
        }else memory.set(k,value);
      },
      removeItem(k){
        if(disposed)return;
        if(verifier(k))return localStorage.removeItem(verifier(k));
        if(k===storageKey&&durable&&stored()?.id===id)localStorage.removeItem(key);
        memory.delete(k);
      }
    };
    const api=create(url,publishableKey,{auth:{storage,storageKey,flowType:'pkce',
      persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
    const account={
      api,id,until,user:null,recovery:false,
      remember(){
        const value=memory.get(storageKey);
        if(!value)throw expired();
        until=Date.now()+maxAge;
        localStorage.setItem(key,JSON.stringify({id,until,value}));
        memory.delete(storageKey);durable=true;account.until=until;
      },
      valid(){return !disposed&&(!durable||stored()?.id===id)},
      detach(){
        // Remove the remembered session before waiting on the network. Keep
        // one volatile copy solely to revoke this device with the provider.
        if(!durable)return;
        const last=stored();
        if(last?.id===id){
          memory.set(storageKey,last.value);
          localStorage.removeItem(key);
        }
        durable=false;
      },
      dispose(clear=false){
        if(clear&&durable&&stored()?.id===id)localStorage.removeItem(key);
        disposed=true;memory.clear();void api.auth.dispose?.();
      }
    };
    api.auth.onAuthStateChange((event,session)=>{
      if(active===account&&(event==='SIGNED_OUT'||(session&&session.user.id!==account.user.id)))invalidate();
    });
    return account;
  }
  function invalidate(){
    if(!active)return;
    const old=active;active=null;sequence++;clearTimeout(timer);
    old.dispose(true);
    for(const fn of listeners)fn();
  }
  function check(){
    if(active&&!active.valid())invalidate();
  }
  addEventListener('storage',e=>{if(e.key===key||e.key===null)check()});
  addEventListener('pageshow',check);
  function watch(){
    clearTimeout(timer);check();
    if(active?.until)timer=setTimeout(watch,Math.min(86400000,Math.max(1,active.until-Date.now())));
  }
  async function login(entry,open,remember){
    if(active)throw new Error('Cierra la sesión actual antes de entrar con otra cuenta.');
    const attempt=++sequence,account=client(entry);
    try{
      if(open)account.recovery=await open(account.api.auth);
      const {user}=result(await account.api.auth.getUser());
      if(attempt!==sequence||!account.valid()||!user?.id)throw expired();
      account.user=user;
      if(remember&&!entry)account.remember();
      active=account;watch();
      return {user,remember:!!account.until,recovery:account.recovery};
    }catch(e){account.dispose();throw e}
  }
  async function signOut(){
    const old=active;
    sequence++;active=null;clearTimeout(timer);
    if(!old)return;
    try{old.detach();result(await old.api.auth.signOut({scope:'local'}))}
    finally{old.dispose(true)}
  }
  async function emailFlow(fn){
    if(active)throw new Error('Primero cierra tu sesión.');
    const temp=client();
    try{await fn(temp.api.auth)}finally{temp.dispose()}
  }
  return {
    async signUp(email,password,alias){
      await emailFlow(async auth=>{
        const data=result(await auth.signUp({email,password,options:{
          data:{display_name:alias},emailRedirectTo:base+'?nf_auth=confirm'
        }}));
        if(data.session){
          await auth.signOut({scope:'local'});
          throw new Error('Activa la confirmación de correo en el proyecto de prueba.');
        }
      });
    },
    async signIn(email,password,remember=false){
      const session=await login(null,async auth=>{
        result(await auth.signInWithPassword({email,password}));
        return false;
      },remember===true);
      return session.user;
    },
    async requestReset(email){
      await emailFlow(async auth=>result(await auth.resetPasswordForEmail(email,{redirectTo:base+'?nf_auth=recovery'})));
    },
    async changePassword(password){
      check();
      if(!active?.recovery)throw invalidLink();
      const account=active;
      result(await account.api.auth.updateUser({password}));
      if(account===active)await signOut();
    },
    signOut,
    async resume(){
      check();
      if(active)return {user:active.user,remember:!!active.until,recovery:active.recovery};
      if(callback){
        const kind=callback;callback=null;
        if(!code||!['confirm','recovery'].includes(kind))throw invalidLink();
        return login(null,async auth=>{
          const {data,error}=await auth.exchangeCodeForSession(code);
          if(error||!data?.session||(kind==='recovery')!==(data.redirectType==='recovery'))throw invalidLink();
          return kind==='recovery';
        },false);
      }
      const entry=stored();
      if(!entry)return null;
      return login(entry,null,true);
    },
    async rpc(name,params={}){
      check();
      const account=active;
      if(!account||account.recovery)throw expired();
      const response=await account.api.rpc(name,params);
      check();
      if(active!==account)throw expired();
      return result(response);
    },
    onLogout(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
  };
}
