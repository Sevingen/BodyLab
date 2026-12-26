create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    display_name text,
    avatar_url text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
revoke all on table public.profiles from anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;

drop policy if exists "profiles_select_own" on public.profiles;
drop policy if exists "profiles_insert_own" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

create policy "profiles_select_own"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);

create policy "profiles_insert_own"
on public.profiles for insert
to authenticated
with check ((select auth.uid()) = id);

create policy "profiles_update_own"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

create table if not exists public.saved_programs (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    name text not null,
    program_data jsonb not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.saved_programs
    drop column if exists local_origin_key;

alter table public.saved_programs enable row level security;
revoke all on table public.saved_programs from anon, authenticated;
grant select, insert, update, delete on table public.saved_programs to authenticated;

drop policy if exists "saved_programs_select_own" on public.saved_programs;
drop policy if exists "saved_programs_insert_own" on public.saved_programs;
drop policy if exists "saved_programs_update_own" on public.saved_programs;
drop policy if exists "saved_programs_delete_own" on public.saved_programs;

create policy "saved_programs_select_own"
on public.saved_programs for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "saved_programs_insert_own"
on public.saved_programs for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "saved_programs_update_own"
on public.saved_programs for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "saved_programs_delete_own"
on public.saved_programs for delete
to authenticated
using ((select auth.uid()) = user_id);

create table if not exists public.measurements (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    measured_at date not null,
    kilo numeric,
    bel numeric,
    gogus numeric,
    sag_kol numeric,
    sol_kol numeric,
    sag_bacak numeric,
    sol_bacak numeric,
    kalca numeric,
    yag_orani numeric,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.measurements
    drop column if exists local_origin_key;

alter table public.measurements enable row level security;
revoke all on table public.measurements from anon, authenticated;
grant select, insert, update, delete on table public.measurements to authenticated;

drop policy if exists "measurements_select_own" on public.measurements;
drop policy if exists "measurements_insert_own" on public.measurements;
drop policy if exists "measurements_update_own" on public.measurements;
drop policy if exists "measurements_delete_own" on public.measurements;

create policy "measurements_select_own"
on public.measurements for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "measurements_insert_own"
on public.measurements for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "measurements_update_own"
on public.measurements for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "measurements_delete_own"
on public.measurements for delete
to authenticated
using ((select auth.uid()) = user_id);

create table if not exists public.nutrition_days (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    date date not null,
    day_data jsonb not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),
    unique (user_id, date)
);

alter table public.nutrition_days enable row level security;
revoke all on table public.nutrition_days from anon, authenticated;
grant select, insert, update, delete on table public.nutrition_days to authenticated;

drop policy if exists "nutrition_days_select_own" on public.nutrition_days;
drop policy if exists "nutrition_days_insert_own" on public.nutrition_days;
drop policy if exists "nutrition_days_update_own" on public.nutrition_days;
drop policy if exists "nutrition_days_delete_own" on public.nutrition_days;

create policy "nutrition_days_select_own"
on public.nutrition_days for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "nutrition_days_insert_own"
on public.nutrition_days for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "nutrition_days_update_own"
on public.nutrition_days for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "nutrition_days_delete_own"
on public.nutrition_days for delete
to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.handle_new_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, display_name)
    values (
        new.id,
        coalesce(new.raw_user_meta_data ->> 'display_name', new.email)
    )
    on conflict (id) do update
    set
        display_name = excluded.display_name,
        updated_at = now();
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_profile();
