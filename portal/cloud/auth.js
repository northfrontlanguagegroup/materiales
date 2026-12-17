// NorthFront cloud auth adapter. Load only after supplying Supabase URL and publishable key.
export async function createCloudAuth({url,publishableKey,createClient}){
  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url))throw new Error('Invalid Supabase URL');
  if(typeof publishableKey!=='string'||!publishableKey)throw new Error('Missing publishable key');
  if(typeof createClient!=='function')throw new Error('Supabase client library required');
  const client=createClient(url,publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  return {
    async signUp(email,password){return client.auth.signUp({email,password});},
    async signIn(email,password){return client.auth.signInWithPassword({email,password});},
    async signOut(){return client.auth.signOut();},
    async currentUser(){const {data,error}=await client.auth.getUser();if(error)throw error;return data.user;},
    async resetPassword(email,redirectTo){return client.auth.resetPasswordForEmail(email,{redirectTo});},
    async myProfile(){const {data,error}=await client.from('student_profiles').select('*').single();if(error)throw error;return data;},
    async myProgress(){const {data,error}=await client.from('student_progress').select('*');if(error)throw error;return data;},
    async myRewards(){const {data,error}=await client.from('reward_ledger').select('event_key,xp_delta,coin_delta,awarded_at');if(error)throw error;return data;},
    client
  };
}
