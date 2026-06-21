# گردومال — راهنمای کامل راه‌اندازی

این سایت با Next.js و Supabase ساخته شده. این راهنما قدم‌به‌قدم توضیح می‌دهد چطور بدون نوشتن حتی یک خط کد، سایت را آنلاین کنید.

---

## مرحله ۱: ساخت دیتابیس در Supabase (رایگان)

1. به [supabase.com](https://supabase.com) بروید و یک حساب رایگان بسازید (می‌توانید با گوگل وارد شوید).
2. روی **New Project** کلیک کنید.
3. یک نام برای پروژه انتخاب کنید (مثلاً `gerdoomall`) و یک رمز دیتابیس بسازید (آن را جایی یادداشت کنید).
4. منطقه (Region) را به نزدیک‌ترین گزینه به ایران انتخاب کنید (مثلاً Europe).
5. صبر کنید تا پروژه ساخته شود (حدود ۲ دقیقه).

### اجرای جدول‌های دیتابیس
1. در پنل Supabase، از منوی سمت چپ روی **SQL Editor** کلیک کنید.
2. روی **New query** کلیک کنید.
3. کل محتوای فایل `supabase/schema.sql` (همراه همین پروژه) را کپی کرده و در آن پیست کنید.
4. روی **Run** کلیک کنید. باید پیام موفقیت ببینید.

### ساخت محل ذخیره عکس‌ها (Storage)
1. از منوی سمت چپ روی **Storage** کلیک کنید.
2. روی **New bucket** کلیک کنید.
3. نام بکت را دقیقاً `media` بگذارید.
4. گزینه **Public bucket** را روشن (ON) کنید.
5. روی **Create bucket** کلیک کنید.

### گرفتن کلیدهای API
1. از منوی سمت چپ روی **Project Settings** (آیکون چرخ‌دنده) بروید، سپس **API**.
2. سه مقدار زیر را کپی کنید:
   - **Project URL** → می‌رود در `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → می‌رود در `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** (روی "Reveal" کلیک کنید) → می‌رود در `SUPABASE_SERVICE_ROLE_KEY`

⚠️ کلید `service_role` را برای هیچکس ارسال نکنید و در جای عمومی قرار ندهید — این کلید دسترسی کامل به دیتابیس شما را می‌دهد.

---

## مرحله ۲: ساخت حساب زرین‌پال

1. به [zarinpal.com](https://www.zarinpal.com) بروید و ثبت‌نام کنید.
2. پس از تایید هویت، یک **Merchant ID** برای شما صادر می‌شود.
3. این کد را کپی کنید — می‌رود در `ZARINPAL_MERCHANT_ID`.
4. تا زمانی که هویت کسب‌وکار شما تایید نهایی شود، می‌توانید با `ZARINPAL_SANDBOX=true` در محیط آزمایشی تست کنید.

---

## مرحله ۳: آپلود پروژه روی گیت‌هاب (GitHub)

1. به [github.com](https://github.com) بروید و یک حساب رایگان بسازید.
2. روی دکمه **+** بالای صفحه و سپس **New repository** کلیک کنید.
3. یک نام بگذارید (مثلاً `gerdoomall`) و روی **Create repository** کلیک کنید.
4. در صفحه‌ی بعد، گزینه‌ی **uploading an existing file** را بزنید.
5. تمام فایل‌ها و پوشه‌های این پروژه را بکشید و رها کنید (drag & drop) در آن صفحه.
6. پایین صفحه روی **Commit changes** کلیک کنید.

---

## مرحله ۴: انتشار سایت با Cloudflare Pages (رایگان)

این پروژه برای اجرا روی **Cloudflare Pages** آماده‌سازی شده (با ابزار `@cloudflare/next-on-pages`).

1. به [pages.cloudflare.com](https://pages.cloudflare.com) بروید و وارد حساب Cloudflare خود شوید (همان حسابی که ثبت‌نام کردید).
2. از منوی سمت چپ به **Workers & Pages** بروید و روی **Create** کلیک کنید.
3. تب **Pages** را انتخاب کنید، سپس **Connect to Git**.
4. حساب گیت‌هاب خود را وصل کرده و مخزن (repository) `gerdoomall` را انتخاب کنید.
5. در صفحه‌ی تنظیمات بیلد (Build settings)، این مقادیر را وارد کنید:

```
Framework preset:      Next.js
Build command:         npx @cloudflare/next-on-pages
Build output directory: .vercel/output/static
```

6. پایین همان صفحه، بخش **Environment Variables** را باز کنید و همه‌ی مقادیر زیر را اضافه کنید:

```
NEXT_PUBLIC_SUPABASE_URL=...........(از Supabase)
NEXT_PUBLIC_SUPABASE_ANON_KEY=......(از Supabase)
SUPABASE_SERVICE_ROLE_KEY=..........(از Supabase)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=یک-رمز-قوی-انتخاب-کنید
ADMIN_SESSION_SECRET=یک-متن-تصادفی-طولانی-بنویسید
ZARINPAL_MERCHANT_ID=................(از زرین‌پال)
ZARINPAL_SANDBOX=true
NEXT_PUBLIC_SITE_URL=................(بعد از دیپلوی اول، آدرس Cloudflare را اینجا بگذارید و دوباره دیپلوی کنید)
NODE_VERSION=18
```

⚠️ نکته مهم: مقدار `NODE_VERSION=18` (یا بالاتر) را حتماً اضافه کنید، چون Cloudflare Pages به‌صورت پیش‌فرض از نسخه‌ی قدیمی Node استفاده می‌کند که با این پروژه کار نمی‌کند.

7. روی **Save and Deploy** کلیک کنید و چند دقیقه صبر کنید.
8. بعد از اتمام، یک آدرس مثل `gerdoomall.pages.dev` به شما داده می‌شود — این آدرس سایت شماست!
9. حالا برگردید به تنظیمات پروژه (Settings → Environment Variables)، مقدار `NEXT_PUBLIC_SITE_URL` را با همین آدرس واقعی پر کنید، و از تب **Deployments** دکمه **Retry deployment** (یا یک کامیت خالی به گیت‌هاب push کنید) را بزنید تا دوباره دیپلوی شود.

---

## مرحله ۵: ورود به پنل مدیریت

آدرس سایت‌تان را به همراه `/admin` باز کنید:

```
https://your-site.pages.dev/admin
```

با همان `ADMIN_USERNAME` و `ADMIN_PASSWORD` که در Environment Variables گذاشتید وارد شوید.

از همان‌جا می‌توانید:
- محصولات را اضافه/ویرایش/حذف کنید (با آپلود مستقیم عکس)
- مقالات و آموزش‌ها بنویسید
- سفارش‌ها را ببینید و وضعیت‌شان را تغییر دهید
- پیام‌های فرم تماس را بخوانید
- بنر تخفیف با تاریخ شروع/پایان بسازید
- رنگ، فونت، لوگو و متن صفحه اصلی را تغییر دهید

---

## نکات مهم

- **دامنه اختصاصی**: اگر می‌خواهید آدرسی مثل `gerdoomall.ir` داشته باشید، آن را از یک شرکت ثبت دامنه ایرانی بخرید، سپس در تنظیمات Cloudflare Pages → Custom domains آن را وصل کنید. اگر دامنه‌تان از قبل روی Cloudflare است، این کار فقط چند کلیک است؛ اگر جای دیگری ثبت شده، باید Nameserverهای دامنه را به Cloudflare تغییر دهید یا یک رکورد CNAME اضافه کنید.
- **خروج از حالت آزمایشی زرین‌پال**: بعد از تایید نهایی حساب زرین‌پال، مقدار `ZARINPAL_SANDBOX` را به `false` تغییر دهید.
- **تغییر رمز ادمین**: همیشه `ADMIN_PASSWORD` را به یک رمز قوی و شخصی تغییر دهید.

---

## اجرای محلی (اختیاری، برای کاربران آشنا با کد)

```bash
npm install
cp .env.local.example .env.local
# مقادیر .env.local را پر کنید
npm run dev
```

برای تست دقیق‌تر همان محیطی که روی Cloudflare اجرا می‌شود (اختیاری):

```bash
npm run preview
```
