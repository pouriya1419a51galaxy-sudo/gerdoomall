import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export const runtime = 'edge'

export async function POST(req: NextRequest) {
  try {
    const { name, phone, email, subject, body } = await req.json()

    if (!name || !body) {
      return NextResponse.json({ error: 'نام و پیام الزامی است.' }, { status: 400 })
    }

    const { error } = await supabaseAdmin.from('messages').insert({
      name,
      phone,
      email,
      subject,
      body,
    })

    if (error) {
      console.error(error)
      return NextResponse.json({ error: 'خطا در ذخیره پیام.' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'خطای غیرمنتظره.' }, { status: 500 })
  }
}
