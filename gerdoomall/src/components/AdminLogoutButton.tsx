'use client'

import { useRouter } from 'next/navigation'

export default function AdminLogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full text-center text-sm py-2 rounded-xl bg-red-900/30 hover:bg-red-900/50 transition-colors"
    >
      خروج
    </button>
  )
}
