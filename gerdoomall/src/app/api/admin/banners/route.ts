import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

export async function GET() {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const { data, error } = await supabaseAdmin
    .from('banners')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ banners: data })
}

export async function POST(req: NextRequest) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const body = await req.json()

  const { data, error } = await supabaseAdmin
    .from('banners')
    .insert({
      title: body.title,
      subtitle: body.subtitle || null,
      image: body.image || null,
      link_url: body.link_url || null,
      active: body.active ?? true,
      start_date: body.start_date || null,
      end_date: body.end_date || null,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ banner: data })
}
