import { supabaseAdmin } from '@/lib/supabase-admin'
import MarkReadButton from '@/components/admin/MarkReadButton'

export const dynamic = 'force-dynamic'

export default async function AdminMessagesPage() {
  const { data: messages } = await supabaseAdmin
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-1">پیام‌ها</h1>
      <p className="text-brown/60 text-sm mb-6">پیام‌های ارسال‌شده از فرم تماس با ما</p>

      <div className="space-y-3">
        {messages?.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-2xl border p-5 ${msg.read ? 'bg-cream-light border-brown/10' : 'bg-gold/10 border-gold/30'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="font-bold text-brown-dark">{msg.name}</h3>
                <p className="text-xs text-brown/50">
                  {msg.phone && `${msg.phone} • `}
                  {msg.email}
                </p>
              </div>
              {!msg.read && <MarkReadButton messageId={msg.id} />}
            </div>
            {msg.subject && <p className="font-medium text-sm text-brown-dark mb-1">{msg.subject}</p>}
            <p className="text-sm text-brown leading-7">{msg.body}</p>
          </div>
        ))}
        {(!messages || messages.length === 0) && (
          <p className="text-center text-brown/50 py-16">پیامی دریافت نشده است.</p>
        )}
      </div>
    </div>
  )
}
