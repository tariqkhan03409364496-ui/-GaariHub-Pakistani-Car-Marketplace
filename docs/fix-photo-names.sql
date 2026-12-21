-- AutoNest: give each WhatsApp photo the CORRECT car name.
-- Paste ALL of this in Supabase SQL Editor and click Run (choose "Run and enable RLS" if asked).

-- 1. Add Hyundai Kona to the catalog (one of the photos is a Kona).
insert into public.models (brand_id, category_id, name, slug)
select b.id, (select id from public.categories where slug = 'crossover'), 'Kona', 'kona'
from public.brands b where b.slug = 'hyundai'
on conflict (brand_id, slug) do nothing;

-- 2. Remove the 6 photos that were uploaded twice (same picture on two ads).
delete from public.car_images where storage_path in (
  'WhatsApp Image 2026-12-21 at 4.19.43 PM.jpeg',
  'WhatsApp Image 2026-12-21 at 4.19.46 PM.jpeg',
  'WhatsApp Image 2026-12-21 at 4.19.47 PM.jpeg',
  'WhatsApp Image 2026-12-21 at 4.19.50 PM (1).jpeg',
  'WhatsApp Image 2026-12-21 at 4.19.51 PM.jpeg',
  'WhatsApp Image 2026-12-21 at 4.19.53 PM.jpeg'
);

-- 3. Rename each ad so it matches the car in its photo.
with v(photo, brand, model, name, yr, price, km, colour, asm, cc, fuel, gear) as (values
  ('WhatsApp Image 2026-12-21 at 4.19.43 PM (1).jpeg','toyota','land-cruiser','Land Cruiser ZX',2022,89500000,18000,'Black','imported',3300,'diesel','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.44 PM.jpeg','toyota','land-cruiser','Land Cruiser GR Sport',2023,98000000,9000,'White','imported',3300,'diesel','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.45 PM.jpeg','toyota','fortuner','Fortuner Legender',2023,18900000,21000,'White','local',2800,'diesel','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.46 PM (1).jpeg','toyota','fortuner','Fortuner 2.7 V',2021,14800000,48000,'White','local',2700,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.48 PM.jpeg','honda','civic','Civic Sport Hatchback',2021,9500000,26000,'White','imported',1500,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.49 PM (1).jpeg','honda','civic','Civic Oriel 1.8',2019,5600000,64000,'Silver','local',1800,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.49 PM.jpeg','suzuki','alto','Alto VXR',2022,2650000,31000,'White','local',660,'petrol','manual'),
  ('WhatsApp Image 2026-12-21 at 4.19.50 PM.jpeg','honda','civic','Civic 1.5 Turbo',2020,6900000,52000,'White','local',1500,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.52 PM (1).jpeg','hyundai','kona','Kona N Line',2024,13500000,6000,'Silver','imported',1600,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.52 PM.jpeg','toyota','corolla','Corolla Altis Grande 1.8',2022,7300000,33000,'White','local',1800,'petrol','automatic'),
  ('WhatsApp Image 2026-12-21 at 4.19.53 PM (1).jpeg','chery','tiggo-4-pro','Tiggo 4 Pro',2024,6900000,7000,'White','local',1500,'petrol','automatic')
),
x as (
  select i.car_id, v.*, b.id as brand_id, b.name as brand_name, m.id as model_id, m.category_id
  from v
  join public.car_images i on i.storage_path = v.photo
  join public.brands b on b.slug = v.brand
  join public.models m on m.brand_id = b.id and m.slug = v.model
)
update public.cars c set
  brand_id = x.brand_id, model_id = x.model_id, category_id = x.category_id,
  title = x.brand_name || ' ' || x.name || ' ' || x.yr || ' (Demo)',
  year = x.yr, price = x.price, mileage_km = x.km, color = x.colour,
  assembly = x.asm::public.assembly_type, engine_cc = x.cc,
  fuel_type = x.fuel::public.fuel_type, transmission = x.gear::public.transmission_type,
  condition = 'used',
  description = 'DEMO AD: this is an example advertisement to show how AutoNest works. It is not a real car for sale. '
    || x.brand_name || ' ' || x.name || ', ' || x.yr || ', ' || x.colour || ', '
    || to_char(x.km, 'FM999,999,999') || ' km, ' || x.fuel || ', ' || x.gear || ', registered in ' || c.registered_city || '.'
from x
where c.id = x.car_id;

-- 4. Check: every demo ad that has a WhatsApp photo, with its new name
select c.title, i.storage_path as photo
from public.cars c join public.car_images i on i.car_id = c.id
where c.description like 'DEMO AD:%'
order by c.title;
