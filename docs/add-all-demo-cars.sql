-- AutoNest: add 60 DEMO cars. Paste ALL of this in Supabase SQL Editor and click Run.
-- Safe to run again (no copies). Finds each photo anywhere in the car-images bucket.
-- Uploaded photos later? Just run it again and the photos get added.
with seller as (select id from public.profiles where role = 'admin' order by created_at limit 1),
d(brand, model, name, city, cond, yr, price, km, fuel, gear, cc, colour, asm, file) as (values
('toyota','corolla','Corolla Altis 1.6','Lahore','used',2021,6450000,42000,'petrol','automatic',1600,'White','local','demo-01-toyota-corolla.jpg'),
('toyota','yaris','Yaris ATIV X','Karachi','used',2022,5350000,28000,'petrol','automatic',1500,'Silver','local','demo-02-toyota-yaris.jpg'),
('toyota','corolla-cross','Corolla Cross Hybrid','Islamabad','used',2023,9800000,15000,'hybrid','automatic',1800,'Grey','local','demo-03-toyota-corolla-cross.jpg'),
('toyota','fortuner','Fortuner Legender','Islamabad','used',2022,17500000,35000,'diesel','automatic',2800,'Black','local','demo-04-toyota-fortuner.jpg'),
('toyota','hilux','Hilux Revo V','Peshawar','used',2021,11200000,60000,'diesel','automatic',2800,'White','local','demo-05-toyota-hilux.jpg'),
('toyota','prado','Prado TX','Lahore','used',2016,21000000,88000,'petrol','automatic',2700,'Pearl White','imported','demo-06-toyota-prado.jpg'),
('toyota','aqua','Aqua S','Karachi','used',2018,4150000,70000,'hybrid','automatic',1500,'Blue','imported','demo-07-toyota-aqua.jpg'),
('toyota','vitz','Vitz F 1.0','Rawalpindi','used',2017,3300000,65000,'petrol','automatic',1000,'Red','imported','demo-08-toyota-vitz.jpg'),
('suzuki','alto','Alto VXL AGS','Lahore','used',2023,2850000,12000,'petrol','automatic',660,'Silver','local','demo-09-suzuki-alto.jpg'),
('suzuki','cultus','Cultus VXL','Faisalabad','used',2022,3600000,25000,'petrol','manual',1000,'Grey','local','demo-10-suzuki-cultus.jpg'),
('suzuki','wagon-r','Wagon R VXL','Multan','used',2021,2900000,40000,'petrol','manual',1000,'White','local','demo-11-suzuki-wagon-r.jpg'),
('suzuki','swift','Swift GLX CVT','Karachi','used',2023,4600000,9000,'petrol','automatic',1200,'Red','local','demo-12-suzuki-swift.jpg'),
('suzuki','mehran','Mehran VXR','Hyderabad','used',2018,1250000,90000,'petrol','manual',800,'White','local','demo-13-suzuki-mehran.jpg'),
('suzuki','bolan','Bolan VX','Gujranwala','used',2020,1600000,55000,'petrol','manual',800,'White','local','demo-14-suzuki-bolan.jpg'),
('honda','civic','Civic RS Turbo','Lahore','used',2023,9900000,14000,'petrol','automatic',1500,'Black','local','demo-15-honda-civic.jpg'),
('honda','city','City 1.5 Aspire','Islamabad','used',2022,4950000,30000,'petrol','automatic',1500,'Grey','local','demo-16-honda-city.jpg'),
('honda','br-v','BR-V i-VTEC S','Sialkot','used',2021,5600000,45000,'petrol','automatic',1500,'Silver','local','demo-17-honda-br-v.jpg'),
('honda','vezel','Vezel Hybrid Z','Karachi','used',2018,6200000,58000,'hybrid','automatic',1500,'White','imported','demo-18-honda-vezel.jpg'),
('kia','sportage','Sportage AWD','Lahore','used',2022,8900000,32000,'petrol','automatic',2000,'Blue','local','demo-19-kia-sportage.jpg'),
('kia','picanto','Picanto 1.0 AT','Rawalpindi','used',2022,3350000,22000,'petrol','automatic',1000,'Red','local','demo-20-kia-picanto.jpg'),
('kia','stonic','Stonic EX+','Karachi','used',2023,6100000,11000,'petrol','automatic',1400,'Orange','local','demo-21-kia-stonic.jpg'),
('hyundai','tucson','Tucson FWD A/T GLS','Islamabad','used',2022,8700000,27000,'petrol','automatic',2000,'Grey','local','demo-22-hyundai-tucson.jpg'),
('hyundai','elantra','Elantra GLS','Lahore','used',2022,6900000,24000,'petrol','automatic',2000,'White','local','demo-23-hyundai-elantra.jpg'),
('changan','alsvin','Alsvin 1.5 Lumiere','Multan','used',2023,4700000,10000,'petrol','automatic',1500,'Red','local','demo-24-changan-alsvin.jpg'),
('changan','oshan-x7','Oshan X7 FutureSense','Lahore','used',2023,9300000,8000,'petrol','automatic',1500,'Black','local','demo-25-changan-oshan-x7.jpg'),
('mg','hs','HS Essence','Karachi','used',2022,8200000,30000,'petrol','automatic',1500,'Red','local','demo-26-mg-hs.jpg'),
('haval','jolion','Jolion 1.5T','Islamabad','used',2023,7400000,12000,'petrol','automatic',1500,'Blue','local','demo-27-haval-jolion.jpg'),
('haval','h6','H6 HEV','Lahore','new',2024,11500000,5000,'hybrid','automatic',1500,'Grey','local','demo-28-haval-h6.jpg'),
('daihatsu','mira','Mira X SA III','Karachi','used',2019,2950000,48000,'petrol','automatic',660,'Pink','imported','demo-29-daihatsu-mira.jpg'),
('nissan','dayz','Dayz Highway Star','Lahore','used',2019,3100000,52000,'petrol','automatic',660,'Black','imported','demo-30-nissan-dayz.jpg'),
('toyota','camry','Camry Hybrid','Karachi','used',2022,14500000,22000,'hybrid','automatic',2500,'Black','imported','demo-31-toyota-camry.jpg'),
('toyota','land-cruiser','Land Cruiser ZX','Islamabad','used',2019,52000000,60000,'diesel','automatic',4500,'White','imported','demo-32-toyota-land-cruiser.jpg'),
('toyota','passo','Passo X G Package','Lahore','used',2018,3150000,61000,'petrol','automatic',1000,'Pink','imported','demo-33-toyota-passo.jpg'),
('toyota','prius','Prius S Touring','Karachi','used',2017,5100000,79000,'hybrid','automatic',1800,'Silver','imported','demo-34-toyota-prius.jpg'),
('toyota','hiace','HiAce Grand Cabin','Rawalpindi','used',2019,9800000,95000,'diesel','manual',3000,'White','imported','demo-35-toyota-hiace.jpg'),
('toyota','corolla','Corolla GLi 1.3','Faisalabad','used',2017,3850000,98000,'petrol','manual',1300,'Silver','local','demo-36-toyota-corolla.jpg'),
('suzuki','every','Every PA','Karachi','used',2016,1950000,84000,'petrol','automatic',660,'White','imported','demo-37-suzuki-every.jpg'),
('suzuki','jimny','Jimny Sierra','Islamabad','used',2020,8200000,30000,'petrol','automatic',1500,'Green','imported','demo-38-suzuki-jimny.jpg'),
('suzuki','ravi','Ravi Euro II','Multan','used',2022,2350000,35000,'petrol','manual',800,'White','local','demo-39-suzuki-ravi.jpg'),
('suzuki','ciaz','Ciaz Automatic','Lahore','used',2019,3900000,58000,'petrol','automatic',1400,'Blue','local','demo-40-suzuki-ciaz.jpg'),
('suzuki','swift','Swift DLX 1.3','Peshawar','used',2019,3400000,62000,'petrol','manual',1300,'Silver','local','demo-41-suzuki-swift.jpg'),
('honda','hr-v','HR-V VTi-S','Lahore','used',2023,8700000,10000,'petrol','automatic',1500,'Red','local','demo-42-honda-hr-v.jpg'),
('honda','n-wgn','N-WGN Custom','Karachi','used',2019,3450000,47000,'petrol','automatic',660,'Black','imported','demo-43-honda-n-wgn.jpg'),
('honda','accord','Accord 1.5 Turbo','Islamabad','used',2021,17500000,25000,'petrol','automatic',1500,'White','imported','demo-44-honda-accord.jpg'),
('honda','civic','Civic Oriel 1.8','Gujranwala','used',2020,6100000,55000,'petrol','automatic',1800,'Grey','local','demo-45-honda-civic.jpg'),
('kia','sorento','Sorento 2.4 AWD','Lahore','used',2023,12300000,12000,'petrol','automatic',2400,'Black','local','demo-46-kia-sorento.jpg'),
('kia','carnival','Carnival GLS','Karachi','used',2022,15800000,20000,'diesel','automatic',2200,'Silver','local','demo-47-kia-carnival.jpg'),
('hyundai','sonata','Sonata 2.5','Islamabad','used',2022,10200000,18000,'petrol','automatic',2500,'Blue','local','demo-48-hyundai-sonata.jpg'),
('hyundai','staria','Staria HGS','Lahore','used',2023,16500000,9000,'diesel','automatic',2200,'Grey','local','demo-49-hyundai-staria.jpg'),
('changan','karvaan','Karvaan Plus','Faisalabad','used',2023,2650000,14000,'petrol','manual',1000,'White','local','demo-50-changan-karvaan.jpg'),
('mg','zs','ZS EV','Karachi','used',2022,7400000,21000,'electric','automatic',null,'Blue','local','demo-51-mg-zs.jpg'),
('mg','mg-5','5 1.5','Lahore','new',2024,6200000,3000,'petrol','automatic',1500,'White','local','demo-52-mg-mg-5.jpg'),
('daihatsu','move','Move Custom RS','Rawalpindi','used',2019,3300000,45000,'petrol','automatic',660,'Black','imported','demo-53-daihatsu-move.jpg'),
('daihatsu','cuore','Cuore CX Eco','Sialkot','used',2011,1250000,140000,'petrol','manual',850,'Silver','local','demo-54-daihatsu-cuore.jpg'),
('mitsubishi','pajero','Pajero Exceed','Peshawar','used',2015,9800000,105000,'diesel','automatic',3200,'Black','imported','demo-55-mitsubishi-pajero.jpg'),
('proton','saga','Saga 1.3 Ace','Lahore','used',2023,3350000,12000,'petrol','automatic',1300,'Red','local','demo-56-proton-saga.jpg'),
('peugeot','2008','2008 Active','Karachi','used',2023,7100000,11000,'petrol','automatic',1200,'Orange','local','demo-57-peugeot-2008.jpg'),
('chery','tiggo-8-pro','Tiggo 8 Pro','Islamabad','used',2023,10500000,8000,'petrol','automatic',1600,'Grey','local','demo-58-chery-tiggo-8-pro.jpg'),
('byd','atto-3','Atto 3','Karachi','new',2024,9000000,4000,'electric','automatic',null,'Blue','imported','demo-59-byd-atto-3.jpg'),
('dfsk','glory-580','Glory 580 Pro','Multan','used',2022,5400000,26000,'petrol','automatic',1500,'White','local','demo-60-dfsk-glory-580.jpg')
),
x as (
  select d.*, b.id as brand_id, b.name as brand_name, m.id as model_id, m.category_id, ci.id as city_id,
         case when d.brand = 'mg' then 'MG' else b.name end || ' ' || d.name || ' ' || d.yr || ' (Demo)' as title,
         (select o.name from storage.objects o where o.bucket_id = 'car-images'
            and (o.name = d.file or o.name like '%/' || d.file) order by o.name limit 1) as photo
  from d
  join public.brands b on b.slug = d.brand
  join public.models m on m.brand_id = b.id and m.slug = d.model
  join public.cities ci on ci.name = d.city
),
new_cars as (
  insert into public.cars (seller_id, brand_id, model_id, category_id, city_id, title, condition, year, price,
    mileage_km, fuel_type, transmission, engine_cc, color, assembly, registered_city, description, status, published_at)
  select s.id, x.brand_id, x.model_id, x.category_id, x.city_id, x.title, x.cond::public.car_condition, x.yr, x.price,
    x.km, x.fuel::public.fuel_type, x.gear::public.transmission_type, x.cc, x.colour, x.asm::public.assembly_type, x.city,
    'DEMO AD: this is an example advertisement to show how AutoNest works. It is not a real car for sale. '
      || x.brand_name || ' ' || x.name || ', ' || x.yr || ', ' || x.colour || ', ' || to_char(x.km, 'FM999,999,999') || ' km, '
      || x.fuel || ', ' || x.gear || ', registered in ' || x.city || '.',
    'approved', now() - (row_number() over ()) * interval '2 hours'
  from x cross join seller s
  where not exists (select 1 from public.cars c where c.title = x.title and c.seller_id = s.id)
  returning id, title
)
insert into public.car_images (car_id, storage_path, position)
select n.id, x.photo, 0 from new_cars n join x on x.title = n.title where x.photo is not null
union all
select c.id, x.photo, 0 from x join public.cars c on c.title = x.title
where x.photo is not null and not exists (select 1 from public.car_images i where i.car_id = c.id)
on conflict (storage_path) do nothing;

-- Result: demo cars live, and how many have a photo
select count(*) as demo_cars_live,
       count(*) filter (where exists (select 1 from public.car_images i where i.car_id = c.id)) as with_photo
from public.cars c where c.description like 'DEMO AD:%' and c.status = 'approved';
