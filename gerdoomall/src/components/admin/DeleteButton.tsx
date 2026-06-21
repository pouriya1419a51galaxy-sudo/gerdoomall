'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function DeleteButton({ endpoint }: { endpoint: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleDelete() {
    setLoading(true)
    await fetch(endpoint, { method: 'DELETE' })
    router.refresh()
    setLoading(false)
    setConfirming(false)
  }

  if (confirming) {
    return (
      <span className="flex items-center gap-1.5 text-xs">
        <button onClick={handleDelete} disabled={loading} className="text-red-600 font-bold">
          {loading ? '...' : 'تأیید حذف'}
        </button>
        <button onClick={() => setConfirming(false)} className="text-brown/50">
          انصراف
        </button>
      </span>
    )
  }

  return (
    <button onClick={() => setConfirming(true)} className="text-red-500 text-xs font-medium">
      حذف
    </button>
  )
}
