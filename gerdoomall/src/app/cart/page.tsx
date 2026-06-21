'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/components/CartContext'
import { formatToman } from '@/lib/format'

export default function CartPage() {
  const { items, updateQuantity, removeItem, total } = useCart()

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-brown-dark mb-2">سبد خرید شما خالی است</h1>
        <p className="text-brown mb-6">برای شروع خرید به صفحه محصولات بروید.</p>
        <Link href="/products" className="bg-green text-cream-light px-6 py-3 rounded-full font-semibold">
          مشاهده محصولات
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-brown-dark mb-8">سبد خرید</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.product_id}
            className="flex items-center gap-4 bg-cream-light p-4 rounded-2xl border border-brown/10"
          >
            <div className="w-16 h-16 relative bg-cream-dark rounded-lg overflow-hidden shrink-0">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl">🌰</div>
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-brown-dark">{item.name}</h3>
              <span className="text-green text-sm font-medium">{formatToman(item.price)} تومان</span>
            </div>
            <div className="flex items-center border border-brown/20 rounded-full">
              <button
                onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                className="w-8 h-8 flex items-center justify-center text-brown-dark"
              >
                −
              </button>
              <span className="w-8 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center text-brown-dark"
              >
                +
              </button>
            </div>
            <button
              onClick={() => removeItem(item.product_id)}
              className="text-brown/40 hover:text-red-500 text-sm"
            >
              حذف
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-cream-light p-6 rounded-2xl border border-brown/10 flex items-center justify-between">
        <span className="font-bold text-brown-dark">جمع کل</span>
        <span className="font-extrabold text-green text-lg">{formatToman(total)} تومان</span>
      </div>

      <Link
        href="/checkout"
        className="block text-center mt-6 bg-brown-dark text-cream-light py-4 rounded-full font-semibold hover:bg-green transition-colors"
      >
        ادامه فرآیند خرید
      </Link>
    </div>
  )
}
