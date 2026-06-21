import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export const runtime = 'edge'

export async function GET(req: NextRequest) {
  const orderNumber = req.nextUrl.searchParams.get('order_number')
  if (!orderNumber) {
    return NextResponse.json({ error: 'شماره سفارش لازم است.' }, { status: 400 })
  }

  const { data: order } = await supabaseAdmin
    .from('orders')
    .select('order_number, status, total, created_at')
    .eq('order_number', orderNumber.trim())
    .single()

  if (!order) {
    return NextResponse.json({ error: 'سفارش پیدا نشد.' }, { status: 404 })
  }

  return NextResponse.json({ order })
}
