create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

create table if not exists public.rackets (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  brand_name text not null,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint rackets_slug_not_blank check (btrim(slug) <> ''),
  constraint rackets_name_not_blank check (btrim(name) <> ''),
  constraint rackets_brand_name_not_blank check (btrim(brand_name) <> '')
);

create table if not exists public.daily_racket_rankings (
  id uuid primary key default gen_random_uuid(),
  ranking_date date not null,
  racket_id uuid not null references public.rackets(id) on delete cascade,
  ranking_position integer not null check (ranking_position between 1 and 10),
  created_at timestamptz not null default now(),
  unique (ranking_date, ranking_position),
  unique (ranking_date, racket_id)
);

create index if not exists rackets_name_idx on public.rackets (name);
create index if not exists rackets_slug_idx on public.rackets (slug);
create index if not exists rackets_name_trgm_idx on public.rackets using gin (name gin_trgm_ops);
create index if not exists daily_racket_rankings_date_position_idx
  on public.daily_racket_rankings (ranking_date, ranking_position);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_rackets_updated_at on public.rackets;

create trigger set_rackets_updated_at
before update on public.rackets
for each row
execute function public.set_updated_at();

create or replace function public.get_top_rackets_of_the_day()
returns table (
  id uuid,
  slug text,
  name text,
  brand_name text,
  image_url text,
  ranking_position integer
)
language sql
stable
as $$
  select
    r.id,
    r.slug,
    btrim(r.name) as name,
    btrim(r.brand_name) as brand_name,
    r.image_url,
    drr.ranking_position
  from public.daily_racket_rankings drr
  join public.rackets r on r.id = drr.racket_id
  where drr.ranking_date = current_date
  order by drr.ranking_position asc
  limit 10;
$$;

create or replace function public.search_rackets_by_name(query text)
returns table (
  id uuid,
  slug text,
  name text,
  brand_name text,
  image_url text,
  relevance_score real
)
language sql
stable
as $$
  with normalized_query as (
    select btrim(coalesce(query, '')) as value
  )
  select
    r.id,
    r.slug,
    btrim(r.name) as name,
    btrim(r.brand_name) as brand_name,
    r.image_url,
    (
      case
        when lower(r.name) = lower(nq.value) then 1000
        when lower(r.name) like lower(nq.value) || '%' then 750
        when lower(r.name) like '%' || lower(nq.value) || '%' then 500
        else 0
      end
      + similarity(lower(r.name), lower(nq.value)) * 100
    )::real as relevance_score
  from public.rackets r
  cross join normalized_query nq
  where nq.value <> ''
    and (
      r.name ilike '%' || nq.value || '%'
      or similarity(lower(r.name), lower(nq.value)) > 0.15
    )
  order by
    relevance_score desc,
    char_length(r.name) asc,
    r.name asc;
$$;

comment on table public.rackets is 'Searchable padel racket catalog used by the home screen.';
comment on table public.daily_racket_rankings is 'Top-10 ranking snapshot keyed by calendar day.';
comment on function public.get_top_rackets_of_the_day() is 'Returns up to 10 rackets for the current day ordered by ranking position.';
comment on function public.search_rackets_by_name(text) is 'Returns catalog matches ordered by name relevance for the home-screen search.';
