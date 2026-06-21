import { supabasePublic } from './supabase-public'
import type { SiteSettings } from '@/types'

const DEFAULTS: SiteSettings = {
  id: 1,
  site_name: 'گردومال',
  logo_url: null,
  primary_color: '#5C6B3A',
  background_color: '#F5EDD6',
  font: 'vazir',
  hero_title: 'گردومال',
  hero_subtitle: 'خشکبار طبیعی از باغ‌های سرسبز ایران',
  about_text: null,
  phone: null,
  address: null,
  email: null,
  instagram_url: null,
  telegram_url: null,
  whatsapp_url: null,
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const { data, error } = await supabasePublic
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single()

    if (error || !data) return DEFAULTS
    return data as SiteSettings
  } catch {
    return DEFAULTS
  }
}
