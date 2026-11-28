-- Run once in the private Supabase SQL Editor after both migrations.
-- First create the account through Authentication > Users and replace the email.
-- Never put a password, service key or applicant data in this file.
do $$
declare v_id uuid; v_email text := 'REPLACE_WITH_YOUR_ADMIN_EMAIL';
begin
  if exists(select 1 from public.admin_staff where role = 'administrator' and active) then
    raise exception 'An administrator already exists. Use Team & access instead.';
  end if;
  select id into v_id from auth.users where lower(email) = lower(v_email);
  if v_id is null then raise exception 'Create the authentication user and replace the email first.'; end if;
  insert into public.admin_staff(user_id, full_name, email, role, centre_ids, active)
    values(v_id, 'Society Administrator', lower(v_email), 'administrator', '{}', true);
end;
$$;
