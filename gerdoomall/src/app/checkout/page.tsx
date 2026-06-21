'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/components/CartContext'
import { formatToman } from '@/lib/format'

export default function CheckoutPage() {
  const { items, total } = useCart()
  const router = useRouter()
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-brown mb-4">سبد خرید شما خالی است.</p>
        <button onClick={() => router.push('/products')} className="text-green font-medium">
          بازگشت به محصولات
        </button>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!form.name || !form.phone || !form.address) {
      setError('لطفاً همه فیلدها را تکمیل کنید.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, items, total }),
      })
      const data = await res.json()

      if (data.paymentUrl) {
        window.location.href = data.paymentUrl
      } else {
        setError(data.error || 'خطایی رخ داد، دوباره تلاش کنید.')
        setLoading(false)
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-brown-dark mb-8">تکمیل سفارش</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="نام و نام خانوادگی" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Field label="شماره موبایل" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} type="tel" />
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">آدرس کامل</label>
          <textarea
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="bg-cream-light p-5 rounded-2xl border border-brown/10 flex items-center justify-between">
          <span className="font-bold text-brown-dark">جمع کل قابل پرداخت</span>
          <span className="font-extrabold text-green text-lg">{formatToman(total)} تومان</span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brown-dark text-cream-light py-4 rounded-full font-semibold hover:bg-green transition-colors disabled:opacity-60"
        >
          {loading ? 'در حال انتقال به درگاه پرداخت...' : 'پرداخت با زرین‌پال'}
        </button>
      </form>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
      />
    </div>
  )
}
