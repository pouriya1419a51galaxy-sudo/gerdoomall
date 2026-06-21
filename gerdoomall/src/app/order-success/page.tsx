import Link from 'next/link'

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; ref?: string }>
}) {
  const { order, ref } = await searchParams

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="text-6xl mb-6">✅</div>
      <h1 className="text-2xl font-bold text-brown-dark mb-3">پرداخت با موفقیت انجام شد</h1>
      <p className="text-brown mb-6">سفارش شما ثبت شد و به‌زودی پردازش خواهد شد.</p>
      {order && (
        <div className="bg-cream-light rounded-2xl p-5 border border-brown/10 mb-8 text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-brown/60">شماره سفارش</span>
            <span className="font-bold text-brown-dark">{order}</span>
          </div>
          {ref && (
            <div className="flex justify-between">
              <span className="text-brown/60">کد پیگیری</span>
              <span className="font-bold text-brown-dark">{ref}</span>
            </div>
          )}
        </div>
      )}
      <Link href="/products" className="bg-green text-cream-light px-6 py-3 rounded-full font-semibold">
        بازگشت به فروشگاه
      </Link>
    </div>
  )
}
