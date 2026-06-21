-- ============================================
-- GERDOOMALL DATABASE SCHEMA
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor > New query)
-- ============================================

-- Categories
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- Products
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  price numeric not null default 0,
  compare_at_price numeric,
  weight_grams int,
  category_id uuid references categories(id) on delete set null,
  images text[] default '{}',
  featured boolean default false,
  stock int default 100,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Articles (blog)
create table if not exists articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Tutorials
create table if not exists tutorials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text,
  content text,
  cover_image text,
  published boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Orders
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_name text not null,
  customer_phone text not null,
  customer_address text not null,
  items jsonb not null,
  total numeric not null,
  status text not null default 'pending', -- pending, paid, processing, shipped, delivered, cancelled
  payment_authority text,
  payment_ref_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Contact messages
create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  subject text,
  body text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- Banners (discounts/campaigns)
create table if not exists banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text,
  image text,
  link_url text,
  active boolean default true,
  start_date timestamptz,
  end_date timestamptz,
  created_at timestamptz default now()
);

-- Site settings (singleton row, id = 1)
create table if not exists site_settings (
  id int primary key default 1,
  site_name text default 'گردومال',
  logo_url text,
  primary_color text default '#5C6B3A',
  background_color text default '#F5EDD6',
  font text default 'vazir', -- vazir | sahel | iransans
  hero_title text default 'گردومال',
  hero_subtitle text default 'خشکبار طبیعی از باغ‌های سرسبز ایران',
  about_text text,
  phone text,
  address text,
  email text,
  instagram_url text,
  telegram_url text,
  whatsapp_url text,
  constraint singleton check (id = 1)
);

insert into site_settings (id) values (1) on conflict (id) do nothing;

-- ============================================
-- ROW LEVEL SECURITY
-- Public can read active/published content.
-- All writes happen through the server (service role key), bypassing RLS.
-- ============================================
alter table categories enable row level security;
alter table products enable row level security;
alter table articles enable row level security;
alter table tutorials enable row level security;
alter table orders enable row level security;
alter table messages enable row level security;
alter table banners enable row level security;
alter table site_settings enable row level security;

create policy "public read categories" on categories for select using (true);
create policy "public read active products" on products for select using (active = true);
create policy "public read published articles" on articles for select using (published = true);
create policy "public read published tutorials" on tutorials for select using (published = true);
create policy "public read active banners" on banners for select using (active = true);
create policy "public read site settings" on site_settings for select using (true);
-- orders & messages: no public select policy (only server with service role can read/write)

-- ============================================
-- STORAGE BUCKET for images (run separately or via dashboard)
-- Go to Storage > Create bucket > name: "media" > Public bucket: ON
-- ============================================

-- ============================================
-- SEED DATA
-- ============================================
insert into categories (name, slug) values
  ('گردو', 'walnut'),
  ('عسل', 'honey'),
  ('آجیل و خشکبار', 'nuts'),
  ('هدیه', 'gift')
on conflict (slug) do nothing;

insert into products (name, slug, description, price, weight_grams, category_id, featured, images)
select
  v.name, v.slug, v.description, v.price, v.weight_grams,
  (select id from categories where slug = v.cat_slug),
  v.featured,
  array[]::text[]
from (values
  ('گردوی کاغذی', 'walnut-paper', 'مغز گردوی درجه یک از باغ‌های کرمانشاه، پوست نازک و طعم شیرین.', 180000, 500, 'walnut', true),
  ('گردوی درجه یک', 'walnut-premium', 'گردوی انتخابی با دانه‌بندی یکدست.', 220000, 500, 'walnut', false),
  ('عسل کوهستانی', 'honey-mountain', 'عسل طبیعی خام از کندوهای سنتی الوند، بدون حرارت و افزودنی.', 350000, 750, 'honey', true),
  ('عسل چهل گیاه', 'honey-multiflora', 'عسل طبیعی از مناطق کوهستانی با عطر گل‌های وحشی.', 290000, 750, 'honey', false),
  ('مخلوط آجیل طلایی', 'nuts-golden-mix', 'ترکیب دست‌چین بادام، پسته، گردو و فندق خام.', 250000, 500, 'nuts', true),
  ('جعبه هدیه ویژه', 'gift-box-special', 'مجموعه لاکچری گردومال با بسته‌بندی شیک، ایده‌آل برای کادو.', 580000, 1000, 'gift', true)
) as v(name, slug, description, price, weight_grams, cat_slug, featured)
on conflict (slug) do nothing;

insert into articles (title, slug, excerpt, content, published) values
  ('فواید خوردن گردو در رژیم روزانه', 'walnut-daily-benefits', 'گردو سرشار از اسیدهای چرب امگا ۳ و آنتی‌اکسیدان است.', 'گردو یکی از کامل‌ترین خشکبارهای موجود در طبیعت است که سرشار از اسیدهای چرب امگا ۳، پروتئین گیاهی، فیبر و آنتی‌اکسیدان‌هاست. مصرف روزانه یک مشت گردو می‌تواند به سلامت قلب، مغز و پوست کمک کند.', true),
  ('چگونه عسل اصل را از تقلبی تشخیص دهیم', 'how-to-identify-real-honey', 'چند روش ساده برای شناخت عسل طبیعی در خانه.', 'عسل طبیعی معمولاً بافت متراکم‌تری دارد، در آب سرد به آرامی حل می‌شود و طعمی پیچیده و گلی دارد. عسل‌های تقلبی اغلب بسیار شیرین و بدون عطر طبیعی هستند.', true)
on conflict (slug) do nothing;

insert into tutorials (title, slug, excerpt, content, published) values
  ('روش نگهداری صحیح گردو در خانه', 'how-to-store-walnuts', 'گردو را در ظرف دربسته و خشک نگه دارید تا طعمش حفظ شود.', 'برای نگهداری طولانی‌مدت گردو، آن را در ظرف شیشه‌ای دربسته در یخچال یا فریزر قرار دهید. این کار از تندشدن روغن طبیعی گردو جلوگیری می‌کند.', true),
  ('سه دستور ساده با عسل و گردو', 'three-recipes-honey-walnut', 'ترکیب عسل و گردو در صبحانه، دسر و نوشیدنی گرم.', 'یکی از ساده‌ترین و خوشمزه‌ترین ترکیب‌ها، مخلوط عسل و گردوی خرد شده روی ماست یا نان تست است. همچنین می‌توانید آن را به چای گرم یا شیر داغ اضافه کنید.', true)
on conflict (slug) do nothing;
