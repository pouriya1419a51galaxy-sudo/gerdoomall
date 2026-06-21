'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUploader from '@/components/ImageUploader'
import type { Banner } from '@/types'

function toDateInputValue(iso: string | null) {
  if (!iso) return ''
  return iso.slice(0, 10)
}

export default function BannerForm({ initial }: { initial?: Banner }) {
  const router = useRouter()
  const [form, setForm] = useState({
    title: initial?.title || '',
    subtitle: initial?.subtitle || '',
    image: initial?.image || null,
    link_url: initial?.link_url || '',
    active: initial?.active ?? true,
    start_date: toDateInputValue(initial?.start_date || null),
    end_date: toDateInputValue(initial?.end_date || null),
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)

    try {
      const res = await fetch(
        initial ? `/api/admin/banners/${initial.id}` : '/api/admin/banners',
        {
          method: initial ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        }
      )
      if (res.ok) {
        router.push('/admin/banners')
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || 'خطا در ذخیره بنر.')
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">عنوان بنر</label>
        <input
          value={form.title}
          required
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">زیرعنوان (اختیاری)</label>
        <input
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">لینک (اختیاری)</label>
        <input
          value={form.link_url}
          placeholder="/products"
          onChange={(e) => setForm({ ...form, link_url: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>

      <ImageUploader value={form.image} onChange={(url) => setForm({ ...form, image: url })} label="تصویر بنر (اختیاری)" />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">تاریخ شروع</label>
          <input
            type="date"
            value={form.start_date}
            onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">تاریخ پایان</label>
          <input
            type="date"
            value={form.end_date}
            onChange={(e) => setForm({ ...form, end_date: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-brown-dark">
        <input
          type="checkbox"
          checked={form.active}
          onChange={(e) => setForm({ ...form, active: e.target.checked })}
        />
        فعال (نمایش در صفحه اصلی)
      </label>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-brown-dark text-cream-light px-6 py-3 rounded-xl font-semibold hover:bg-green transition-colors disabled:opacity-60"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره بنر'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/banners')}
          className="px-6 py-3 rounded-xl font-medium text-brown border border-brown/20"
        >
          انصراف
        </button>
      </div>
    </form>
  )
}
