'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUploader from '@/components/ImageUploader'
import type { SiteSettings } from '@/types'

const FONT_OPTIONS = [
  { value: 'vazir', label: 'وزیرمتن (Vazirmatn)' },
  { value: 'sahel', label: 'ساحل (Sahel)' },
  { value: 'iransans', label: 'ایران‌سنس (IRANSans)' },
]

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const router = useRouter()
  const [form, setForm] = useState({
    site_name: initial.site_name,
    logo_url: initial.logo_url,
    primary_color: initial.primary_color,
    background_color: initial.background_color,
    font: initial.font,
    hero_title: initial.hero_title,
    hero_subtitle: initial.hero_subtitle,
    about_text: initial.about_text || '',
    phone: initial.phone || '',
    address: initial.address || '',
    email: initial.email || '',
    instagram_url: initial.instagram_url || '',
    telegram_url: initial.telegram_url || '',
    whatsapp_url: initial.whatsapp_url || '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)
    setSaved(false)

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setSaved(true)
        router.refresh()
        setTimeout(() => setSaved(false), 2500)
      } else {
        const data = await res.json()
        setError(data.error || 'خطا در ذخیره تنظیمات.')
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      {/* Branding */}
      <Section title="برندینگ">
        <Field label="نام سایت" value={form.site_name} onChange={(v) => setForm({ ...form, site_name: v })} />
        <ImageUploader value={form.logo_url} onChange={(url) => setForm({ ...form, logo_url: url })} label="لوگو" />
      </Section>

      {/* Colors & Font */}
      <Section title="رنگ و فونت">
        <div className="grid grid-cols-2 gap-4">
          <ColorField
            label="رنگ اصلی (دکمه‌ها)"
            value={form.primary_color}
            onChange={(v) => setForm({ ...form, primary_color: v })}
          />
          <ColorField
            label="رنگ پس‌زمینه سایت"
            value={form.background_color}
            onChange={(v) => setForm({ ...form, background_color: v })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">فونت سایت</label>
          <select
            value={form.font}
            onChange={(e) => setForm({ ...form, font: e.target.value as any })}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          >
            {FONT_OPTIONS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </Section>

      {/* Homepage text */}
      <Section title="متن صفحه اصلی">
        <Field label="عنوان اصلی" value={form.hero_title} onChange={(v) => setForm({ ...form, hero_title: v })} />
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">توضیح کوتاه</label>
          <textarea
            value={form.hero_subtitle}
            onChange={(e) => setForm({ ...form, hero_subtitle: e.target.value })}
            rows={2}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">متن درباره ما</label>
          <textarea
            value={form.about_text}
            onChange={(e) => setForm({ ...form, about_text: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
      </Section>

      {/* Contact info */}
      <Section title="اطلاعات تماس">
        <Field label="تلفن" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
        <Field label="آدرس" value={form.address} onChange={(v) => setForm({ ...form, address: v })} />
        <Field label="ایمیل" value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" />
      </Section>

      {/* Social links */}
      <Section title="شبکه‌های اجتماعی">
        <Field label="لینک اینستاگرام" value={form.instagram_url} onChange={(v) => setForm({ ...form, instagram_url: v })} />
        <Field label="لینک تلگرام" value={form.telegram_url} onChange={(v) => setForm({ ...form, telegram_url: v })} />
        <Field label="لینک واتساپ" value={form.whatsapp_url} onChange={(v) => setForm({ ...form, whatsapp_url: v })} />
      </Section>

      {error && <p className="text-red-600 text-sm">{error}</p>}
      {saved && <p className="text-green text-sm font-medium">✓ تنظیمات با موفقیت ذخیره شد</p>}

      <button
        type="submit"
        disabled={saving}
        className="bg-brown-dark text-cream-light px-6 py-3 rounded-xl font-semibold hover:bg-green transition-colors disabled:opacity-60"
      >
        {saving ? 'در حال ذخیره...' : 'ذخیره تنظیمات'}
      </button>
    </form>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-cream-light rounded-2xl border border-brown/10 p-5 space-y-4">
      <h2 className="font-bold text-brown-dark">{title}</h2>
      {children}
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
      />
    </div>
  )
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-12 h-12 rounded-lg border border-brown/20 cursor-pointer"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl border border-brown/20 bg-white text-sm"
        />
      </div>
    </div>
  )
}
