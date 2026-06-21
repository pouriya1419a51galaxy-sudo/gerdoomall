import { supabasePublic } from '@/lib/supabase-public'
import { formatToman } from '@/lib/format'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import AddToCartButton from '@/components/AddToCartButton'
import type { Product } from '@/types'

export const revalidate = 30

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const { data: product } = await supabasePublic
    .from('products')
    .select('*, categories(*)')
    .eq('slug', slug)
    .eq('active', true)
    .single()

  if (!product) notFound()

  const p = product as Product
  const images = p.images?.length ? p.images : [null]

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
      <div>
        <div className="aspect-square relative bg-cream-light rounded-2xl overflow-hidden border border-brown/10">
          {images[0] ? (
            <Image src={images[0]!} alt={p.name} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl text-brown/20">🌰</div>
          )}
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 mt-3">
            {images.slice(1).map((img, idx) => (
              <div key={idx} className="w-20 h-20 relative bg-cream-light rounded-lg overflow-hidden border border-brown/10">
                {img && <Image src={img} alt={`${p.name} ${idx + 2}`} fill className="object-cover" />}
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        {p.categories?.name && (
          <span className="text-xs font-semibold text-green bg-green/10 px-3 py-1 rounded-full">
            {p.categories.name}
          </span>
        )}
        <h1 className="text-2xl md:text-3xl font-bold text-brown-dark mt-3 mb-2">{p.name}</h1>
        {p.weight_grams && <p className="text-brown/60 text-sm mb-4">وزن: {p.weight_grams} گرم</p>}
        <div className="flex items-baseline gap-3 mb-6">
          <span className="text-2xl font-extrabold text-green">{formatToman(p.price)} تومان</span>
          {p.compare_at_price && (
            <span className="text-brown/40 line-through text-sm">
              {formatToman(p.compare_at_price)} تومان
            </span>
          )}
        </div>
        <p className="text-brown leading-8 mb-8 whitespace-pre-line">{p.description}</p>
        <AddToCartButton product={p} />
      </div>
    </div>
  )
}
