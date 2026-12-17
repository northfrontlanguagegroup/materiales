-- Preserve the original game migration and its existing curriculum.
-- Fresh installations move its entry point out of the API schema.
-- The hosted pilot already has this private function and its invoker wrapper.
do $$
begin
  if to_regprocedure('private.career_step(bigint,jsonb)') is null then
    alter function public.career_step(bigint,jsonb) set schema private;
    -- Only the owner of the private function can call the old internal name.
    create function public.nf_student() returns uuid language sql stable
      security invoker set search_path='' as $body$select private.nf_student()$body$;
    revoke all on function public.nf_student() from public,anon,authenticated,service_role;
  end if;
end $$;
create or replace function public.career_step(p_revision bigint,p_action jsonb)
returns jsonb language sql security invoker set search_path='' as $$
  select private.career_step(p_revision,p_action)
$$;
revoke all on function public.career_step(bigint,jsonb) from public,anon;
grant execute on function public.career_step(bigint,jsonb) to authenticated;

-- A display name and an illustration are personal preferences. Neither
-- controls enrollment, identity, achievements or account recovery.
create function private.nf_profile(p_action text,p_revision bigint,p_alias text,p_badge integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  uid uuid := private.nf_student();
  sid_now uuid := (auth.jwt()->>'session_id')::uuid;
  nickname text := btrim(coalesce(p_alias,''));
  output jsonb;
begin
  case p_action
    when 'edit' then
      if length(nickname) not between 2 and 28 or nickname ~ '[[:cntrl:]]'
        or p_badge is null or p_badge not between 0 and 5
      then raise exception 'NF_PROFILE'; end if;
      update public.student_profiles set display_name=nickname,badge=p_badge,
        profile_revision=profile_revision+1,updated_at=now()
      where user_id=uid and profile_revision=p_revision;
      if not found then raise exception 'NF_PROFILE_CONFLICT'; end if;
    when 'others' then
      update private.nf_sessions set closed=true
        where student=uid and sid<>sid_now and not closed;
    when 'read' then null;
    else raise exception 'NF_PROFILE';
  end case;
  select jsonb_build_object('name',p.display_name,'badge',p.badge,'revision',p.profile_revision,
    'since',p.created_at,'lastSave',greatest(n.updated_at,c.updated_at),
    'others',(select count(*) from private.nf_sessions t join auth.sessions s on s.id=t.sid
      where t.student=uid and t.sid<>sid_now and not t.closed and t.expires_at>now()
        and (s.not_after is null or s.not_after>now())))
    into strict output from public.student_profiles p
    join private.nf_notebooks n on n.student=p.user_id
    left join private.nf_career c on c.student=p.user_id where p.user_id=uid;
  return output;
end $$;
create function public.nf_profile(p_action text,p_revision bigint,p_alias text,p_badge integer)
returns jsonb language sql security invoker set search_path='' as $$
  select private.nf_profile(p_action,p_revision,p_alias,p_badge)
$$;
revoke all on function private.nf_profile(text,bigint,text,integer),
  public.nf_profile(text,bigint,text,integer) from public,anon;
grant execute on function private.nf_profile(text,bigint,text,integer),
  public.nf_profile(text,bigint,text,integer) to authenticated;
