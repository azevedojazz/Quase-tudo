create extension if not exists pgcrypto;

create type public.member_role as enum ('owner', 'manager', 'staff');
create type public.movement_type as enum ('in', 'out', 'adjustment');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  locale text not null default 'pt-BR',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.organization_members (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.member_role not null default 'owner',
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  unique (organization_id, user_id)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  sku text,
  category text,
  unit_label text not null default 'un',
  photo_path text,
  current_stock integer not null default 0 check (current_stock >= 0),
  min_stock integer not null default 0 check (min_stock >= 0),
  is_low_stock boolean generated always as (current_stock <= min_stock) stored,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.stock_movements (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  type public.movement_type not null,
  quantity integer not null check (quantity >= 0),
  note text,
  occurred_at timestamptz not null default timezone('utc', now()),
  created_by uuid not null references auth.users(id) on delete cascade,
  resulting_stock integer not null check (resulting_stock >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.activation_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  organization_id uuid references public.organizations(id) on delete cascade,
  event_name text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.waitlist_entries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_name text not null,
  email text not null,
  whatsapp text,
  niche text,
  created_at timestamptz not null default timezone('utc', now())
);

create unique index if not exists waitlist_entries_email_lower_idx on public.waitlist_entries (lower(email));
create index if not exists organization_members_user_idx on public.organization_members (user_id);
create index if not exists products_org_idx on public.products (organization_id, updated_at desc);
create index if not exists stock_movements_org_idx on public.stock_movements (organization_id, occurred_at desc);
create index if not exists activation_events_user_idx on public.activation_events (user_id, event_name, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute procedure public.set_updated_at();

create trigger products_set_updated_at
  before update on public.products
  for each row execute procedure public.set_updated_at();

create or replace function public.is_org_member(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.organization_members
    where organization_id = target_org
      and user_id = auth.uid()
      and is_active = true
  );
$$;

create or replace function public.is_org_owner(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.organization_members
    where organization_id = target_org
      and user_id = auth.uid()
      and is_active = true
      and role = 'owner'
  );
$$;

create or replace function public.bootstrap_organization(business_name text, owner_name text default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  generated_slug text;
  final_slug text;
  new_organization_id uuid;
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  if exists (
    select 1
    from public.organization_members
    where user_id = current_user_id
      and is_active = true
  ) then
    raise exception 'User already belongs to an organization';
  end if;

  generated_slug := regexp_replace(lower(business_name), '[^a-z0-9]+', '-', 'g');
  generated_slug := trim(both '-' from generated_slug);

  if generated_slug = '' then
    generated_slug := 'loja';
  end if;

  final_slug := generated_slug;

  if exists (select 1 from public.organizations where slug = final_slug) then
    final_slug := generated_slug || '-' || left(replace(gen_random_uuid()::text, '-', ''), 6);
  end if;

  insert into public.organizations (name, slug)
  values (business_name, final_slug)
  returning id into new_organization_id;

  insert into public.organization_members (organization_id, user_id, role)
  values (new_organization_id, current_user_id, 'owner');

  if owner_name is not null and length(trim(owner_name)) > 0 then
    update public.profiles
    set full_name = owner_name
    where id = current_user_id;
  end if;

  return new_organization_id;
end;
$$;

create or replace function public.create_stock_movement(
  p_product_id uuid,
  p_type public.movement_type,
  p_quantity integer,
  p_note text default null,
  p_occurred_at timestamptz default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  v_product public.products%rowtype;
  v_new_stock integer;
  v_movement_id uuid;
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;

  select *
  into v_product
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise exception 'Product not found';
  end if;

  if not public.is_org_member(v_product.organization_id) then
    raise exception 'Forbidden';
  end if;

  if p_type = 'in' then
    v_new_stock := v_product.current_stock + p_quantity;
  elsif p_type = 'out' then
    v_new_stock := v_product.current_stock - p_quantity;
  else
    v_new_stock := p_quantity;
  end if;

  if v_new_stock < 0 then
    raise exception 'Stock cannot be negative';
  end if;

  update public.products
  set current_stock = v_new_stock
  where id = v_product.id;

  insert into public.stock_movements (
    organization_id,
    product_id,
    type,
    quantity,
    note,
    occurred_at,
    created_by,
    resulting_stock
  )
  values (
    v_product.organization_id,
    v_product.id,
    p_type,
    p_quantity,
    p_note,
    coalesce(p_occurred_at, timezone('utc', now())),
    current_user_id,
    v_new_stock
  )
  returning id into v_movement_id;

  return v_movement_id;
end;
$$;

alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_members enable row level security;
alter table public.products enable row level security;
alter table public.stock_movements enable row level security;
alter table public.activation_events enable row level security;
alter table public.waitlist_entries enable row level security;

create policy "profiles_select_self" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_insert_self" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_self" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "organizations_member_select" on public.organizations
  for select using (public.is_org_member(id));
create policy "organizations_owner_update" on public.organizations
  for update using (public.is_org_owner(id)) with check (public.is_org_owner(id));

create policy "members_member_select" on public.organization_members
  for select using (public.is_org_member(organization_id));
create policy "members_owner_manage" on public.organization_members
  for all using (public.is_org_owner(organization_id)) with check (public.is_org_owner(organization_id));

create policy "products_member_select" on public.products
  for select using (public.is_org_member(organization_id));
create policy "products_member_insert" on public.products
  for insert with check (public.is_org_member(organization_id));
create policy "products_member_update" on public.products
  for update using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "products_owner_delete" on public.products
  for delete using (public.is_org_owner(organization_id));

create policy "movements_member_select" on public.stock_movements
  for select using (public.is_org_member(organization_id));

create policy "events_select_own" on public.activation_events
  for select using (auth.uid() = user_id);
create policy "events_insert_own" on public.activation_events
  for insert with check (auth.uid() = user_id);

create policy "waitlist_public_insert" on public.waitlist_entries
  for insert with check (true);

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', false)
on conflict (id) do nothing;

create policy "product_images_select_own_folder" on storage.objects
  for select to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "product_images_insert_own_folder" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "product_images_update_own_folder" on storage.objects
  for update to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "product_images_delete_own_folder" on storage.objects
  for delete to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
