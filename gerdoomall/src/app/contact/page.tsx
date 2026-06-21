import { getSiteSettings } from '@/lib/site-settings'
import ContactForm from '@/components/ContactForm'

export default async function ContactPage() {
  const settings = await getSiteSettings()

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">
      <div>
        <h1 className="text-3xl font-bold text-brown-dark mb-6">تماس با ما</h1>
        <div className="space-y-4 text-brown">
          {settings.phone && (
            <ContactRow icon="📞" label="تلفن" value={settings.phone} />
          )}
          {settings.address && (
            <ContactRow icon="📍" label="آدرس" value={settings.address} />
          )}
          {settings.email && (
            <ContactRow icon="✉️" label="ایمیل" value={settings.email} />
          )}
          <div className="flex gap-3 pt-4">
            {settings.instagram_url && (
              <a href={settings.instagram_url} className="text-sm bg-cream-light px-4 py-2 rounded-full border border-brown/10">
                اینستاگرام
              </a>
            )}
            {settings.telegram_url && (
              <a href={settings.telegram_url} className="text-sm bg-cream-light px-4 py-2 rounded-full border border-brown/10">
                تلگرام
              </a>
            )}
            {settings.whatsapp_url && (
              <a href={settings.whatsapp_url} className="text-sm bg-cream-light px-4 py-2 rounded-full border border-brown/10">
                واتساپ
              </a>
            )}
          </div>
        </div>
      </div>
      <ContactForm />
    </div>
  )
}

function ContactRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl">{icon}</span>
      <div>
        <span className="text-xs text-brown/50 block">{label}</span>
        <span className="font-medium text-brown-dark">{value}</span>
      </div>
    </div>
  )
}
