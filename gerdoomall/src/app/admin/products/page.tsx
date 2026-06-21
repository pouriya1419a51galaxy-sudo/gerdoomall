import { supabaseAdmin } from '@/lib/supabase-admin'
import { formatToman } from '@/lib/format'
import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'

export const dynamic = 'force-dynamic'

export default async function AdminProductsPage() {
  const { data: products } = await supabaseAdmin
    .from('products')
    .select('*, categories(name)')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-brown-dark">محصولات</h1>
          <p className="text-brown/60 text-sm">مدیریت محصولات فروشگاه</p>
        </div>
        <Link
          href="/admin/products/new"
          className="bg-brown-dark text-cream-light px-5 py-2.5 rounded-xl font-medium hover:bg-green transition-colors"
        >
          + افزودن محصول
        </Link>
      </div>

      <div className="bg-cream-light rounded-2xl border border-brown/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="text-brown/50 border-b border-brown/10">
              <th className="p-3 text-right">عکس</th>
              <th className="p-3 text-right">نام</th>
              <th className="p-3 text-right">دسته‌بندی</th>
              <th className="p-3 text-right">قیمت</th>
              <th className="p-3 text-right">وضعیت</th>
              <th className="p-3 text-right">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {products?.map((product) => (
              <tr key={product.id} className="border-b border-brown/5">
                <td className="p-3">
                  <div className="w-12 h-12 bg-cream rounded-lg overflow-hidden flex items-center justify-center text-lg">
                    {product.images?.[0] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      '🌰'
                    )}
                  </div>
                </td>
                <td className="p-3 font-medium text-brown-dark">{product.name}</td>
                <td className="p-3 text-brown/70">{product.categories?.name || '—'}</td>
                <td className="p-3">{formatToman(product.price)} تومان</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${product.active ? 'bg-green/15 text-green' : 'bg-red-100 text-red-600'}`}>
                    {product.active ? 'فعال' : 'غیرفعال'}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <Link href={`/admin/products/${product.id}`} className="text-green text-xs font-medium">
                    ویرایش
                  </Link>
                  <DeleteButton endpoint={`/api/admin/products/${product.id}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!products || products.length === 0) && (
          <p className="p-10 text-center text-brown/50">هنوز محصولی اضافه نشده است.</p>
        )}
      </div>
    </div>
  )
}
