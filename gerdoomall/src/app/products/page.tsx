import { supabasePublic } from '@/lib/supabase-public'
import ProductCard from '@/components/ProductCard'
import Link from 'next/link'
import type { Product, Category } from '@/types'

export const revalidate = 30

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams

  const { data: categories } = await supabasePublic.from('categories').select('*')

  let query = supabasePublic.from('products').select('*, categories(*)').eq('active', true)

  if (category) {
    const cat = (categories as Category[] | null)?.find((c) => c.slug === category)
    if (cat) query = query.eq('category_id', cat.id)
  }

  const { data: products } = await query.order('created_at', { ascending: false })

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-brown-dark mb-2">محصولات</h1>
      <p className="text-brown mb-8">بهترین گردو، عسل و خشکبار را از گردومال بخرید</p>

      <div className="flex gap-3 flex-wrap mb-10">
        <Link
          href="/products"
          className={`px-4 py-2 rounded-full text-sm font-medium border ${
            !category ? 'bg-green text-cream-light border-green' : 'border-brown/20 text-brown'
          }`}
        >
          همه محصولات
        </Link>
        {(categories as Category[] | null)?.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium border ${
              category === cat.slug
                ? 'bg-green text-cream-light border-green'
                : 'border-brown/20 text-brown'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {(products as Product[] | null)?.length === 0 ? (
        <p className="text-center text-brown/60 py-20">محصولی در این دسته یافت نشد.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {(products as Product[] | null)?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
