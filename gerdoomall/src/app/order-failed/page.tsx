import Link from 'next/link'

export default async function OrderFailedPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>
}) {
  const { order } = await searchParams

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-6">❌</div>
      <h1 className="text-2xl font-bold text-brown-dark mb-3">پرداخت ناموفق بود</h1>
      <p className="text-brown mb-6">
        متأسفانه پرداخت انجام نشد یا توسط شما لغو شد.
        {order && ` (سفارش ${order})`}
      </p>
      <Link href="/checkout" className="bg-brown-dark text-cream-light px-6 py-3 rounded-full font-semibold">
        تلاش دوباره
      </Link>
    </div>
  )
}
