import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-6">🌰</div>
      <h1 className="text-2xl font-bold text-brown-dark mb-3">صفحه پیدا نشد</h1>
      <p className="text-brown mb-6">صفحه‌ای که دنبال آن هستید وجود ندارد یا حذف شده است.</p>
      <Link href="/" className="bg-green text-cream-light px-6 py-3 rounded-full font-semibold">
        بازگشت به صفحه اصلی
      </Link>
    </div>
  )
}
