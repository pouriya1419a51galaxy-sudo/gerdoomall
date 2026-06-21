import Link from 'next/link'
import type { SiteSettings } from '@/types'

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="bg-brown-dark text-cream-light/80 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-cream-light font-bold text-lg mb-3">{settings.site_name}</h3>
          <p className="text-sm leading-7">
            {settings.about_text || 'خشکبار طبیعی، مستقیم از باغ به خانه‌ی شما.'}
          </p>
        </div>
        <div>
          <h4 className="text-cream-light font-semibold mb-3">دسترسی سریع</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-gold-light">محصولات</Link></li>
            <li><Link href="/articles" className="hover:text-gold-light">مقالات</Link></li>
            <li><Link href="/track-order" className="hover:text-gold-light">پیگیری سفارش</Link></li>
            <li><Link href="/contact" className="hover:text-gold-light">تماس با ما</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-cream-light font-semibold mb-3">اطلاعات تماس</h4>
          <ul className="space-y-2 text-sm">
            {settings.phone && <li>تلفن: {settings.phone}</li>}
            {settings.address && <li>آدرس: {settings.address}</li>}
            {settings.email && <li>ایمیل: {settings.email}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream-light/10 text-center py-4 text-xs text-cream-light/50">
        © {new Date().getFullYear()} {settings.site_name} — تمام حقوق محفوظ است
      </div>
    </footer>
  )
}
