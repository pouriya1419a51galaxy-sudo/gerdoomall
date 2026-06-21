'use client'

import { useState } from 'react'
import { useCart } from './CartContext'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  function handleAdd() {
    addItem({
      product_id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || null,
      quantity: qty,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center border border-brown/20 rounded-full">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="w-10 h-10 flex items-center justify-center text-brown-dark"
        >
          −
        </button>
        <span className="w-10 text-center font-medium">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="w-10 h-10 flex items-center justify-center text-brown-dark"
        >
          +
        </button>
      </div>
      <button
        onClick={handleAdd}
        className="flex-1 bg-brown-dark text-cream-light py-3 rounded-full font-semibold hover:bg-green transition-colors"
      >
        {added ? '✓ به سبد اضافه شد' : 'افزودن به سبد خرید'}
      </button>
    </div>
  )
}
