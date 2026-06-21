import { supabasePublic } from '@/lib/supabase-public'
import type { Banner } from '@/types'

export default async function BannerStrip() {
  const now = new Date().toISOString()
  const { data } = await supabasePublic
    .from('banners')
    .select('*')
    .eq('active', true)
    .order('created_at', { ascending: false })

  const activeBanners = ((data as Banner[]) || []).filter((b) => {
    if (b.start_date && b.start_date > now) return false
    if (b.end_date && b.end_date < now) return false
    return true
  })

  if (activeBanners.length === 0) return null

  return (
    <div className="bg-gold/15 border-y border-gold/30">
      {activeBanners.map((banner) => (
        <a
          key={banner.id}
          href={banner.link_url || '/products'}
          className="block max-w-6xl mx-auto px-4 py-3 text-center text-sm md:text-base font-medium text-brown-dark hover:underline"
        >
          🎁 {banner.title} {banner.subtitle && `— ${banner.subtitle}`}
        </a>
      ))}
    </div>
  )
}
