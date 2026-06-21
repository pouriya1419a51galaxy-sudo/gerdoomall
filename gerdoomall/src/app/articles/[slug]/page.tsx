import { supabasePublic } from '@/lib/supabase-public'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Article } from '@/types'

export const revalidate = 30

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const { data: article } = await supabasePublic
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!article) notFound()

  const a = article as Article

  return (
    <article className="max-w-2xl mx-auto px-4 py-14">
      {a.cover_image && (
        <div className="aspect-video relative rounded-2xl overflow-hidden mb-8">
          <Image src={a.cover_image} alt={a.title} fill className="object-cover" />
        </div>
      )}
      <h1 className="text-3xl font-bold text-brown-dark mb-4">{a.title}</h1>
      <div className="text-brown leading-8 whitespace-pre-line">{a.content}</div>
    </article>
  )
}
