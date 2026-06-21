import { supabaseAdmin } from '@/lib/supabase-admin'
import { formatToman } from '@/lib/format'
import OrderStatusSelect from '@/components/admin/OrderStatusSelect'

export const dynamic = 'force-dynamic'

export default async function AdminOrdersPage() {
  const { data: orders } = await supabaseAdmin
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-1">سفارش‌ها</h1>
      <p className="text-brown/60 text-sm mb-6">مدیریت و پیگیری سفارش‌های مشتریان</p>

      <div className="space-y-3">
        {orders?.map((order) => (
          <div key={order.id} className="bg-cream-light rounded-2xl border border-brown/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <span className="font-mono text-xs text-brown/50">{order.order_number}</span>
                <h3 className="font-bold text-brown-dark">{order.customer_name}</h3>
              </div>
              <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
            </div>
            <div className="text-sm text-brown/70 space-y-1 mb-3">
              <p>📞 {order.customer_phone}</p>
              <p>📍 {order.customer_address}</p>
            </div>
            <div className="border-t border-brown/10 pt-3">
              {(order.items as any[])?.map((item: any, idx: number) => (
                <div key={idx} className="flex justify-between text-sm text-brown-dark">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{formatToman(item.price * item.quantity)} تومان</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-brown-dark mt-2 pt-2 border-t border-brown/10">
                <span>جمع کل</span>
                <span>{formatToman(order.total)} تومان</span>
              </div>
            </div>
          </div>
        ))}
        {(!orders || orders.length === 0) && (
          <p className="text-center text-brown/50 py-16">هنوز سفارشی ثبت نشده است.</p>
        )}
      </div>
    </div>
  )
}
