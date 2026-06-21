import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import ContentForm from '@/components/admin/ContentForm'

export const dynamic = 'force-dynamic'

export default async function EditTutorialPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { data: tutorial } = await supabaseAdmin.from('tutorials').select('*').eq('id', id).single()

  if (!tutorial) notFound()

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">ویرایش آموزش</h1>
      <ContentForm kind="tutorials" initial={tutorial} />
    </div>
  )
}
