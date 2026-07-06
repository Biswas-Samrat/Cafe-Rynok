'use client'

import { useApp } from '@/lib/context'
import { ShoppingCart, Clock, MapPin, ExternalLink, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Delivery', href: '/delivery' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
]

function Header1() {
  const { cartCount, setCartOpen } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <header className="w-full bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800 sticky top-[41px] z-50">
      {/* Delivery banner */}
      <div className="bg-yellow-400 text-zinc-900 text-center py-1.5 text-xs font-semibold tracking-wide flex items-center justify-center gap-2">
        <ExternalLink size={12} />
        Order delivery at{' '}
        <a
          href="https://caferynok-delivery.lovable.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:opacity-75 transition-opacity"
        >
          caferynok-delivery.lovable.app
        </a>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="#hero" className="flex items-center gap-3 shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-yellow-400">
            <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok logo" fill className="object-contain" />
          </div>
          <div>
            <div className="text-white font-bold text-lg leading-tight tracking-tight">
              Café Rynok
            </div>
            <div className="text-yellow-400 text-[10px] uppercase tracking-widest leading-none">
              Ukrainian Kitchen
            </div>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-zinc-300 hover:text-yellow-400 text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end text-right">
            <div className="flex items-center gap-1 text-zinc-400 text-xs">
              <Clock size={11} />
              <span>Tue–Sat 12h–15h</span>
            </div>
            <div className="flex items-center gap-1 text-zinc-500 text-xs">
              <MapPin size={11} />
              <span>Mercado Municipal, Coimbra</span>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-zinc-900 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2 text-zinc-300"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hidden bg-zinc-900 border-t border-zinc-800 px-4 py-3 flex flex-col gap-3">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-zinc-300 hover:text-yellow-400 text-sm font-medium py-1 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

function Header2() {
  const { cartCount, setCartOpen } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <header className="w-full bg-stone-50/95 backdrop-blur-md border-b border-stone-200 sticky top-[41px] z-50">
      <div className="bg-stone-800 text-stone-100 text-center py-1.5 text-xs font-medium flex items-center justify-center gap-2">
        <ExternalLink size={12} />
        Order online:{' '}
        <a
          href="https://caferynok-delivery.lovable.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          caferynok-delivery.lovable.app
        </a>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link href="#hero" className="flex items-center gap-3 shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-stone-300">
            <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok logo" fill className="object-contain" />
          </div>
          <div>
            <div className="text-stone-900 font-serif font-bold text-xl leading-tight">
              Café Rynok
            </div>
            <div className="text-stone-500 text-[10px] uppercase tracking-widest leading-none font-sans">
              Coimbra · Ukrainian Kitchen
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-stone-600 hover:text-stone-900 text-sm font-medium transition-colors border-b border-transparent hover:border-stone-400 pb-0.5"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end text-right">
            <div className="flex items-center gap-1 text-stone-500 text-xs">
              <Clock size={11} />
              <span>Tue–Sat 12h–15h</span>
            </div>
            <div className="flex items-center gap-1 text-stone-400 text-xs">
              <MapPin size={11} />
              <span>Mercado Municipal, Coimbra</span>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 rounded-full border border-stone-300 hover:bg-stone-100 text-stone-700 transition-colors"
            aria-label="Open cart"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-stone-800 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2 text-stone-600"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hidden bg-stone-50 border-t border-stone-200 px-4 py-3 flex flex-col gap-3">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-stone-600 hover:text-stone-900 text-sm font-medium py-1 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

function Header3() {
  const { cartCount, setCartOpen } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <header className="w-full sticky top-[41px] z-50" style={{ backgroundColor: '#f5f0e8', borderBottom: '1px solid #ddd5c4' }}>
      <div className="text-center py-1.5 text-xs font-medium flex items-center justify-center gap-2" style={{ backgroundColor: '#1a2e4a', color: '#f5f0e8' }}>
        <ExternalLink size={12} />
        Delivery online:{' '}
        <a
          href="https://caferynok-delivery.lovable.app"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          caferynok-delivery.lovable.app
        </a>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2" style={{ borderColor: '#2c4a7c' }}>
            <Image src="/images/cafe-rynok-logo.png" alt="Café Rynok logo" fill className="object-contain" />
          </div>
          <div>
            <div className="font-bold text-lg leading-tight" style={{ color: '#1a2e4a' }}>
              Café Rynok
            </div>
            <div className="text-[10px] uppercase tracking-widest leading-none" style={{ color: '#6b7c93' }}>
              Ukrainian Kitchen
            </div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="text-sm font-semibold transition-colors uppercase tracking-wide text-[11px] hover:opacity-60"
              style={{ color: '#1a2e4a' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end">
            <div className="flex items-center gap-1 text-xs" style={{ color: '#2c4a7c' }}>
              <Clock size={11} />
              <span>Tue–Sat 12h–15h</span>
            </div>
            <div className="flex items-center gap-1 text-xs" style={{ color: '#6b7c93' }}>
              <MapPin size={11} />
              <span>Mercado Municipal, Coimbra</span>
            </div>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 rounded-full border-2 transition-colors hover:opacity-80"
            style={{ borderColor: '#1a2e4a', color: '#1a2e4a', backgroundColor: 'transparent' }}
            aria-label="Open cart"
          >
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1a2e4a' }}>
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="md:hidden p-2"
            style={{ color: '#1a2e4a' }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="md:hidden border-t px-4 py-3 flex flex-col gap-3" style={{ backgroundColor: '#f5f0e8', borderColor: '#ddd5c4' }}>
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold py-1 transition-colors hover:opacity-60"
              style={{ color: '#1a2e4a' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}

export default function Header() {
  const { variant } = useApp()
  if (variant === 1) return <Header1 />
  if (variant === 2) return <Header2 />
  return <Header3 />
}
