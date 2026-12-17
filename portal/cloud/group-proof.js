// Match a shared classroom in the existing Muse export. This marker is
// public, never a substitute for mailbox verification or an admin role.
export async function groupProof(id){
  const course=globalThis.GRUPOS?.find(g=>g.id===id);
  if(!['g2','g3','g4','av'].includes(id)||!course?.clave)throw Error('NF_GROUP');
  const input=new TextEncoder().encode(JSON.stringify(['northfront-course-v1',id,course.clave]));
  const digest=await crypto.subtle.digest('SHA-256',input);
  return Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
}
