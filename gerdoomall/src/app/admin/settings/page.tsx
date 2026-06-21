import { getSiteSettings } from '@/lib/site-settings'
import SettingsForm from '@/components/admin/SettingsForm'

export const dynamic = 'force-dynamic'

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings()

  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-1">تنظیمات ظاهری</h1>
      <p className="text-brown/60 text-sm mb-6">
        رنگ، فونت، لوگو و اطلاعات تماس سایت را از همین‌جا تغییر دهید — تغییرات بلافاصله روی سایت اعمال می‌شود.
      </p>
      <SettingsForm initial={settings} />
    </div>
  )
}
