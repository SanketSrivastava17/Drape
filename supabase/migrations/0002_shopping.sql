-- Shopping: private data. Each person can only reach their own rows.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  department text check (department in ('women', 'men')),
  created_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  phone text not null,
  line1 text not null,
  city text not null,
  state text not null,
  pincode text not null check (pincode ~ '^[1-9][0-9]{5}$')
);
create index on public.addresses (user_id);

create table public.wishlist_items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);
create index on public.wishlist_items (product_id);

create table public.cart_items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  quantity int not null default 1 check (quantity between 1 and 10),
  created_at timestamptz not null default now(),
  primary key (user_id, variant_id)
);
create index on public.cart_items (variant_id);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id),
  status text not null default 'pending'
    check (status in ('pending', 'paid', 'failed', 'shipped', 'delivered', 'cancelled')),
  total int not null check (total > 0),
  address jsonb not null, -- a copy, so later address edits don't change old orders
  payment_ref text unique,
  created_at timestamptz not null default now()
);
create index on public.orders (user_id, created_at desc);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  variant_id uuid references public.product_variants (id) on delete set null,
  name text not null,
  size text not null,
  price int not null check (price > 0), -- price on the day of purchase
  quantity int not null check (quantity > 0)
);
create index on public.order_items (order_id);
create index on public.order_items (variant_id);

-- Owners can fully manage these.
do $$
declare t text;
begin
  foreach t in array array['addresses', 'wishlist_items', 'cart_items']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('grant all on public.%I to service_role', t);
    execute format('create policy "Owner only" on public.%I for all to authenticated
      using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()))', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
create policy "Owner only" on public.profiles for all to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Orders are read-only for shoppers. Only our server may create or change them,
-- otherwise someone could set their own total or mark an order as paid.
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
revoke all on public.orders, public.order_items from anon, authenticated;
grant select on public.orders, public.order_items to authenticated;
grant all on public.orders, public.order_items to service_role;
create policy "Owner can read" on public.orders for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Owner can read" on public.order_items for select to authenticated
  using (exists (
    select 1 from public.orders o
    where o.id = order_id and o.user_id = (select auth.uid())
  ));
