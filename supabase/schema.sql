create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new',
  company_name text not null,
  contact_name text not null,
  email text not null,
  product_or_hs_code text not null,
  origin_port text not null,
  destination_port text not null,
  incoterms text not null constraint quote_requests_incoterms_valid check (
    incoterms in (
      'EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU',
      'DDP', 'FAS', 'FOB', 'CFR', 'CIF'
    )
  ),
  target_volume text not null,
  constraint quote_requests_status_valid
    check (status in ('new', 'reviewing', 'quoted', 'closed'))
);

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'quote_requests'
      and column_name = 'contact_email'
  ) and not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'quote_requests'
      and column_name = 'email'
  ) then
    alter table public.quote_requests rename column contact_email to email;
  end if;

  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'quote_requests'
      and column_name = 'product_hs_code'
  ) and not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'quote_requests'
      and column_name = 'product_or_hs_code'
  ) then
    alter table public.quote_requests
      rename column product_hs_code to product_or_hs_code;
  end if;
end
$$;

alter table public.quote_requests
  add column if not exists status text not null default 'new',
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now(),
  add column if not exists company_name text,
  add column if not exists contact_name text,
  add column if not exists email text,
  add column if not exists product_or_hs_code text,
  add column if not exists origin_port text,
  add column if not exists destination_port text,
  add column if not exists incoterms text,
  add column if not exists target_volume text;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'quote_requests_status_valid'
      and conrelid = 'public.quote_requests'::regclass
  ) then
    alter table public.quote_requests
      add constraint quote_requests_status_valid
      check (status in ('new', 'reviewing', 'quoted', 'closed'));
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'quote_requests_incoterms_valid'
      and conrelid = 'public.quote_requests'::regclass
  ) then
    alter table public.quote_requests
      add constraint quote_requests_incoterms_valid
      check (
        incoterms in (
          'EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU',
          'DDP', 'FAS', 'FOB', 'CFR', 'CIF'
        )
      );
  end if;
end
$$;

create or replace function public.set_quote_requests_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists quote_requests_updated_at on public.quote_requests;
create trigger quote_requests_updated_at
  before update on public.quote_requests
  for each row
  execute function public.set_quote_requests_updated_at();

alter table public.quote_requests enable row level security;
revoke all on table public.quote_requests from anon, authenticated;
grant usage on schema public to service_role;
grant insert on table public.quote_requests to service_role;

create index if not exists quote_requests_created_at_idx
  on public.quote_requests (created_at desc);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  hs_code_range text,
  default_moq text,
  hero_image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rfq_leads (
  id uuid primary key default gen_random_uuid(),
  origin text not null,
  destination text not null,
  category_id uuid references public.categories (id) on delete set null,
  cargo_notes text not null,
  company_email text,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'quoted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.trade_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_key text not null unique,
  label text not null,
  value text not null,
  sort_order integer not null default 0,
  is_active boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text,
  credential text,
  image_url text,
  is_verified boolean not null default false,
  is_active boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.categories
  (slug, name, hero_image_url, sort_order, is_active)
values
  ('agricultural-bulk-commodities', 'Agricultural & Bulk Commodities', '/images/category-agriculture.svg', 1, true),
  ('industrial-materials-metals', 'Industrial Materials & Metals', '/images/category-industrial.svg', 2, true),
  ('chemicals-polymers', 'Chemicals & Polymers', '/images/category-chemicals.svg', 3, true),
  ('textiles-apparel', 'Textiles & Apparel', '/images/category-textiles.svg', 4, true),
  ('engineering-machinery-parts', 'Engineering & Machinery Parts', '/images/category-engineering.svg', 5, true),
  ('renewable-energy-electricals', 'Renewable Energy & Electricals', '/images/category-renewables.svg', 6, true)
on conflict (slug) do nothing;

alter table public.categories enable row level security;
alter table public.rfq_leads enable row level security;
alter table public.trade_metrics enable row level security;
alter table public.certifications enable row level security;

grant select on public.categories, public.trade_metrics, public.certifications
  to anon, authenticated;
grant insert, update, delete on public.categories, public.trade_metrics, public.certifications
  to authenticated;
grant select, update on public.rfq_leads to authenticated;
grant insert on public.rfq_leads to service_role;
grant usage on schema public to anon, authenticated, service_role;

drop policy if exists categories_public_read on public.categories;
create policy categories_public_read on public.categories
  for select to anon, authenticated
  using (is_active);
drop policy if exists categories_admin_manage on public.categories;
create policy categories_admin_manage on public.categories
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists trade_metrics_public_read on public.trade_metrics;
create policy trade_metrics_public_read on public.trade_metrics
  for select to anon, authenticated
  using (is_active);
drop policy if exists trade_metrics_admin_manage on public.trade_metrics;
create policy trade_metrics_admin_manage on public.trade_metrics
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists certifications_public_read on public.certifications;
create policy certifications_public_read on public.certifications
  for select to anon, authenticated
  using (is_active and is_verified);
drop policy if exists certifications_admin_manage on public.certifications;
create policy certifications_admin_manage on public.certifications
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists rfq_leads_admin_read on public.rfq_leads;
create policy rfq_leads_admin_read on public.rfq_leads
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists rfq_leads_admin_update on public.rfq_leads;
create policy rfq_leads_admin_update on public.rfq_leads
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists rfq_leads_created_at_idx
  on public.rfq_leads (created_at desc);
create index if not exists rfq_leads_status_idx
  on public.rfq_leads (status);
