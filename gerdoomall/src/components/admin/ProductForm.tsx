'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import MultiImageUploader from '@/components/MultiImageUploader'
import type { Category, Product } from '@/types'

function slugify(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-آ-ی]/g, '')
}

export default function ProductForm({
  categories,
  initial,
}: {
  categories: Category[]
  initial?: Product
}) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: initial?.name || '',
    slug: initial?.slug || '',
    description: initial?.description || '',
    price: initial?.price ?? 0,
    compare_at_price: initial?.compare_at_price ?? undefined,
    weight_grams: initial?.weight_grams ?? undefined,
    category_id: initial?.category_id || '',
    images: initial?.images || [],
    featured: initial?.featured ?? false,
    stock: initial?.stock ?? 100,
    active: initial?.active ?? true,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)

    const payload = { ...form, slug: form.slug || slugify(form.name) }

    try {
      const res = await fetch(
        initial ? `/api/admin/products/${initial.id}` : '/api/admin/products',
        {
          method: initial ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      )
      if (res.ok) {
        router.push('/admin/products')
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || 'خطا در ذخیره محصول.')
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    }
    setSaving(false)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="نام محصول" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field
          label="نامک (Slug) — اختیاری"
          value={form.slug}
          onChange={(v) => setForm({ ...form, slug: v })}
          placeholder="خودکار از نام ساخته می‌شود"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">توضیحات</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Field
          label="قیمت (تومان)"
          type="number"
          value={String(form.price)}
          onChange={(v) => setForm({ ...form, price: Number(v) })}
          required
        />
        <Field
          label="قیمت قبل از تخفیف (اختیاری)"
          type="number"
          value={form.compare_at_price ? String(form.compare_at_price) : ''}
          onChange={(v) => setForm({ ...form, compare_at_price: v ? Number(v) : undefined })}
        />
        <Field
          label="وزن (گرم)"
          type="number"
          value={form.weight_grams ? String(form.weight_grams) : ''}
          onChange={(v) => setForm({ ...form, weight_grams: v ? Number(v) : undefined })}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">دسته‌بندی</label>
        <select
          value={form.category_id}
          onChange={(e) => setForm({ ...form, category_id: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        >
          <option value="">بدون دسته‌بندی</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <MultiImageUploader values={form.images} onChange={(images) => setForm({ ...form, images })} />

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm text-brown-dark">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          />
          محصول ویژه (نمایش در صفحه اصلی)
        </label>
        <label className="flex items-center gap-2 text-sm text-brown-dark">
          <input
            type="checkbox"
            checked={form.active}
            onChange={(e) => setForm({ ...form, active: e.target.checked })}
          />
          فعال (قابل نمایش در فروشگاه)
        </label>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-brown-dark text-cream-light px-6 py-3 rounded-xl font-semibold hover:bg-green transition-colors disabled:opacity-60"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره محصول'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="px-6 py-3 rounded-xl font-medium text-brown border border-brown/20"
        >
          انصراف
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  placeholder = '',
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
      />
    </div>
  )
}
