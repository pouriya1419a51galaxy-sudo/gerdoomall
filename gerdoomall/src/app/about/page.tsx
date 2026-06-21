import { getSiteSettings } from '@/lib/site-settings'

export default async function AboutPage() {
  const settings = await getSiteSettings()

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-brown-dark mb-6 text-center">درباره ما</h1>
      <div className="bg-cream-light rounded-2xl p-8 border border-brown/10">
        <p className="text-brown leading-8 whitespace-pre-line">
          {settings.about_text ||
            `${settings.site_name} با هدف عرضه‌ی بهترین گردو، عسل و خشکبار طبیعی ایران فعالیت می‌کند. محصولات ما مستقیم از باغ‌داران و زنبورداران محلی تهیه می‌شود تا کیفیت و طعم اصیل به دست شما برسد.`}
        </p>
      </div>
    </div>
  )
}
