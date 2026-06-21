import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import ContentForm from '@/components/admin/ContentForm'

export const dynamic = 'force-dynamic'

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { data: article } = await supabaseAdmin.from('articles').select('*').eq('id', id).single()

  if (!article) notFound()

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">ویرایش مقاله</h1>
      <ContentForm kind="articles" initial={article} />
    </div>
  )
}
