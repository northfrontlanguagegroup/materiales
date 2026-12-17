import {createClient} from 'npm:@supabase/supabase-js@2.120.1'
import {classroomHandler} from './handler.js'

// All privileged configuration is read in the Edge runtime. Public values
// mirror the production client and the existing NorthFront mail service.
const url=Deno.env.get('SUPABASE_URL')!
const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const client=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}})
const projectKey='sb_publishable_tyxKpfnj_Lw_NvbSv6UEfw_XgVcttS9'
const endpoint='https://script.google.com/macros/s/AKfycbzaCbtskbM_vGHaMYlwrXJxSjlyIcRwJFrCVS8SEpgtDxkjU2uWZde5ygIf_dGkEmH_LQ/exec'

async function db(p_action:string,p_input:Record<string,unknown>){
  const {data,error}=await client.rpc('nf_registration',{p_action,p_input})
  if(error||!data)throw Error('Enrollment unavailable')
  return data
}
async function mail(message:Record<string,string>){
  // Google ContentService redirects once to a signed results document.
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
    body:JSON.stringify(message),signal:AbortSignal.timeout(18000),redirect:'follow'})
  if(!response.ok||!['script.google.com','script.googleusercontent.com'].includes(new URL(response.url).hostname))
    throw Error('Mail unavailable')
  return await response.json()
}
Deno.serve(classroomHandler({db,mail,accounts:client.auth.admin,projectKey}))
