-- Safar — optional Supabase backend (Phase 3)
-- ============================================================
-- Run this whole file once in the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New query -> paste -> Run).
-- It is idempotent: re-running it is safe and will NOT overwrite
-- package edits you made in the admin dashboard (seed inserts use
-- "on conflict do nothing").
--
-- Security model (Row Level Security):
--   * Anyone (anon key) may INSERT enquiries, bookings and newsletter
--     signups, and SELECT active packages. Nothing else.
--   * Only an authenticated user (your admin login) may read the
--     inbox or edit packages.
-- The frontend only ever uses the anon/publishable key.

-- ------------------------------------------------------------
-- Tables
-- ------------------------------------------------------------

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  package_slug text,
  package_title text,
  preferred_date date,
  travellers int,
  name text not null,
  phone text,
  email text,
  message text,
  status text not null default 'new'
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  reference text unique not null,
  package_slug text,
  package_title text,
  destination text,
  departure_date date,
  travellers int,
  price_per_person int,
  total int,
  name text not null,
  phone text,
  email text,
  notes text,
  status text not null default 'requested'
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  destination_slug text,
  title text not null,
  duration_days int,
  price int,
  group_size text,
  image text,
  summary text,
  itinerary jsonb not null default '[]'::jsonb,
  inclusions jsonb not null default '[]'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletter_signups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists packages_sort_order_idx on public.packages (sort_order);

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------

alter table public.enquiries enable row level security;
alter table public.bookings enable row level security;
alter table public.packages enable row level security;
alter table public.newsletter_signups enable row level security;

-- Enquiries: public may submit; only the admin may read/manage.
drop policy if exists "anyone can submit an enquiry" on public.enquiries;
create policy "anyone can submit an enquiry"
  on public.enquiries for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admin manages enquiries" on public.enquiries;
create policy "admin manages enquiries"
  on public.enquiries for all
  to authenticated
  using (true)
  with check (true);

-- Bookings: public may book; only the admin may read/manage.
drop policy if exists "anyone can make a booking" on public.bookings;
create policy "anyone can make a booking"
  on public.bookings for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admin manages bookings" on public.bookings;
create policy "admin manages bookings"
  on public.bookings for all
  to authenticated
  using (true)
  with check (true);

-- Packages: public may read active ones; only the admin may write
-- (and the admin can also see inactive ones in the dashboard).
drop policy if exists "anyone can read active packages" on public.packages;
create policy "anyone can read active packages"
  on public.packages for select
  to anon, authenticated
  using (active = true);

drop policy if exists "admin manages packages" on public.packages;
create policy "admin manages packages"
  on public.packages for all
  to authenticated
  using (true)
  with check (true);

-- Newsletter: public may sign up; only the admin may read the list.
drop policy if exists "anyone can join the newsletter" on public.newsletter_signups;
create policy "anyone can join the newsletter"
  on public.newsletter_signups for insert
  to anon, authenticated
  with check (true);

drop policy if exists "admin reads newsletter signups" on public.newsletter_signups;
create policy "admin reads newsletter signups"
  on public.newsletter_signups for all
  to authenticated
  using (true)
  with check (true);

-- ------------------------------------------------------------
-- Seed: the 7 Safar journeys (matches src/data/travel.js).
-- "on conflict do nothing" keeps your later admin edits safe
-- if you ever re-run this file.
-- ------------------------------------------------------------

insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('kerala-backwaters', 'kerala', 'Kerala Backwaters & Hills', 5, 18999, 'Max 12 travellers', 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1600&q=80', 'Five unhurried days from Fort Kochi’s colonial lanes to a private houseboat on the Alleppey backwaters, finishing among Munnar’s tea gardens.', '[{"day":1,"title":"Arrive in Kochi","details":"Airport pickup and check-in at a heritage homestay in Fort Kochi. Evening walk past the Chinese fishing nets, then a Kathakali performance with makeup session."},{"day":2,"title":"Kochi to Alleppey","details":"Drive to Alleppey (1.5 hrs) and board your private houseboat by noon. Cruise the backwaters, village stops, and a traditional Kerala lunch and dinner on board."},{"day":3,"title":"Alleppey to Munnar","details":"Disembark after breakfast and drive into the Western Ghats (4.5 hrs), stopping at waterfalls en route. Evening at leisure in Munnar town."},{"day":4,"title":"Munnar tea country","details":"Guided walk through tea estates, visit to the tea museum and Mattupetty Dam, and a spice-garden tour. Optional ayurvedic massage in the evening."},{"day":5,"title":"Return to Kochi","details":"Slow morning, then drive back to Kochi for your flight home. Trip ends with airport drop by early evening."}]'::jsonb, '["4 nights stay (heritage homestay, houseboat, hill resort)","Daily breakfast + all meals on the houseboat","Private AC vehicle with driver","Kathakali show tickets","All tolls, parking and driver allowance"]'::jsonb, '["Flights to/from Kochi","Lunches & dinners except on the houseboat","Ayurvedic treatments","Personal expenses & tips"]'::jsonb, '["honeymoon","family"]'::jsonb, true, 1) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('manali-himalaya', 'himalaya', 'Manali & the High Himalaya', 6, 21999, 'Max 10 travellers', 'https://images.unsplash.com/photo-1573398643956-2b9e6ade3456?auto=format&fit=crop&w=1600&q=80', 'Six days in the Kullu valley — old Manali, the Atal Tunnel into Lahaul, and walks through deodar forests and riverside villages.', '[{"day":1,"title":"Arrive in Manali","details":"Pickup from Bhuntar airport or Volvo point. Settle into a riverside cottage in Old Manali and meet the group over dinner."},{"day":2,"title":"Old Manali & Hadimba","details":"Walk the old town lanes, Hadimba Devi temple in its cedar forest, and the Manu temple. Afternoon free for café-hopping."},{"day":3,"title":"Solang Valley","details":"Ropeway ride and adventure activities in Solang (paragliding and zorbing optional). Evening bonfire by the Beas."},{"day":4,"title":"Atal Tunnel & Sissu","details":"Drive through the 9 km Atal Tunnel into Lahaul valley — Sissu waterfall, Chandra river and a very different, starker Himalaya."},{"day":5,"title":"Naggar & village walk","details":"Naggar Castle, the Roerich art gallery, and a guided walk through a traditional Himachali village with a home-cooked lunch."},{"day":6,"title":"Departure","details":"Breakfast and drop to Bhuntar airport / Volvo point. Trip ends."}]'::jsonb, '["5 nights in riverside cottages","Daily breakfast + 3 dinners","All transfers in private vehicle","Local guide for walks","Bonfire evening"]'::jsonb, '["Flights / Volvo tickets to Manali","Adventure activity charges","Rohtang Pass permit (if applicable)","Personal expenses & tips"]'::jsonb, '["adventure","family"]'::jsonb, true, 2) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('royal-rajasthan', 'rajasthan', 'Royal Rajasthan: Jaipur to Udaipur', 7, 27999, 'Max 12 travellers', 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1600&q=80', 'A week across three royal cities — Jaipur’s forts, Jodhpur’s blue lanes under Mehrangarh, and slow evenings on Udaipur’s lakes.', '[{"day":1,"title":"Arrive in Jaipur","details":"Pickup and check-in at a heritage haveli. Evening at the Hawa Mahal and Johari Bazaar with a local guide."},{"day":2,"title":"Amber Fort & city palace","details":"Amber Fort early before the crowds, then Jantar Mantar and the City Palace. Evening free for shopping."},{"day":3,"title":"Jaipur to Jodhpur","details":"Drive to Jodhpur (5.5 hrs) with a stepwell stop en route. Sunset from the fort ramparts viewpoint."},{"day":4,"title":"Mehrangarh & blue city","details":"Mehrangarh Fort with audio guide, then a walk through the blue lanes of the old city and the clock-tower market."},{"day":5,"title":"Jodhpur to Udaipur","details":"Drive to Udaipur (5 hrs) via the Ranakpur Jain temples — some of the finest marble carving in India."},{"day":6,"title":"Udaipur lakes & palace","details":"City Palace, a boat ride on Lake Pichola at golden hour, and dinner at a lakeside rooftop."},{"day":7,"title":"Departure","details":"Breakfast and airport drop in Udaipur. Trip ends."}]'::jsonb, '["6 nights in heritage hotels","Daily breakfast","Private AC vehicle throughout","Licensed guides in each city","Lake Pichola boat ride"]'::jsonb, '["Flights to Jaipur / from Udaipur","Monument entry fees","Lunches & dinners","Personal expenses & tips"]'::jsonb, '["family","luxury"]'::jsonb, true, 3) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('goa-coast', 'goa', 'Goa Slow Coast', 4, 14999, 'Max 14 travellers', 'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?auto=format&fit=crop&w=1600&q=80', 'Four days of the quieter Goa — Fontainhas’ painted lanes, a spice-farm lunch, and two evenings on Palolem’s crescent beach.', '[{"day":1,"title":"Arrive in Goa","details":"Airport pickup and check-in at a boutique stay near Candolim. Sunset at the beach shack, group dinner."},{"day":2,"title":"Fontainhas & Old Goa","details":"Guided walk through the Latin Quarter, then the Basilica of Bom Jesus and Se Cathedral in Old Goa. Evening in Panjim’s cafés."},{"day":3,"title":"Spice farm & Palolem","details":"Drive south with a spice-farm tour and Goan lunch, then Palolem beach — kayak or sunset cruise (optional)."},{"day":4,"title":"Departure","details":"Slow breakfast, one last swim, and airport drop. Trip ends."}]'::jsonb, '["3 nights boutique stay","Daily breakfast + spice-farm lunch","Airport transfers & sightseeing vehicle","Guided Fontainhas walk"]'::jsonb, '["Flights to/from Goa","Water sports & cruise charges","Other meals","Personal expenses & tips"]'::jsonb, '["budget","honeymoon"]'::jsonb, true, 4) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('bali-island', 'bali', 'Bali Island Escape', 5, 42999, 'Max 12 travellers', 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1600&q=80', 'Based in Ubud’s jungle calm, with day trips to rice terraces, cliff temples and the dramatic coast of Nusa Penida.', '[{"day":1,"title":"Arrive in Bali","details":"Airport pickup and transfer to Ubud (1.5 hrs). Evening stroll through the art market and a welcome dinner."},{"day":2,"title":"Ubud & rice terraces","details":"Tegalalang rice terraces, Tirta Empul holy spring temple, and the Sacred Monkey Forest with a local guide."},{"day":3,"title":"Uluwatu & kecak dance","details":"Drive south to Uluwatu temple on its cliff edge, kecak fire dance at sunset, seafood dinner at Jimbaran beach."},{"day":4,"title":"Nusa Penida day trip","details":"Fast boat to Nusa Penida — Kelingking Beach viewpoint, Broken Beach and Angel’s Billabong. Return to Ubud by evening."},{"day":5,"title":"Departure","details":"Free morning for a spa session or café run, then airport drop. Trip ends."}]'::jsonb, '["4 nights in Ubud resort","Daily breakfast + welcome & seafood dinners","Private vehicle & English-speaking guide","Nusa Penida fast boat + island tour","All temple entry fees"]'::jsonb, '["International flights","Bali visa on arrival","Spa treatments","Personal expenses & tips"]'::jsonb, '["honeymoon","luxury"]'::jsonb, true, 5) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('dubai-skyline', 'dubai', 'Dubai Skyline & Desert', 4, 38999, 'Max 16 travellers', 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1600&q=80', 'Four days split between the future and the past — Burj Khalifa and the Marina, old Dubai’s creek and souks, and a night in the dunes.', '[{"day":1,"title":"Arrive in Dubai","details":"Airport pickup and check-in near Deira. Evening dhow dinner cruise on Dubai Creek."},{"day":2,"title":"Old & new Dubai","details":"Al Fahidi historic district, abra ride across the creek, gold and spice souks — then Downtown for the Burj Khalifa at sunset and the fountain show."},{"day":3,"title":"Desert safari","details":"Free morning (optional Dubai Frame or Miracle Garden). Afternoon dune bashing, camel ride, and a BBQ dinner under the stars at a desert camp."},{"day":4,"title":"Departure","details":"Breakfast and airport drop. Trip ends."}]'::jsonb, '["3 nights 4-star hotel","Daily breakfast","Dhow cruise with dinner","Burj Khalifa 124th floor tickets","Desert safari with BBQ dinner"]'::jsonb, '["International flights","UAE tourist visa","Tourism Dirham fee at hotel","Personal expenses & tips"]'::jsonb, '["family","luxury"]'::jsonb, true, 6) on conflict (slug) do nothing;
insert into public.packages (slug, destination_slug, title, duration_days, price, group_size, image, summary, itinerary, inclusions, exclusions, tags, active, sort_order) values ('thailand-trio', 'thailand', 'Thailand: Bangkok, Krabi & Islands', 5, 34999, 'Max 14 travellers', 'https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&q=80', 'Temples and street food in Bangkok, then limestone cliffs and turquoise water around Krabi and the Phi Phi islands.', '[{"day":1,"title":"Arrive in Bangkok","details":"Airport pickup and check-in near Sukhumvit. Evening street-food walk with a local guide."},{"day":2,"title":"Bangkok temples","details":"Grand Palace, Wat Pho’s reclining Buddha, and a longtail boat through the Thonburi canals. Evening free for markets."},{"day":3,"title":"Fly to Krabi","details":"Morning flight to Krabi (included), check in at Ao Nang. Afternoon at Railay Beach by longtail boat."},{"day":4,"title":"Phi Phi island tour","details":"Speedboat day trip — Maya Bay viewpoint, Pileh Lagoon, snorkelling stops and lunch on Phi Phi Don."},{"day":5,"title":"Departure","details":"Breakfast and transfer to Krabi airport for your flight home. Trip ends."}]'::jsonb, '["4 nights hotels (Bangkok + Ao Nang)","Daily breakfast","Bangkok–Krabi domestic flight","Phi Phi speedboat tour with lunch","Airport transfers"]'::jsonb, '["International flights","Thailand visa (if applicable)","National park fees on island tour","Personal expenses & tips"]'::jsonb, '["budget","adventure"]'::jsonb, true, 7) on conflict (slug) do nothing;

-- Table privileges (RLS policies above still control row access).
grant select on public.packages to anon, authenticated;
grant insert on public.enquiries, public.bookings, public.newsletter_signups to authenticated; -- anon writes revoked 2026-12-25: API (service_role) is the only write path
grant select, insert, update, delete on public.enquiries, public.bookings, public.packages, public.newsletter_signups to authenticated;
grant select, insert, update, delete on public.enquiries, public.bookings, public.packages, public.newsletter_signups to service_role;

-- Customer accounts (2026-12-25): bookings belong to a user, own-rows RLS.
alter table public.bookings add column if not exists user_id uuid references auth.users(id);
create index if not exists bookings_user_id_idx on public.bookings (user_id);
drop policy if exists "customers read own bookings" on public.bookings;
create policy "customers read own bookings" on public.bookings
  for select to authenticated using (auth.uid() = user_id);
-- Admin policies must not apply to every signed-in customer: restrict to owner email.
drop policy if exists "admin manages bookings" on public.bookings;
create policy "admin manages bookings" on public.bookings for all to authenticated
  using ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com');
drop policy if exists "admin manages enquiries" on public.enquiries;
create policy "admin manages enquiries" on public.enquiries for all to authenticated
  using ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com');
drop policy if exists "admin manages packages" on public.packages;
create policy "admin manages packages" on public.packages for all to authenticated
  using ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com');
drop policy if exists "admin reads newsletter signups" on public.newsletter_signups;
create policy "admin reads newsletter signups" on public.newsletter_signups for all to authenticated
  using ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com')
  with check ((auth.jwt() ->> 'email') = 'krishnalatwal.official@gmail.com');
-- Realtime status updates for My Trips (2026-12-26).
alter publication supabase_realtime add table public.bookings;
