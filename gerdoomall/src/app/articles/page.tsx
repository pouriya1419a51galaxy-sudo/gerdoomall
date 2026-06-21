import { supabasePublic } from '@/lib/supabase-public'
import Link from 'next/link'
import Image from 'next/image'
import type { Article } from '@/types'

export const revalidate = 30

export default async function ArticlesPage() {
  const { data: articles } = await supabasePublic
    .from('articles')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <h1 className="text-3xl font-bold text-brown-dark mb-2">مقالات</h1>
      <p className="text-brown mb-10">مطالب آموزشی و خواندنی درباره گردو، عسل و خشکبار</p>

      <div className="grid md:grid-cols-2 gap-6">
        {(articles as Article[] | null)?.map((article) => (
          <Link
            key={article.id}
            href={`/articles/${article.slug}`}
            className="bg-cream-light rounded-2xl border border-brown/10 overflow-hidden hover:shadow-md transition-shadow"
          >
            {article.cover_image && (
              <div className="aspect-video relative">
                <Image src={article.cover_image} alt={article.title} fill className="object-cover" />
              </div>
            )}
            <div className="p-5">
              <h2 className="font-bold text-brown-dark mb-2">{article.title}</h2>
              <p className="text-sm text-brown leading-7 line-clamp-2">{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
