'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      if (res.ok) {
        router.push('/admin')
        router.refresh()
      } else {
        const data = await res.json()
        setError(data.error || 'نام کاربری یا رمز عبور اشتباه است.')
      }
    } catch {
      setError('خطا در ارتباط با سرور.')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-brown-dark px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-cream-light rounded-2xl p-8 w-full max-w-sm shadow-2xl"
      >
        <h1 className="text-xl font-bold text-brown-dark mb-1 text-center">پنل مدیریت گردومال</h1>
        <p className="text-brown/60 text-sm text-center mb-6">ورود ادمین</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brown-dark mb-1.5">نام کاربری</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brown/20 focus:outline-none focus:border-green"
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brown-dark mb-1.5">رمز عبور</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brown/20 focus:outline-none focus:border-green"
            />
          </div>
        </div>

        {error && <p className="text-red-600 text-sm mt-3">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-6 bg-brown-dark text-cream-light py-3 rounded-full font-semibold hover:bg-green transition-colors disabled:opacity-60"
        >
          {loading ? 'در حال ورود...' : 'ورود'}
        </button>
      </form>
    </div>
  )
}
