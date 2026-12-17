# NorthFront cloud accounts — staging only

This branch is NOT deployed. Create a dedicated Supabase project owned by NorthFront.
Run SQL migrations in order. Enable email confirmation and configure approved redirect URLs.
Use the Supabase publishable key in the browser; NEVER expose a service_role or secret key.
The schema intentionally grants users read-only access to their own records.
No client can grant XP, coins, or record verified exams. Implement a server-side verifier
that checks authenticated identity, activity eligibility, score and idempotency before
writing progress or reward ledger entries. Do not use user-supplied score as proof.

Migration plan:
1. Export each local profile with user consent while still on its original device.
2. Sign in to a verified cloud account and associate the export with that user.
3. Validate schema, group membership, duplicates and maximum reward amounts server-side.
4. Import idempotently, keep original local data until cloud data is verified.
5. Test same-account access on two devices and isolation between two test accounts.

Before production: implement admin-controlled group enrollment, password recovery,
rate limits, backups, privacy notice, consent, and account deletion workflow.
Do not switch production over until end-to-end tests pass.
