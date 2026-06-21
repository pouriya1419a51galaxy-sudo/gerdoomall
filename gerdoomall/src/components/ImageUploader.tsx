'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'

export default function ImageUploader({
  value,
  onChange,
  label = 'تصویر',
}: {
  value: string | null
  onChange: (url: string | null) => void
  label?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFile(file: File) {
    setError('')
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (res.ok) {
        onChange(data.url)
      } else {
        setError(data.error || 'خطا در آپلود.')
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد.')
    }
    setUploading(false)
  }

  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          const file = e.dataTransfer.files?.[0]
          if (file) handleFile(file)
        }}
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer border-2 border-dashed border-brown/25 rounded-xl p-4 text-center hover:border-green transition-colors bg-cream-light"
      >
        {value ? (
          <div className="relative w-full h-40 mx-auto">
            <Image src={value} alt="پیش‌نمایش" fill className="object-contain rounded-lg" />
          </div>
        ) : (
          <div className="py-8 text-brown/50 text-sm">
            {uploading ? 'در حال آپلود...' : '📷 برای آپلود عکس کلیک کنید یا فایل را بکشید و رها کنید'}
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFile(file)
          }}
        />
      </div>
      {value && (
        <button
          type="button"
          onClick={() => onChange(null)}
          className="text-xs text-red-600 mt-2"
        >
          حذف تصویر
        </button>
      )}
      {error && <p className="text-red-600 text-xs mt-2">{error}</p>}
    </div>
  )
}
