import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

export async function GET() {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const { data, error } = await supabaseAdmin
    .from('products')
    .select('*, categories(*)')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ products: data })
}

export async function POST(req: NextRequest) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const body = await req.json()

  const { data, error } = await supabaseAdmin
    .from('products')
    .insert({
      name: body.name,
      slug: body.slug,
      description: body.description || null,
      price: body.price,
      compare_at_price: body.compare_at_price || null,
      weight_grams: body.weight_grams || null,
      category_id: body.category_id || null,
      images: body.images || [],
      featured: body.featured || false,
      stock: body.stock ?? 100,
      active: body.active ?? true,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ product: data })
}
