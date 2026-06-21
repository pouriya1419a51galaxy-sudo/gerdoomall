import { supabaseAdmin } from '@/lib/supabase-admin'
import { notFound } from 'next/navigation'
import ProductForm from '@/components/admin/ProductForm'

export const dynamic = 'force-dynamic'

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabaseAdmin.from('products').select('*').eq('id', id).single(),
    supabaseAdmin.from('categories').select('*'),
  ])

  if (!product) notFound()

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">ویرایش محصول</h1>
      <ProductForm categories={categories || []} initial={product} />
    </div>
  )
}
