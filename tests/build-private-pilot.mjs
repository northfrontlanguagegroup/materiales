// node tests/build-private-pilot.mjs ./index.html /path/to/private-site/dist
// Material for enrolled students is loaded from Supabase only after nf_open.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {cpSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {createRequire} from 'node:module';
const [source,output]=process.argv.slice(2);
if(!source||!output||!resolve(output).endsWith('/dist'))throw Error('Specify input file and private dist directory');
const photo=execFileSync(process.execPath,['tests/cloud-classroom.mjs',source,'photo'],{encoding:'utf8'});
const require=createRequire(import.meta.url);
const sdkDir=dirname(require.resolve('@supabase/supabase-js',{paths:[process.env.SUPABASE_JS_DIR||process.cwd()]}));
const sdk=readFileSync(join(sdkDir,'umd/supabase.js'));
const integrity='sha384-'+createHash('sha384').update(sdk).digest('base64');
const auth=readFileSync('portal/cloud/auth.js','utf8');
if(!auth.includes(integrity))throw Error('Unexpected SDK build');
const dest=join(output,'portal');
mkdirSync(dest,{recursive:true});
for(const file of ['study/pdf.js','aula.css','exam-status.js','DMSans_400Regular.woff','DMSans_700Bold.woff','BarlowCondensed_700Bold.woff','Barlow-OFL.txt','DMSans-OFL.txt',
 'cloud','career','advanced'])cpSync('portal/'+file,join(dest,file),{recursive:true,
 filter:name=>!name.includes('/node_modules/')&&!name.endsWith('.map')});
writeFileSync(join(dest,'cloud/supabase.js'),sdk);
cpSync(join(sdkDir,'../LICENSE'),join(dest,'cloud/supabase-LICENSE.txt'));
writeFileSync(join(dest,'cloud/auth.js'),auth.replace(/const sdkUrl='https:\/\/cdn\.jsdelivr\.net\/[^']+';/,
 "const sdkUrl=new URL('./supabase.js',import.meta.url).href;"));
// The legacy optional local recovery service is intentionally unused on the pilot.
const main=readFileSync('portal/estudio.js','utf8').replace(/https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]+\/exec/g,'');
writeFileSync(join(dest,'estudio.js'),main);
const html=`<!doctype html>
<html lang="es-MX" data-nf-pilot>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>NorthFront · Aula privada</title>
<style>body{background-image:url("${photo}")}</style>
<link id="nf-style" rel="stylesheet" href="./portal/aula.css">
<script>window.activo=-1;window.GRUPOS=[];window.LIBROS={};window.EXAMENES={};</script>
<script defer src="./portal/estudio.js"></script>
<script defer src="./portal/exam-status.js"></script>
</head>
<body><main><h1>NorthFront</h1><p>Abriendo el aula privada…</p><noscript>Activa JavaScript para entrar al aula.</noscript></main></body>
</html>`;
if(html.includes('drive.google')||html.includes('clave:'))throw Error('Unexpected classroom data');
writeFileSync(join(output,'index.html'),html);
