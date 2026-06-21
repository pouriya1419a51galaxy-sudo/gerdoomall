import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { verifyPayment } from '@/lib/zarinpal'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const orderId = searchParams.get('order_id')
  const authority = searchParams.get('Authority')
  const status = searchParams.get('Status')

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!orderId || !authority) {
    return NextResponse.redirect(`${siteUrl}/order-failed`)
  }

  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single()

  if (!order) {
    return NextResponse.redirect(`${siteUrl}/order-failed`)
  }

  if (status !== 'OK') {
    await supabaseAdmin.from('orders').update({ status: 'cancelled' }).eq('id', orderId)
    return NextResponse.redirect(`${siteUrl}/order-failed?order=${order.order_number}`)
  }

  const verification = await verifyPayment({ amount: order.total, authority })

  if (verification.success) {
    await supabaseAdmin
      .from('orders')
      .update({ status: 'paid', payment_ref_id: verification.refId })
      .eq('id', orderId)

    return NextResponse.redirect(
      `${siteUrl}/order-success?order=${order.order_number}&ref=${verification.refId}`
    )
  }

  await supabaseAdmin.from('orders').update({ status: 'cancelled' }).eq('id', orderId)
  return NextResponse.redirect(`${siteUrl}/order-failed?order=${order.order_number}`)
}
