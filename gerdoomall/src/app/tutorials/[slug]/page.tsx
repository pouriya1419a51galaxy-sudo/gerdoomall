import { supabasePublic } from '@/lib/supabase-public'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Tutorial } from '@/types'

export const revalidate = 30

export default async function TutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const { data: tutorial } = await supabasePublic
    .from('tutorials')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (!tutorial) notFound()

  const t = tutorial as Tutorial

  return (
    <article className="max-w-2xl mx-auto px-4 py-14">
      {t.cover_image && (
        <div className="aspect-video relative rounded-2xl overflow-hidden mb-8">
          <Image src={t.cover_image} alt={t.title} fill className="object-cover" />
        </div>
      )}
      <h1 className="text-3xl font-bold text-brown-dark mb-4">{t.title}</h1>
      <div className="text-brown leading-8 whitespace-pre-line">{t.content}</div>
    </article>
  )
}
