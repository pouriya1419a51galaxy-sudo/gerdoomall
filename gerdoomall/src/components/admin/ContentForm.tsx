'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ImageUploader from '@/components/ImageUploader'
import type { Article, Tutorial } from '@/types'

function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-آ-ی]/g, '')
}

export default function ContentForm({
  kind,
  initial,
}: {
  kind: 'articles' | 'tutorials'
  initial?: Article | Tutorial
}) {
  const router = useRouter()
  const [form, setForm] = useState({
    title: initial?.title || '',
    slug: initial?.slug || '',
    excerpt: initial?.excerpt || '',
    content: initial?.content || '',
    cover_image: initial?.cover_image || null,
    published: initial?.published ?? true,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const labels =
    kind === 'articles'
      ? { title: 'مقاله', backUrl: '/admin/articles' }
      : { title: 'آموزش', backUrl: '/admin/tutorials' }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)

    const payload = { ...form, slug: form.slug || slugify(form.title) }
    const endpoint = initial
      ? `/api/admin/${kind}/${initial.id}`
      : `/api/admin/${kind}`

    try {
      const res = await fetch(endpoint, {
        method: initial ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        router.push(labels.backUrl)
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || `خطا در ذخیره ${labels.title}.`)
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">عنوان</label>
          <input
            value={form.title}
            required
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brown-dark mb-1.5">نامک (اختیاری)</label>
          <input
            value={form.slug}
            placeholder="خودکار از عنوان ساخته می‌شود"
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">خلاصه (نمایش در لیست)</label>
        <textarea
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">متن کامل</label>
        <textarea
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows={10}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>

      <ImageUploader
        value={form.cover_image}
        onChange={(url) => setForm({ ...form, cover_image: url })}
        label="تصویر کاور"
      />

      <label className="flex items-center gap-2 text-sm text-brown-dark">
        <input
          type="checkbox"
          checked={form.published}
          onChange={(e) => setForm({ ...form, published: e.target.checked })}
        />
        منتشر شده (قابل نمایش در سایت)
      </label>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-brown-dark text-cream-light px-6 py-3 rounded-xl font-semibold hover:bg-green transition-colors disabled:opacity-60"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره'}
        </button>
        <button
          type="button"
          onClick={() => router.push(labels.backUrl)}
          className="px-6 py-3 rounded-xl font-medium text-brown border border-brown/20"
        >
          انصراف
        </button>
      </div>
    </form>
  )
}
