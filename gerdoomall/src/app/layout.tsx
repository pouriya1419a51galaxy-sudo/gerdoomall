import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/components/CartContext'
import { getSiteSettings } from '@/lib/site-settings'

export const runtime = 'edge'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  return {
    title: settings.site_name,
    description: settings.hero_subtitle,
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await getSiteSettings()

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/sahel-font@v3.4.0/dist/font-face.css"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/iran-sans@v5.0.1/dist/font-face.css"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --site-bg: ${settings.background_color};
            --site-primary: ${settings.primary_color};
          }
          body {
            font-family: ${
              settings.font === 'sahel'
                ? "'Sahel', sans-serif"
                : settings.font === 'iransans'
                ? "'IRANSans', sans-serif"
                : "'Vazirmatn', sans-serif"
            };
          }
        `}</style>
      </head>
      <body className="min-h-screen flex flex-col text-brown-dark">
        <CartProvider>
          <Header settings={settings} />
          <main className="flex-1">{children}</main>
          <Footer settings={settings} />
        </CartProvider>
      </body>
    </html>
  )
}
