import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import BannerForm from '@/components/admin/BannerForm'

export const dynamic = 'force-dynamic'

export default async function EditBannerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const { data: banner } = await supabaseAdmin.from('banners').select('*').eq('id', id).single()

  if (!banner) notFound()

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">ویرایش بنر</h1>
      <BannerForm initial={banner} />
    </div>
  )
}
