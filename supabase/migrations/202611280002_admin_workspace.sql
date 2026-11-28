-- Apply after 202611280001_admin_policy.sql. This migration contains no demo data.
begin;

create table public.admin_centres (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[A-Z0-9-]{2,12}$'),
  name text not null check (length(trim(name)) between 2 and 150),
  location text not null check (length(trim(location)) between 2 and 200),
  country text not null check (length(trim(country)) between 2 and 80),
  capacity integer not null check (capacity between 1 and 10000),
  status text not null default 'active' check (status in ('active', 'paused')),
  email text not null default '' check (length(email) <= 254),
  phone text not null default '' check (length(phone) <= 40),
  description text not null default '' check (length(description) <= 2000),
  revision integer not null default 1,
  updated_at timestamptz not null default now()
);

create table public.admin_staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null check (length(trim(full_name)) between 2 and 100),
  email text not null unique,
  role text not null references admin_private.roles(role),
  centre_ids uuid[] not null default '{}',
  active boolean not null default true,
  revision integer not null default 1,
  updated_at timestamptz not null default now()
);

create sequence admin_private.application_reference_seq;
create table public.admin_applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('PA-' || extract(year from now())::text || '-' || lpad(nextval('admin_private.application_reference_seq')::text, 6, '0')),
  full_name text not null check (length(trim(full_name)) between 2 and 150),
  email text not null check (email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' and length(email) <= 254),
  phone text not null check (phone ~ '^\+?[0-9[:space:]().-]{6,25}$'),
  country text not null check (length(trim(country)) between 2 and 80),
  practitioner text not null check (practitioner in ('lay', 'monk', 'novice', 'nun')),
  centre_id uuid not null references public.admin_centres(id),
  arrival date not null,
  departure date not null check (departure > arrival),
  status text not null default 'submitted' references admin_private.application_statuses(status),
  details jsonb not null default '{}' check (jsonb_typeof(details) = 'object'),
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  revision integer not null default 1
);
create index admin_applications_centre_status on public.admin_applications(centre_id, status, arrival, departure);
create index admin_applications_submitted on public.admin_applications(submitted_at desc);

create table public.admin_application_notes (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.admin_applications(id),
  body text not null check (length(trim(body)) between 1 and 2000),
  author_name text not null,
  created_at timestamptz not null default now()
);
create index admin_application_notes_parent on public.admin_application_notes(application_id, created_at);

create table public.admin_audit (
  id uuid primary key default gen_random_uuid(),
  entity text not null check (entity in ('application', 'centre', 'staff')),
  entity_id uuid not null,
  centre_id uuid,
  action text not null,
  summary text not null,
  actor_name text not null,
  actor_id uuid,
  created_at timestamptz not null default now()
);
create index admin_audit_time on public.admin_audit(created_at desc);

-- Database policy is authoritative. JWT user_metadata is never trusted for roles.
create function public.admin_can(p_permission text, p_centre_id uuid default null)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.admin_staff s
    join admin_private.role_permissions p on p.role = s.role
    where s.user_id = (select auth.uid()) and s.active and p.permission = p_permission
      and (s.role = 'administrator' or (p_centre_id is not null and p_centre_id = any(s.centre_ids)))
  );
$$;
revoke all on function public.admin_can(text, uuid) from public, anon;
grant execute on function public.admin_can(text, uuid) to authenticated;

alter table public.admin_centres enable row level security;
alter table public.admin_staff enable row level security;
alter table public.admin_applications enable row level security;
alter table public.admin_application_notes enable row level security;
alter table public.admin_audit enable row level security;

revoke all on public.admin_centres, public.admin_staff, public.admin_applications,
  public.admin_application_notes, public.admin_audit from public, anon, authenticated;
grant select on public.admin_centres, public.admin_staff, public.admin_applications,
  public.admin_application_notes, public.admin_audit to authenticated;

create policy centres_read on public.admin_centres for select to authenticated
  using ((select public.admin_can('centres.read', id)));
create policy staff_read on public.admin_staff for select to authenticated
  using (user_id = (select auth.uid()) or (select public.admin_can('team.read')));
create policy applications_read on public.admin_applications for select to authenticated
  using ((select public.admin_can('applications.read', centre_id)));
create policy notes_read on public.admin_application_notes for select to authenticated
  using (exists(select 1 from public.admin_applications a where a.id = application_id));
create policy audit_read on public.admin_audit for select to authenticated
  using ((select public.admin_can('audit.read', centre_id)));

