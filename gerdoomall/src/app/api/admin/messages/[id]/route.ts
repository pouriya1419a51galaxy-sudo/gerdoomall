import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const { id } = await params
  const { error } = await supabaseAdmin.from('messages').update({ read: true }).eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })

  const { id } = await params
  const { error } = await supabaseAdmin.from('messages').delete().eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}
