insert into public.rackets (slug, name, brand_name, image_url)
values
  (
    'adidas-metalbone-ctrl-3-4',
    'Metalbone CTRL 3.4',
    'Adidas',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'adidas-metalbone-hrd-3-4',
    'Metalbone HRD 3.4',
    'Adidas',
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'bullpadel-hack-04',
    'Hack 04',
    'Bullpadel',
    'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'bullpadel-vertex-04',
    'Vertex 04',
    'Bullpadel',
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'nox-at10-genius-18k',
    'AT10 Genius 18K',
    'Nox',
    'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'nox-ml10-pro-cup',
    'ML10 Pro Cup',
    'Nox',
    'https://images.unsplash.com/photo-1543357480-c60d40007a3f?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'siux-electra-stupa-pro',
    'Electra ST3 Stupa Pro',
    'Siux',
    'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'head-delta-pro',
    'Delta Pro',
    'Head',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'babolat-air-viper',
    'Air Viper',
    'Babolat',
    'https://images.unsplash.com/photo-1495555687392-6ea172d8f8c4?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'wilson-bela-pro-v2-5',
    'Bela Pro V2.5',
    'Wilson',
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'
  ),
  (
    'drop-shot-explorer-pro',
    'Explorer Pro',
    'Drop Shot',
    null
  ),
  (
    'starvie-triton-pro',
    'Triton Pro',
    'StarVie',
    null
  )
on conflict (slug) do update
set
  name = excluded.name,
  brand_name = excluded.brand_name,
  image_url = excluded.image_url,
  updated_at = now();

delete from public.daily_racket_rankings
where ranking_date = current_date;

insert into public.daily_racket_rankings (ranking_date, racket_id, ranking_position)
select
  current_date,
  ranked.racket_id,
  ranked.ranking_position
from (
  values
    ('bullpadel-hack-04', 1),
    ('adidas-metalbone-hrd-3-4', 2),
    ('nox-at10-genius-18k', 3),
    ('bullpadel-vertex-04', 4),
    ('adidas-metalbone-ctrl-3-4', 5),
    ('siux-electra-stupa-pro', 6),
    ('babolat-air-viper', 7),
    ('wilson-bela-pro-v2-5', 8),
    ('head-delta-pro', 9),
    ('nox-ml10-pro-cup', 10)
) as ranked(slug, ranking_position)
join public.rackets r on r.slug = ranked.slug
order by ranked.ranking_position;
