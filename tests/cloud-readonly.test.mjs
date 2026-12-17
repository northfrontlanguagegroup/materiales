// Match the read-only transaction used by PostgREST for stable procedures.
import {createTestDatabase} from './cloud-run.mjs';
import assert from 'node:assert/strict';
const db=await createTestDatabase();
try{
  await db.exec(`
    insert into private.nf_classrooms(group_code,materials)
    values('g3','{"group":{"id":"g3","grabaciones":[]},"books":{},"exams":{}}');
    insert into private.nf_enrollments(email,group_code,is_admin)
    values('owner47@example.invalid','g3',true);
    insert into auth.users(id,email,email_confirmed_at)
    values('00000000-0000-4000-8000-000000000047','owner47@example.invalid',now());
    insert into auth.sessions(id,user_id,created_at)
    values('10000000-0000-4000-8000-000000000047','00000000-0000-4000-8000-000000000047',now());
    set role authenticated;
    select set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000047","session_id":"10000000-0000-4000-8000-000000000047"}',false);
    select public.nf_open('Owner47',null,false);
  `);
  await db.exec('begin read only');
  const result=(await db.query('select public.nf_classroom() as room')).rows[0].room;
  assert.equal(result.isAdmin,true);
  assert.equal(result.group.id,'g3');
  await db.exec('rollback');
  console.log('PASS read-only classroom access after login');
}finally{await db.close()}
