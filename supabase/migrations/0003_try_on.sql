-- Virtual try-on: the most private data in the project.
-- The private photo storage itself is added in step 9.

create table public.body_profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  height_cm numeric(5, 1) not null check (height_cm between 100 and 250),
  weight_kg numeric(5, 1) check (weight_kg between 25 and 300),
  chest_cm numeric(5, 1),
  waist_cm numeric(5, 1),
  hips_cm numeric(5, 1),
  inseam_cm numeric(5, 1),
  foot_length_cm numeric(4, 1),
  fit_preference text not null default 'regular' check (fit_preference in ('slim', 'regular', 'relaxed')),
  adult_confirmed_at timestamptz not null, -- must confirm 18+
  consent_at timestamptz not null          -- must agree to photo use
);

-- Photos need a body profile first, so nobody can skip the 18+ and consent step.
create table public.body_photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.body_profiles (user_id) on delete cascade,
  storage_path text not null unique,
  kind text not null check (kind in ('face', 'full_body')),
  created_at timestamptz not null default now(),
  check (storage_path like user_id::text || '/%')
);
create index on public.body_photos (user_id);

-- Something to try on: a store product, or an image the user uploaded.
create table public.garments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id uuid references public.products (id) on delete cascade,
  image_path text,
  source_url text,
  garment_type text not null check (garment_type in ('upper', 'lower', 'full', 'footwear')),
  created_at timestamptz not null default now(),
  check (product_id is not null or image_path is not null),
  check (image_path is null or image_path like user_id::text || '/%')
);
create index on public.garments (user_id);
create index on public.garments (product_id);

create table public.tryon_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  garment_id uuid not null references public.garments (id) on delete cascade,
  body_photo_id uuid not null references public.body_photos (id) on delete cascade,
  provider text not null,
  status text not null default 'queued' check (status in ('queued', 'running', 'done', 'failed')),
  result_path text,
  suggested_size text,
  error text,
  created_at timestamptz not null default now()
);
create index on public.tryon_jobs (user_id, created_at desc);
create index on public.tryon_jobs (garment_id);
create index on public.tryon_jobs (body_photo_id);

do $$
declare t text;
begin
  foreach t in array array['body_profiles', 'body_photos', 'garments']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('create policy "Owner only" on public.%I for all to authenticated
      using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;

-- Jobs cost money, so only our server creates them. Owners can view and delete.
alter table public.tryon_jobs enable row level security;
revoke all on public.tryon_jobs from anon, authenticated;
grant select, delete on public.tryon_jobs to authenticated;
grant all on public.tryon_jobs to service_role;
create policy "Owner can read" on public.tryon_jobs for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Owner can delete" on public.tryon_jobs for delete to authenticated
  using (user_id = (select auth.uid()));
