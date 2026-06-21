import { supabaseAdmin } from '@/lib/supabase-admin'
import ProductForm from '@/components/admin/ProductForm'

export const dynamic = 'force-dynamic'

export default async function NewProductPage() {
  const { data: categories } = await supabaseAdmin.from('categories').select('*')

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">افزودن محصول جدید</h1>
      <ProductForm categories={categories || []} />
    </div>
  )
}
