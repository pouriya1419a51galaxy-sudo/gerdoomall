import { redirect } from 'next/navigation'
import Link from 'next/link'
import { isAdminLoggedIn } from '@/lib/auth'
import AdminLogoutButton from '@/components/AdminLogoutButton'

const ADMIN_LINKS = [
  { href: '/admin', label: 'داشبورد', icon: '📊' },
  { href: '/admin/products', label: 'محصولات', icon: '🌰' },
  { href: '/admin/orders', label: 'سفارش‌ها', icon: '🛒' },
  { href: '/admin/articles', label: 'مقالات', icon: '📝' },
  { href: '/admin/tutorials', label: 'آموزش‌ها', icon: '🎓' },
  { href: '/admin/banners', label: 'بنرها و تخفیف‌ها', icon: '🎁' },
  { href: '/admin/messages', label: 'پیام‌ها', icon: '✉️' },
  { href: '/admin/settings', label: 'تنظیمات ظاهری', icon: '🎨' },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const loggedIn = await isAdminLoggedIn()

  if (!loggedIn) {
    redirect('/admin/login')
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-cream" dir="rtl">
      <aside className="md:w-64 bg-brown-dark text-cream-light flex flex-col shrink-0">
        <div className="p-5 border-b border-cream-light/10">
          <h1 className="font-bold text-lg">پنل مدیریت گردومال</h1>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-x-auto md:overflow-visible flex md:flex-col">
          {ADMIN_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl hover:bg-cream-light/10 transition-colors text-sm whitespace-nowrap shrink-0"
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-cream-light/10 space-y-2">
          <Link
            href="/"
            className="block text-center text-sm py-2 rounded-xl hover:bg-cream-light/10"
          >
            مشاهده سایت
          </Link>
          <AdminLogoutButton />
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-8 overflow-x-hidden">{children}</main>
    </div>
  )
}
