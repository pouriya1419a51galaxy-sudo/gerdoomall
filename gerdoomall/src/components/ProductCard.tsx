'use client'

import Link from 'next/link'
import Image from 'next/image'
import { formatToman } from '@/lib/format'
import { useCart } from './CartContext'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const image = product.images?.[0] || null

  return (
    <div className="bg-cream-light rounded-2xl border border-brown/10 overflow-hidden group hover:shadow-lg transition-shadow flex flex-col">
      <Link href={`/products/${product.slug}`} className="block aspect-square relative bg-cream-dark">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-brown/30 text-4xl">🌰</div>
        )}
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-brown-dark mb-1 line-clamp-1">{product.name}</h3>
        </Link>
        {product.weight_grams && (
          <span className="text-xs text-brown/60 mb-2">{product.weight_grams} گرم</span>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-bold text-green">{formatToman(product.price)} تومان</span>
          <button
            onClick={() =>
              addItem({
                product_id: product.id,
                name: product.name,
                price: product.price,
                image,
                quantity: 1,
              })
            }
            className="bg-brown-dark text-cream-light text-xs px-3 py-2 rounded-full hover:bg-green transition-colors"
          >
            افزودن
          </button>
        </div>
      </div>
    </div>
  )
}
