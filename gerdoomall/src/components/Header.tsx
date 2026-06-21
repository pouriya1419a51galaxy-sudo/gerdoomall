'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useCart } from './CartContext'
import type { SiteSettings } from '@/types'

const NAV_LINKS = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/products', label: 'محصولات' },
  { href: '/articles', label: 'مقالات' },
  { href: '/tutorials', label: 'آموزش‌ها' },
  { href: '/about', label: 'درباره ما' },
  { href: '/contact', label: 'تماس با ما' },
]

export default function Header({ settings }: { settings: SiteSettings }) {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream-light/90 backdrop-blur-md border-b border-brown/10">
      <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo — right side in RTL (first in DOM = visually right) */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          {settings.logo_url ? (
            <Image
              src={settings.logo_url}
              alt={settings.site_name}
              width={40}
              height={40}
              className="rounded-full object-cover w-10 h-10"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-green flex items-center justify-center text-cream-light font-bold">
              گ
            </div>
          )}
          <span className="font-bold text-lg text-brown-dark hidden sm:inline">
            {settings.site_name}
          </span>
        </Link>

        {/* Desktop nav — center */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brown hover:text-green transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Cart + mobile menu — left side in RTL (last in DOM = visually left) */}
        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-brown/10 transition-colors"
            aria-label="سبد خرید"
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -top-1 -left-1 bg-gold text-brown-dark text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-brown/10"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="منو"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <nav className="md:hidden border-t border-brown/10 bg-cream-light px-4 py-3 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-brown-dark font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}
