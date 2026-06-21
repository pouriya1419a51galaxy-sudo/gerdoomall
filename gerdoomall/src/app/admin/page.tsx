import { supabaseAdmin } from '@/lib/supabase-admin'
import { formatToman } from '@/lib/format'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const [{ count: orderCount }, { count: productCount }, { count: messageCount }, { data: orders }] =
    await Promise.all([
      supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('products').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('messages').select('*', { count: 'exact', head: true }).eq('read', false),
      supabaseAdmin
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(8),
    ])

  const { data: revenueRows } = await supabaseAdmin
    .from('orders')
    .select('total')
    .eq('status', 'paid')

  const totalRevenue = (revenueRows || []).reduce((sum, r) => sum + Number(r.total), 0)

  const STATUS_LABELS: Record<string, string> = {
    pending: 'در انتظار پرداخت',
    paid: 'پرداخت شده',
    processing: 'در حال پردازش',
    shipped: 'ارسال شده',
    delivered: 'تحویل داده شده',
    cancelled: 'لغو شده',
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-1">داشبورد</h1>
      <p className="text-brown/60 mb-8">وضعیت کلی فروشگاه</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard icon="🛒" label="سفارش‌ها" value={orderCount ?? 0} />
        <StatCard icon="🌰" label="محصولات" value={productCount ?? 0} />
        <StatCard icon="✉️" label="پیام جدید" value={messageCount ?? 0} />
        <StatCard icon="💰" label="درآمد کل" value={`${formatToman(totalRevenue)} تومان`} />
      </div>

      <div className="bg-cream-light rounded-2xl border border-brown/10 overflow-hidden">
        <div className="p-4 border-b border-brown/10">
          <h2 className="font-bold text-brown-dark">آخرین سفارش‌ها</h2>
        </div>
        {!orders || orders.length === 0 ? (
          <p className="p-8 text-center text-brown/50">سفارشی ثبت نشده است</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-brown/50 border-b border-brown/10">
                <th className="p-3 text-right">شماره سفارش</th>
                <th className="p-3 text-right">نام مشتری</th>
                <th className="p-3 text-right">مبلغ</th>
                <th className="p-3 text-right">وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-brown/5">
                  <td className="p-3 font-mono text-xs">{order.order_number}</td>
                  <td className="p-3">{order.customer_name}</td>
                  <td className="p-3">{formatToman(order.total)} تومان</td>
                  <td className="p-3">{STATUS_LABELS[order.status] || order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: string | number }) {
  return (
    <div className="bg-cream-light rounded-2xl p-5 border border-brown/10">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="text-xl font-extrabold text-brown-dark">{value}</div>
      <div className="text-xs text-brown/50 mt-1">{label}</div>
    </div>
  )
}
