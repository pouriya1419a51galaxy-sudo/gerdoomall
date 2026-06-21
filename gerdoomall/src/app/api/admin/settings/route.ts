import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

export async function PUT(req: NextRequest) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const body = await req.json()

  const { data, error } = await supabaseAdmin
    .from('site_settings')
    .update({
      site_name: body.site_name,
      logo_url: body.logo_url || null,
      primary_color: body.primary_color,
      background_color: body.background_color,
      font: body.font,
      hero_title: body.hero_title,
      hero_subtitle: body.hero_subtitle,
      about_text: body.about_text || null,
      phone: body.phone || null,
      address: body.address || null,
      email: body.email || null,
      instagram_url: body.instagram_url || null,
      telegram_url: body.telegram_url || null,
      whatsapp_url: body.whatsapp_url || null,
    })
    .eq('id', 1)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ settings: data })
}
