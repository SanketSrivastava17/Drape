-- Catalogue: everything a visitor can browse without logging in.
-- Money is stored in whole paise (₹1 = 100 paise) to avoid rounding errors.

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  department text not null check (department in ('women', 'men')),
  garment_type text not null check (garment_type in ('upper', 'lower', 'full', 'footwear')),
  position int not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id),
  slug text not null unique,
  name text not null,
  brand text not null,
  description text not null,
  fabric text not null,
  colour text not null,
  price int not null check (price > 0),
  mrp int not null,
  is_trending boolean not null default false,
  created_at timestamptz not null default now(),
  check (mrp >= price)
);
create index on public.products (category_id);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url text not null,
  alt text not null,
  kind text not null check (kind in ('model', 'flat', 'detail')),
  position int not null default 0,
  unique (product_id, position)
);

-- One row per size. The body measurements say who the size is made for.
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  size text not null,
  position int not null default 0,
  stock int not null default 0 check (stock >= 0),
  body_chest_cm numeric(5, 1),
  body_waist_cm numeric(5, 1),
  body_hips_cm numeric(5, 1),
  foot_length_cm numeric(4, 1),
  unique (product_id, size)
);

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  cover_url text not null
);

create table public.collection_products (
  collection_id uuid not null references public.collections (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  position int not null default 0,
  primary key (collection_id, product_id)
);
create index on public.collection_products (product_id);

-- Security: visitors may read these tables but never change them.
do $$
declare t text;
begin
  foreach t in array array['categories', 'products', 'product_images',
    'product_variants', 'collections', 'collection_products']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('create policy "Anyone can read" on public.%I for select to anon, authenticated using (true)', t);
  end loop;
end $$;