-- Row-level writes are available only through guarded RPCs. Audit is append-only.
create function admin_private.audit_change()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_actor text; v_centre uuid; v_entity text; v_id uuid; v_summary text;
begin
  select full_name into v_actor from public.admin_staff where user_id = auth.uid();
  if tg_table_name = 'admin_applications' then
    v_entity := 'application'; v_id := new.id; v_centre := new.centre_id;
    v_summary := new.reference || ' · ' || new.status;
  elsif tg_table_name = 'admin_centres' then
    v_entity := 'centre'; v_id := new.id; v_centre := new.id;
    v_summary := new.code || ' · ' || new.status;
  else
    v_entity := 'staff'; v_id := new.user_id;
    v_summary := new.full_name || ' · ' || new.role || case when new.active then '' else ' · suspended' end;
  end if;
  insert into public.admin_audit(entity, entity_id, centre_id, action, summary, actor_name, actor_id)
    values(v_entity, v_id, v_centre, lower(tg_op), v_summary, coalesce(v_actor, 'System'), auth.uid());
  return new;
end;
$$;
revoke all on function admin_private.audit_change() from public, anon, authenticated;
create trigger application_audit after insert or update on public.admin_applications for each row execute function admin_private.audit_change();
create trigger centre_audit after insert or update on public.admin_centres for each row execute function admin_private.audit_change();
create trigger staff_audit after insert or update on public.admin_staff for each row execute function admin_private.audit_change();

create function admin_private.assert_capacity(p_centre uuid, p_arrival date, p_departure date, p_exclude uuid default null)
returns void language plpgsql security definer set search_path = '' as $$
declare v_capacity integer; v_status text; v_peak integer;
begin
  -- Serialize reservations and capacity edits for this centre to prevent overbooking.
  perform pg_advisory_xact_lock(hashtextextended(p_centre::text, 0));
  select capacity, status into v_capacity, v_status from public.admin_centres where id = p_centre;
  if not found or v_status <> 'active' then raise exception 'CENTRE_PAUSED'; end if;
  with points as (
    select p_arrival as day
    union select arrival from public.admin_applications
      where centre_id = p_centre and status in ('approved', 'arrived')
        and arrival > p_arrival and arrival < p_departure and id is distinct from p_exclude
  )
  select coalesce(max((select count(*) from public.admin_applications a
    where a.centre_id = p_centre and a.status in ('approved', 'arrived')
      and a.id is distinct from p_exclude and a.arrival <= points.day and a.departure > points.day)), 0)
    into v_peak from points;
  if v_peak >= v_capacity then raise exception 'CAPACITY_FULL'; end if;
end;
$$;
revoke all on function admin_private.assert_capacity(uuid, date, date, uuid) from public, anon, authenticated;

