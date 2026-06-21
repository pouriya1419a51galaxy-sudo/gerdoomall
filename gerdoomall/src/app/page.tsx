import { supabasePublic } from '@/lib/supabase-public'
import { getSiteSettings } from '@/lib/site-settings'
import ProductCard from '@/components/ProductCard'
import BannerStrip from '@/components/BannerStrip'
import Link from 'next/link'
import Image from 'next/image'
import type { Product, Category, Article } from '@/types'

export const revalidate = 30

export default async function HomePage() {
  const settings = await getSiteSettings()

  const [{ data: categories }, { data: featured }, { data: articles }] = await Promise.all([
    supabasePublic.from('categories').select('*'),
    supabasePublic
      .from('products')
      .select('*, categories(*)')
      .eq('active', true)
      .eq('featured', true)
      .limit(6),
    supabasePublic
      .from('articles')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(3),
  ])

  return (
    <div>
      {/* 1. Welcome + short intro + circular logo placeholder */}
      <section className="bg-gradient-to-b from-cream-dark to-cream py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gold bg-cream-light flex items-center justify-center shadow-lg">
            {settings.logo_url ? (
              <Image
                src={settings.logo_url}
                alt={settings.site_name}
                width={112}
                height={112}
                className="object-cover w-full h-full"
              />
            ) : (
              <span className="text-4xl font-bold text-green">گ</span>
            )}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-brown-dark mb-4">
            {settings.hero_title}
          </h1>
          <p className="text-brown text-base md:text-lg leading-8 max-w-xl mx-auto">
            {settings.hero_subtitle}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/products"
              className="bg-brown-dark text-cream-light px-7 py-3 rounded-full font-semibold hover:bg-green transition-colors"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </section>

      <BannerStrip />

      {/* 2. Product introduction (categories) */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-brown-dark mb-2 text-center">معرفی محصولات</h2>
        <p className="text-brown text-center mb-8">گردومال در چهار دسته‌ی اصلی فعالیت می‌کند</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(categories as Category[] | null)?.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="bg-cream-light rounded-2xl p-6 text-center border border-brown/10 hover:border-gold hover:shadow-md transition-all"
            >
              <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-green/10 flex items-center justify-center text-green font-bold text-xl">
                {cat.name[0]}
              </div>
              <span className="font-semibold text-brown-dark">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Buy products */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-brown-dark">خرید محصولات ویژه</h2>
          <Link href="/products" className="text-green font-medium text-sm hover:underline">
            مشاهده همه ←
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {(featured as Product[] | null)?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. Rest: stats */}
      <section className="bg-brown-dark text-cream-light py-14">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-6 text-center">
          <Stat number="۵+" label="سال تجربه" />
          <Stat number="۵۰" label="محصول متنوع" />
          <Stat number="۱۵۰۰+" label="مشتری راضی" />
        </div>
      </section>

      {/* 4b. Rest: articles preview */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-brown-dark mb-8 text-center">آخرین مقالات</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(articles as Article[] | null)?.map((article) => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className="block bg-cream-light rounded-2xl p-6 border border-brown/10 hover:shadow-md transition-shadow"
            >
              <h3 className="font-bold text-brown-dark mb-2">{article.title}</h3>
              <p className="text-sm text-brown leading-7">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-3xl md:text-4xl font-extrabold text-gold-light">{number}</div>
      <div className="text-sm text-cream-light/70 mt-1">{label}</div>
    </div>
  )
}
