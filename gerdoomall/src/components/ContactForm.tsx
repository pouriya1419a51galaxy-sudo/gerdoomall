'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', body: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('sent')
        setForm({ name: '', phone: '', email: '', subject: '', body: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="bg-green/10 border border-green/30 rounded-2xl p-8 text-center">
        <div className="text-3xl mb-3">✅</div>
        <p className="text-brown-dark font-semibold">پیام شما با موفقیت ارسال شد.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-cream-light rounded-2xl p-6 border border-brown/10 space-y-4">
      <Input label="نام" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
      <Input label="شماره تماس" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
      <Input label="ایمیل" value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" />
      <Input label="موضوع" value={form.subject} onChange={(v) => setForm({ ...form, subject: v })} />
      <div>
        <label className="block text-sm font-medium text-brown-dark mb-1.5">پیام</label>
        <textarea
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          rows={4}
          required
          className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
        />
      </div>
      {status === 'error' && <p className="text-red-600 text-sm">خطا در ارسال پیام، دوباره تلاش کنید.</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full bg-brown-dark text-cream-light py-3 rounded-full font-semibold hover:bg-green transition-colors disabled:opacity-60"
      >
        {status === 'sending' ? 'در حال ارسال...' : 'ارسال پیام'}
      </button>
    </form>
  )
}

function Input({
  label,
  value,
  onChange,
  type = 'text',
  required = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-brown/20 bg-cream-light focus:outline-none focus:border-green"
      />
    </div>
  )
}
