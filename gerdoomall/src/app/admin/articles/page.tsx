import { supabaseAdmin } from '@/lib/supabase-admin'
import Link from 'next/link'
import DeleteButton from '@/components/admin/DeleteButton'

export const dynamic = 'force-dynamic'

export default async function AdminArticlesPage() {
  const { data: articles } = await supabaseAdmin
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-brown-dark">مقالات</h1>
          <p className="text-brown/60 text-sm">مدیریت مقالات وب‌سایت</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="bg-brown-dark text-cream-light px-5 py-2.5 rounded-xl font-medium hover:bg-green transition-colors"
        >
          + افزودن مقاله
        </Link>
      </div>

      <div className="bg-cream-light rounded-2xl border border-brown/10 overflow-x-auto">
        <table className="w-full text-sm min-w-[500px]">
          <thead>
            <tr className="text-brown/50 border-b border-brown/10">
              <th className="p-3 text-right">عنوان</th>
              <th className="p-3 text-right">وضعیت</th>
              <th className="p-3 text-right">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {articles?.map((article) => (
              <tr key={article.id} className="border-b border-brown/5">
                <td className="p-3 font-medium text-brown-dark">{article.title}</td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${article.published ? 'bg-green/15 text-green' : 'bg-red-100 text-red-600'}`}>
                    {article.published ? 'منتشر شده' : 'پیش‌نویس'}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <Link href={`/admin/articles/${article.id}`} className="text-green text-xs font-medium">
                    ویرایش
                  </Link>
                  <DeleteButton endpoint={`/api/admin/articles/${article.id}`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {(!articles || articles.length === 0) && (
          <p className="p-10 text-center text-brown/50">هنوز مقاله‌ای اضافه نشده است.</p>
        )}
      </div>
    </div>
  )
}
