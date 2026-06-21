import { supabasePublic } from '@/lib/supabase-public'
import Link from 'next/link'
import Image from 'next/image'
import type { Tutorial } from '@/types'

export const revalidate = 30

export default async function TutorialsPage() {
  const { data: tutorials } = await supabasePublic
    .from('tutorials')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="max-w-5xl mx-auto px-4 py-14">
      <h1 className="text-3xl font-bold text-brown-dark mb-2">آموزش‌ها</h1>
      <p className="text-brown mb-10">راهنماهای کاربردی برای نگهداری و استفاده از محصولات</p>

      <div className="grid md:grid-cols-2 gap-6">
        {(tutorials as Tutorial[] | null)?.map((tutorial) => (
          <Link
            key={tutorial.id}
            href={`/tutorials/${tutorial.slug}`}
            className="bg-cream-light rounded-2xl border border-brown/10 overflow-hidden hover:shadow-md transition-shadow"
          >
            {tutorial.cover_image && (
              <div className="aspect-video relative">
                <Image src={tutorial.cover_image} alt={tutorial.title} fill className="object-cover" />
              </div>
            )}
            <div className="p-5">
              <h2 className="font-bold text-brown-dark mb-2">{tutorial.title}</h2>
              <p className="text-sm text-brown leading-7 line-clamp-2">{tutorial.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
