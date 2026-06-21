import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

export async function GET() {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const { data, error } = await supabaseAdmin
    .from('tutorials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ tutorials: data })
}

export async function POST(req: NextRequest) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const body = await req.json()

  const { data, error } = await supabaseAdmin
    .from('tutorials')
    .insert({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt || null,
      content: body.content || null,
      cover_image: body.cover_image || null,
      published: body.published ?? true,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ tutorial: data })
}
