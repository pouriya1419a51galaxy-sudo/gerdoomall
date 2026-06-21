import { supabaseAdmin } from '@/lib/supabase-admin'
import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'

export const dynamic = 'force-dynamic'

export default async function AdminBannersPage() {
  const { data: banners } = await supabaseAdmin
    .from('banners')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-brown-dark">بنرها و تخفیف‌ها</h1>
          <p className="text-brown/60 text-sm">کمپین‌های تخفیف موسمی صفحه اصلی</p>
        </div>
        <Link
          href="/admin/banners/new"
          className="bg-brown-dark text-cream-light px-5 py-2.5 rounded-xl font-medium hover:bg-green transition-colors"
        >
          + افزودن بنر
        </Link>
      </div>

      <div className="space-y-3">
        {banners?.map((banner) => (
          <div key={banner.id} className="bg-cream-light rounded-2xl border border-brown/10 p-5 flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="font-bold text-brown-dark">{banner.title}</h3>
              {banner.subtitle && <p className="text-sm text-brown/70">{banner.subtitle}</p>}
              <p className="text-xs text-brown/40 mt-1">
                {banner.start_date && `از ${new Date(banner.start_date).toLocaleDateString('fa-IR')}`}
                {banner.end_date && ` تا ${new Date(banner.end_date).toLocaleDateString('fa-IR')}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`text-xs px-2 py-1 rounded-full ${banner.active ? 'bg-green/15 text-green' : 'bg-red-100 text-red-600'}`}>
                {banner.active ? 'فعال' : 'غیرفعال'}
              </span>
              <Link href={`/admin/banners/${banner.id}`} className="text-green text-xs font-medium">
                ویرایش
              </Link>
              <DeleteButton endpoint={`/api/admin/banners/${banner.id}`} />
            </div>
          </div>
        ))}
        {(!banners || banners.length === 0) && (
          <p className="text-center text-brown/50 py-16">هنوز بنری اضافه نشده است.</p>
        )}
      </div>
    </div>
  )
}
