-- Search: a column the database fills in itself from each product's words,
-- and an index so those words can be looked up quickly.

alter table public.products
  add column search tsvector generated always as (
    to_tsvector('english',
      name || ' ' || brand || ' ' || colour || ' ' || fabric || ' ' || description)
  ) stored;

create index products_search_idx on public.products using gin (search);
