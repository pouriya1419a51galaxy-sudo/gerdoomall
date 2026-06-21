import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { requestPayment } from '@/lib/zarinpal'
import { generateOrderNumber } from '@/lib/format'

export const runtime = 'edge'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, address, items, total } = body

    if (!name || !phone || !address || !items?.length || !total) {
      return NextResponse.json({ error: 'اطلاعات ناقص است.' }, { status: 400 })
    }

    const orderNumber = generateOrderNumber()

    const { data: order, error } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        customer_name: name,
        customer_phone: phone,
        customer_address: address,
        items,
        total,
        status: 'pending',
      })
      .select()
      .single()

    if (error || !order) {
      console.error(error)
      return NextResponse.json({ error: 'خطا در ثبت سفارش.' }, { status: 500 })
    }

    const callbackUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/api/zarinpal/callback?order_id=${order.id}`

    const payment = await requestPayment({
      amount: total,
      description: `سفارش ${orderNumber} - گردومال`,
      callbackUrl,
      mobile: phone,
    })

    if (!payment.success) {
      return NextResponse.json({ error: payment.error }, { status: 400 })
    }

    await supabaseAdmin
      .from('orders')
      .update({ payment_authority: payment.authority })
      .eq('id', order.id)

    return NextResponse.json({ paymentUrl: payment.paymentUrl })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'خطای غیرمنتظره رخ داد.' }, { status: 500 })
  }
}
