export type Category = {
  id: string
  name: string
  slug: string
}

export type Product = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  compare_at_price: number | null
  weight_grams: number | null
  category_id: string | null
  images: string[]
  featured: boolean
  stock: number
  active: boolean
  categories?: Category | null
}

export type Article = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  cover_image: string | null
  published: boolean
  created_at: string
}

export type Tutorial = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string | null
  cover_image: string | null
  published: boolean
  created_at: string
}

export type CartItem = {
  product_id: string
  name: string
  price: number
  image: string | null
  quantity: number
}

export type Order = {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_address: string
  items: CartItem[]
  total: number
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  payment_authority: string | null
  payment_ref_id: string | null
  created_at: string
}

export type Banner = {
  id: string
  title: string
  subtitle: string | null
  image: string | null
  link_url: string | null
  active: boolean
  start_date: string | null
  end_date: string | null
}

export type SiteSettings = {
  id: number
  site_name: string
  logo_url: string | null
  primary_color: string
  background_color: string
  font: 'vazir' | 'sahel' | 'iransans'
  hero_title: string
  hero_subtitle: string
  about_text: string | null
  phone: string | null
  address: string | null
  email: string | null
  instagram_url: string | null
  telegram_url: string | null
  whatsapp_url: string | null
}
