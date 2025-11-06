create table public."HOTELS" (
  id bigint not null,
  created_at timestamp with time zone not null default now(),
  title text null,
  country character varying null,
  city character varying null,
  hotel_stars integer null,
  latitude double precision null,
  longitude double precision null,
  description character varying null,
  utilities character varying[] null,
  facilities character varying[] null,
  rating numeric null,
  photos_urls character varying[] null,
  url_slag character varying not null,
  html_meta_title character varying null,
  html_meta_description character varying null,
  html_meta_keywords character varying null,
  distance_airport bigint null,
  distance_city_center bigint null,
  distance_beach bigint null,
  weather text[] null,
  last_weather_update integer not null default 0,
  current_water_weather text null,
  weekly_forecast text[] null,
  weekly_weather_codes text[] null,
  location_id bigint null,
  location geography null,
  status public.hotel_status not null default 'pending'::hotel_status,
  recommended boolean not null default false,
  storefront_order numeric null,
  generated_description boolean null,
  monthly_weather_codes text[] null,
  rating_google numeric null,
  badges text[] null,
  generated_facilities boolean null,
  photos_urls_cached text[] null,
  thumbnails_urls_cached text[] null,
  search_vector tsvector null,
  min_price numeric null,
  min_price_january numeric null,
  min_price_february numeric null,
  min_price_march numeric null,
  min_price_april numeric null,
  min_price_may numeric null,
  min_price_june numeric null,
  min_price_july numeric null,
  min_price_august numeric null,
  min_price_september numeric null,
  min_price_october numeric null,
  min_price_november numeric null,
  min_price_december numeric null,
  constraint hotels_pkey primary key (id),
  constraint hotels_url_slag_key unique (url_slag),
  constraint public_hotels_location_id_fkey foreign KEY (location_id) references "VACATION_LOCATIONS" (location_id)
) TABLESPACE pg_default;

create index IF not exists idx_hotels_search_vector on public."HOTELS" using gin (search_vector) TABLESPACE pg_default;

create index IF not exists "HOTELS_url_slag_location_id_idx" on public."HOTELS" using btree (url_slag, location_id) TABLESPACE pg_default;

create index IF not exists "HOTELS_badges_idx" on public."HOTELS" using gin (badges) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_january on public."HOTELS" using btree (min_price_january) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_february on public."HOTELS" using btree (min_price_february) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_march on public."HOTELS" using btree (min_price_march) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_april on public."HOTELS" using btree (min_price_april) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_may on public."HOTELS" using btree (min_price_may) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_june on public."HOTELS" using btree (min_price_june) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_july on public."HOTELS" using btree (min_price_july) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_august on public."HOTELS" using btree (min_price_august) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_september on public."HOTELS" using btree (min_price_september) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_october on public."HOTELS" using btree (min_price_october) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_november on public."HOTELS" using btree (min_price_november) TABLESPACE pg_default;

create index IF not exists idx_hotels_min_price_december on public."HOTELS" using btree (min_price_december) TABLESPACE pg_default;

create trigger hotels_search_vector_update BEFORE INSERT
or
update on "HOTELS" for EACH row
execute FUNCTION update_search_vector ();