import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { isAdminLoggedIn } from '@/lib/auth'

export const runtime = 'edge'

const BUCKET = 'media'
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export async function POST(req: NextRequest) {
  const loggedIn = await isAdminLoggedIn()
  if (!loggedIn) {
    return NextResponse.json({ error: 'دسترسی غیرمجاز.' }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get('file') as File | null

  if (!file) {
    return NextResponse.json({ error: 'فایلی انتخاب نشده است.' }, { status: 400 })
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: 'فقط فایل تصویر (jpg, png, webp, gif) مجاز است.' }, { status: 400 })
  }

  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: 'حجم فایل باید کمتر از ۵ مگابایت باشد.' }, { status: 400 })
  }

  const buffer = await file.arrayBuffer()
  const ext = file.name.split('.').pop() || 'jpg'
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

  const { error } = await supabaseAdmin.storage.from(BUCKET).upload(fileName, buffer, {
    contentType: file.type,
    cacheControl: '31536000',
  })

  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'خطا در آپلود فایل.' }, { status: 500 })
  }

  const { data: publicUrlData } = supabaseAdmin.storage.from(BUCKET).getPublicUrl(fileName)

  return NextResponse.json({ url: publicUrlData.publicUrl })
}
