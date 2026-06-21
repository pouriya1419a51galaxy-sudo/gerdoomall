'use client'

import { useState } from 'react'
import { formatToman } from '@/lib/format'

const STATUS_LABELS: Record<string, string> = {
  pending: 'در انتظار پرداخت',
  paid: 'پرداخت شده',
  processing: 'در حال پردازش',
  shipped: 'ارسال شده',
  delivered: 'تحویل داده شده',
  cancelled: 'لغو شده',
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setResult(null)
    setLoading(true)
    try {
      const res = await fetch(`/api/track-order?order_number=${encodeURIComponent(orderNumber)}`)
      const data = await res.json()
      if (data.order) setResult(data.order)
      else setError('سفارشی با این شماره پیدا نشد.')
    } catch {
      setError('خطا در ارتباط با سرور.')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">📦</div>
        <h1 className="text-2xl font-bold text-brown-dark mb-2">پیگیری سفارش</h1>
        <p className="text-brown">شماره سفارش خود را وارد کنید تا وضعیت آن را ببینید</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 mb-8">
        <input
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
          placeholder="مثلاً GM-12345678901"
          className="flex-1 px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-brown-dark text-cream-light px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
        >
          جستجو
        </button>
      </form>

      {error && <p className="text-red-600 text-center">{error}</p>}

      {result && (
        <div className="bg-cream-light p-6 rounded-2xl border border-brown/10 space-y-3">
          <div className="flex justify-between">
            <span className="text-brown/60">شماره سفارش</span>
            <span className="font-bold">{result.order_number}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brown/60">وضعیت</span>
            <span className="font-bold text-green">{STATUS_LABELS[result.status] || result.status}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brown/60">مبلغ کل</span>
            <span className="font-bold">{formatToman(result.total)} تومان</span>
          </div>
        </div>
      )}
    </div>
  )
}
