// Disposable local PostgreSQL only. No network, project keys or live database.
// npm install --prefix /tmp/northfront-db --ignore-scripts --no-audit --no-fund @electric-sql/pglite@0.6.3
// PGLITE_DIR=/tmp/northfront-db node tests/cloud-run.mjs [tests/cloud-career.sql ...]
// Optional: point NF_CAREER_FIXTURE at trusted local SQL outside the repository.
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const careerFixture = process.env.NF_CAREER_FIXTURE;
const from = createRequire(process.env.PGLITE_DIR
  ? join(resolve(process.env.PGLITE_DIR), 'package.json') : import.meta.url);
const { PGlite } = from('@electric-sql/pglite');

const fixtures = `
create role anon nologin;
create role authenticated nologin;
create role service_role nologin bypassrls;
create schema auth;
create schema extensions;
create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  email_confirmed_at timestamptz,
  created_at timestamptz default now(),
  raw_user_meta_data jsonb default '{}'::jsonb
);
create table auth.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz default now(),
  not_after timestamptz
);
create function auth.jwt() returns jsonb language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claims', true), '')::jsonb, '{}'::jsonb)
$$;
create function auth.uid() returns uuid language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claim.sub', true), ''),
                  auth.jwt()->>'sub')::uuid
$$;
create function auth.role() returns text language sql stable as $$
  select coalesce(nullif(current_setting('request.jwt.claim.role', true), ''),
                  auth.jwt()->>'role')
$$;
grant usage on schema auth, public to anon, authenticated, service_role;
-- Reproduce permissive data API grants, so missing row policies are observable.
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
`;

async function executeFile(db, file) {
  let sql = await readFile(join(root, file), 'utf8');
  if (file === 'tests/cloud-career.sql') {
    // The historical game fixture predates invitation-only registration.
    // Install its enrollment rows first, without modifying its answer bank.
    const enroll = sql.match(/insert into private[.]nf_enrollments[^;]+;/i)?.[0];
    if (!enroll) throw Error('Missing career fixture enrollment');
    sql = sql.replace(enroll, '').replace('insert into auth.users', enroll+'\ninsert into auth.users');
  }
  try {
    await db.exec(sql);
  } catch (error) {
    const line = error.position && sql.slice(0, Number(error.position) - 1).split('\n').length;
    throw new Error([file + (line ? ':' + line : ''), error.message, error.detail, error.where]
      .filter(Boolean).join('\n'));
  }
}

export async function createTestDatabase() {
  const db = await PGlite.create();
  try {
    await db.exec(fixtures);
    const files = (await readdir(join(root, 'supabase/migrations'))).filter(f => f.endsWith('.sql'))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
    if (!files.length) throw new Error('No SQL migrations found');
    for (const file of files) await executeFile(db, 'supabase/migrations/' + file);
    if (careerFixture) {
      // Never include the private fixture's path, SQL or values in the test output.
      try {
        const sql = await readFile(careerFixture, 'utf8');
        if (!sql.trim()) throw new Error();
        await db.exec(sql);
      } catch {
        throw new Error('Could not load private NF_CAREER_FIXTURE into local PostgreSQL');
      }
    }
    return db;
  } catch (error) {
    await db.close();
    throw error;
  }
}

async function main() {
  const files = (await readdir(join(root, 'tests')))
    .filter(f => /^cloud-[\w-]+\.sql$/.test(f)).sort().map(f => 'tests/' + f);
  const selection = process.argv.length > 2 ? process.argv.slice(2) : files;
  const db = await createTestDatabase();
  try {
    console.log('Local migrations passed on', (await db.query('select version()')).rows[0].version.split(' on ')[0]);
    if (!selection.length) throw new Error('No SQL tests found');
    for (const file of selection) {
      if (!files.includes(file)) throw new Error('Unknown test: ' + file);
      if (file === 'tests/cloud-career.sql' && !careerFixture) {
        console.log('SKIP', file, '(requires private NF_CAREER_FIXTURE)');
        continue;
      }
      await executeFile(db, file);
      console.log('PASS', file);
    }
  } finally {
    await db.close();
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
