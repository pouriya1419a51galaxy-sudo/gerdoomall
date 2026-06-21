'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function MarkReadButton({ messageId }: { messageId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    await fetch(`/api/admin/messages/${messageId}`, { method: 'PUT' })
    router.refresh()
    setLoading(false)
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="text-xs bg-green text-cream-light px-3 py-1.5 rounded-full"
    >
      {loading ? '...' : 'علامت‌گذاری به‌عنوان خوانده‌شده'}
    </button>
  )
}
