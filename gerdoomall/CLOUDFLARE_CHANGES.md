# تغییرات برای سازگاری با Cloudflare Pages

این پروژه در ابتدا برای Vercel نوشته شده بود. برای اینکه روی **Cloudflare Pages**
اجرا شود، این تغییرات روی کد اعمال شد:

## ۱. رفع وابستگی به ماژول `crypto` نود (`src/lib/auth.ts`)
کد ورود ادمین قبلاً از `createHmac` و `timingSafeEqual` ماژول `crypto` خود
Node.js استفاده می‌کرد. این API روی Cloudflare Workers/Edge runtime به این شکل
وجود ندارد. بازنویسی شد تا از **Web Crypto API** استاندارد
(`crypto.subtle`, که در Node، مرورگر، و Cloudflare هرسه یکسان کار می‌کند)
استفاده کند. توابع `createSessionToken` و `verifySessionToken` حالا `async`
هستند (در `route.ts` مربوطه با `await` صدا زده می‌شوند).

## ۲. اضافه شدن `export const runtime = 'edge'`
به همه‌ی ۱۷ فایل `route.ts` داخل `src/app/api/**` و به `src/app/layout.tsx`
(که به همه‌ی صفحات ارث می‌رسد) اضافه شد. این به Next.js می‌گوید این کد باید
با Edge runtime اجرا شود — چیزی که Cloudflare Pages نیاز دارد.

## ۳. حذف وابستگی به `Buffer` (`src/app/api/admin/upload/route.ts`)
آپلود تصویر قبلاً فایل را با `Buffer.from(...)` به فرمت Node تبدیل می‌کرد.
حالا مستقیماً `ArrayBuffer` (خروجی طبیعی `file.arrayBuffer()`) به Supabase
Storage پاس داده می‌شود که در edge runtime بدون مشکل کار می‌کند.

## ۴. `next.config.js`
`images.unoptimized = true` اضافه شد، چون سرور بهینه‌سازی تصویر داخلی
Next.js (`/_next/image`) روی Cloudflare Pages به‌صورت پیش‌فرض در دسترس نیست.
تصاویر همچنان نمایش داده می‌شوند، فقط بدون تغییر سایز/فرمت خودکار توسط Next.

## ۵. `package.json`
دو dev dependency و دو اسکریپت اضافه شد:
- `@cloudflare/next-on-pages` — ابزاری که خروجی بیلد Next.js را برای
  Cloudflare Pages آماده می‌کند.
- `wrangler` — CLI رسمی Cloudflare، برای تست محلی.
- اسکریپت `pages:build` — همان دستوری که در تنظیمات بیلد Cloudflare وارد می‌شود.
- اسکریپت `preview` — برای تست لوکال دقیقاً شبیه محیط واقعی Cloudflare.

## نکته‌ی مهم برای تنظیمات بیلد در پنل Cloudflare Pages
هنگام ساخت پروژه در Cloudflare Pages، حتماً این مقادیر را وارد کنید:

```
Build command:          npx @cloudflare/next-on-pages
Build output directory: .vercel/output/static
```

و در Environment Variables حتماً `NODE_VERSION=18` (یا بالاتر) را هم اضافه کنید.

---

هیچ تغییری در منطق برنامه، ظاهر سایت، یا رفتار فروشگاه ایجاد نشده —
فقط کدِ زیرساختی برای سازگاری با محیط اجرای Cloudflare اصلاح شد.
