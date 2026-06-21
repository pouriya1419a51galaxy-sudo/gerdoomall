'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'

export default function MultiImageUploader({
  values,
  onChange,
  label = 'تصاویر محصول',
}: {
  values: string[]
  onChange: (urls: string[]) => void
  label?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  async function handleFiles(files: FileList) {
    setError('')
    setUploading(true)
    const uploaded: string[] = []

    for (const file of Array.from(files)) {
      const formData = new FormData()
      formData.append('file', file)
      try {
        const res = await fetch('/api/admin/upload', { method: 'POST', body: formData })
        const data = await res.json()
        if (res.ok) uploaded.push(data.url)
        else setError(data.error || 'خطا در آپلود یکی از فایل‌ها.')
      } catch {
        setError('ارتباط با سرور برقرار نشد.')
      }
    }

    onChange([...values, ...uploaded])
    setUploading(false)
  }

  function removeImage(idx: number) {
    onChange(values.filter((_, i) => i !== idx))
  }

  return (
    <div>
      <label className="block text-sm font-medium text-brown-dark mb-1.5">{label}</label>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-3">
        {values.map((url, idx) => (
          <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-brown/15 group">
            <Image src={url} alt={`تصویر ${idx + 1}`} fill className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(idx)}
              className="absolute top-1 left-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ✕
            </button>
          </div>
        ))}

        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            if (e.dataTransfer.files?.length) handleFiles(e.dataTransfer.files)
          }}
          className="aspect-square rounded-lg border-2 border-dashed border-brown/25 hover:border-green cursor-pointer flex items-center justify-center text-brown/40 text-xs text-center p-2 bg-cream-light transition-colors"
        >
          {uploading ? '...' : '+ افزودن عکس'}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files)
        }}
      />

      {error && <p className="text-red-600 text-xs">{error}</p>}
    </div>
  )
}
