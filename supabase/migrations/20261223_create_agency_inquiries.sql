-- Origin Technologies website inquiries (project brief / free audit form)
create table if not exists public.agency_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique not null,
  name text not null,
  company text,
  email text not null,
  phone text,
  package_tier text,
  budget_range text,
  goals text[],
  message text,
  source_page text default '/',
  status text default 'new' check (status in ('new','contacted','qualified','proposal_sent','won','archived')),
  created_at timestamptz default now()
);

alter table public.agency_inquiries enable row level security;

-- Public website may only INSERT; reads/updates stay server-side (service role / admin).
revoke all on table public.agency_inquiries from anon, authenticated;
grant insert on table public.agency_inquiries to anon, authenticated;
grant select, insert, update, delete on table public.agency_inquiries to service_role;

drop policy if exists agency_inquiries_public_insert on public.agency_inquiries;
create policy agency_inquiries_public_insert
  on public.agency_inquiries
  for insert
  to anon, authenticated
  with check (
    status = 'new'
    and char_length(name) between 1 and 120
    and char_length(email) between 3 and 200
    and char_length(reference_code) between 6 and 40
  );

create index if not exists agency_inquiries_created_at_idx on public.agency_inquiries (created_at desc);
create index if not exists agency_inquiries_status_idx on public.agency_inquiries (status);