create function public.admin_create_application(p_input jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_centre uuid := (p_input->>'centre_id')::uuid;
begin
  if not public.admin_can('applications.update', v_centre) then raise exception 'FORBIDDEN'; end if;
  if not exists(select 1 from public.admin_centres where id = v_centre and status = 'active') then raise exception 'CENTRE_PAUSED'; end if;
  insert into public.admin_applications(full_name, email, phone, country, practitioner, centre_id, arrival, departure)
  values(trim(p_input->>'full_name'), lower(trim(p_input->>'email')), trim(p_input->>'phone'),
    trim(p_input->>'country'), p_input->>'practitioner', v_centre, (p_input->>'arrival')::date, (p_input->>'departure')::date)
  returning id into v_id;
  return v_id;
end;
$$;
revoke all on function public.admin_create_application(jsonb) from public, anon;
grant execute on function public.admin_create_application(jsonb) to authenticated;

create function public.admin_update_application(p_id uuid, p_expected_revision integer, p_status text, p_centre_id uuid, p_note text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare v_old public.admin_applications; v_actor text;
begin
  select * into v_old from public.admin_applications where id = p_id for update;
  if not found or not public.admin_can('applications.update', v_old.centre_id)
    or not public.admin_can('applications.update', p_centre_id) then raise exception 'FORBIDDEN'; end if;
  if p_expected_revision is null or v_old.revision <> p_expected_revision then raise exception 'APP_CONFLICT'; end if;
  if p_status is null or (p_status <> v_old.status and not exists(select 1 from admin_private.status_transitions
    where from_status = v_old.status and to_status = p_status)) then raise exception 'INVALID_TRANSITION'; end if;
  if p_note is null or length(p_note) > 2000 or (p_status <> v_old.status and p_status in ('declined', 'cancelled') and length(trim(p_note)) < 3)
    then raise exception 'NOTE_REQUIRED'; end if;
  if v_old.status in ('arrived', 'completed') and p_centre_id <> v_old.centre_id then raise exception 'INVALID_TRANSITION'; end if;
  if p_status in ('approved', 'arrived') and (v_old.status not in ('approved', 'arrived') or p_centre_id <> v_old.centre_id) then
    perform admin_private.assert_capacity(p_centre_id, v_old.arrival, v_old.departure, p_id);
  end if;
  update public.admin_applications set status = p_status, centre_id = p_centre_id,
    updated_at = now(), revision = revision + 1 where id = p_id;
  if length(trim(p_note)) > 0 then
    select full_name into v_actor from public.admin_staff where user_id = auth.uid();
    insert into public.admin_application_notes(application_id, body, author_name) values(p_id, trim(p_note), v_actor);
  end if;
end;
$$;
revoke all on function public.admin_update_application(uuid, integer, text, uuid, text) from public, anon;
grant execute on function public.admin_update_application(uuid, integer, text, uuid, text) to authenticated;

create function public.admin_save_centre(p_input jsonb, p_id uuid default null, p_expected_revision integer default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_peak integer; v_capacity integer := (p_input->>'capacity')::integer;
begin
  if not public.admin_can(case when p_id is null then 'centres.create' else 'centres.update' end, p_id)
    then raise exception 'FORBIDDEN'; end if;
  if p_id is null then
    insert into public.admin_centres(code, name, location, country, capacity, status, email, phone, description)
      values(upper(trim(p_input->>'code')), trim(p_input->>'name'), trim(p_input->>'location'), trim(p_input->>'country'),
        v_capacity, p_input->>'status', trim(p_input->>'email'), trim(p_input->>'phone'), trim(p_input->>'description')) returning id into v_id;
  else
    perform pg_advisory_xact_lock(hashtextextended(p_id::text, 0));
    if not exists(select 1 from public.admin_centres where id = p_id and revision = p_expected_revision) then raise exception 'APP_CONFLICT'; end if;
    select coalesce(max((select count(*) from public.admin_applications a where a.centre_id = p_id and a.status in ('approved', 'arrived')
      and a.arrival <= point.day and a.departure > point.day)), 0) into v_peak
    from (select current_date as day union select arrival from public.admin_applications where centre_id = p_id and arrival >= current_date) point;
    if v_capacity < v_peak then raise exception 'CAPACITY_FULL'; end if;
    update public.admin_centres set code = upper(trim(p_input->>'code')), name = trim(p_input->>'name'),
      location = trim(p_input->>'location'), country = trim(p_input->>'country'), capacity = v_capacity,
      status = p_input->>'status', email = trim(p_input->>'email'), phone = trim(p_input->>'phone'),
      description = trim(p_input->>'description'), revision = revision + 1, updated_at = now() where id = p_id returning id into v_id;
  end if;
  return v_id;
end;
$$;
revoke all on function public.admin_save_centre(jsonb, uuid, integer) from public, anon;
grant execute on function public.admin_save_centre(jsonb, uuid, integer) to authenticated;

create function public.admin_save_staff(p_input jsonb, p_user_id uuid default null, p_expected_revision integer default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_centres uuid[];
begin
  if not public.admin_can('team.manage') then raise exception 'FORBIDDEN'; end if;
  perform pg_advisory_xact_lock(hashtextextended('admin_staff_management', 0));
  select coalesce(array_agg(value::uuid), '{}') into v_centres from jsonb_array_elements_text(p_input->'centre_ids');
  if exists(select 1 from unnest(v_centres) x where not exists(select 1 from public.admin_centres where id = x)) then raise exception 'INVALID_INPUT'; end if;
  if p_input->>'role' <> 'administrator' and cardinality(v_centres) = 0 then raise exception 'CENTRE_REQUIRED'; end if;
  if p_user_id is not null then
    if p_user_id = auth.uid() then raise exception 'CANNOT_EDIT_SELF'; end if;
    if not exists(select 1 from public.admin_staff where user_id = p_user_id and revision = p_expected_revision) then raise exception 'APP_CONFLICT'; end if;
    update public.admin_staff set full_name = trim(p_input->>'full_name'), role = p_input->>'role',
      centre_ids = v_centres, active = (p_input->>'active')::boolean,
      revision = revision + 1, updated_at = now() where user_id = p_user_id returning user_id into v_id;
  else
    select id into v_id from auth.users where lower(email) = lower(trim(p_input->>'email'));
    if v_id is null then raise exception 'STAFF_ACCOUNT_NOT_FOUND'; end if;
    insert into public.admin_staff(user_id, full_name, email, role, centre_ids, active)
      values(v_id, trim(p_input->>'full_name'), lower(trim(p_input->>'email')), p_input->>'role', v_centres, (p_input->>'active')::boolean);
  end if;
  return v_id;
end;
$$;
revoke all on function public.admin_save_staff(jsonb, uuid, integer) from public, anon;
grant execute on function public.admin_save_staff(jsonb, uuid, integer) to authenticated;

commit;
