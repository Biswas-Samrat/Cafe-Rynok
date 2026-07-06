'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function HeroVariant3() {
  return (
    <section
      id="hero"
      className="w-full min-h-[calc(100vh-90px)] flex flex-col lg:flex-row overflow-hidden"
      style={{ backgroundColor: '#f5f0e8' }}
    >
      {/* LEFT — Fidalgo Arched Composition Grid */}
      <div className="w-full lg:w-[55%] px-6 sm:px-10 pt-6 pb-12 lg:pt-8 lg:pb-0 flex items-center justify-center">
        <div className="grid grid-cols-3 gap-4 max-w-2xl w-full items-end">
          {/* First Column: Full Left Crop */}
          <div className="relative aspect-[3/4.8] w-full overflow-hidden rounded-t-full shadow-md bg-stone-200/60">
            <Image
              src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&auto=format&fit=crop&q=60"
              alt="Culinary texture aspect"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Middle Column: Elevated Wide Core Frame */}
          <div className="relative aspect-[3/3.8] w-full overflow-hidden rounded-t-full shadow-xl bg-stone-200/60 transform -translate-y-6">
            <Image
              src="https://plus.unsplash.com/premium_photo-1663858367001-89e5c92d1e0e?w=600&auto=format&fit=crop&q=60"
              alt="Traditional core dish setup"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Third Column: Full Right Crop */}
          <div className="relative aspect-[3/4.8] w-full overflow-hidden rounded-t-full shadow-md bg-stone-200/60">
            <Image
              src="https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&auto=format&fit=crop&q=60"
              alt="Gourmet atmosphere"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* RIGHT — Content Presentation Panel */}
      <div
        className="flex-1 flex flex-col items-start justify-center px-8 sm:px-12 lg:px-16 xl:px-20 pt-6 pb-12 lg:pt-8 lg:pb-16 relative"
        style={{ backgroundColor: '#f5f0e8' }}
      >
        {/* Retro circular brand badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="absolute top-4 right-6 lg:top-6 lg:right-10 w-24 h-24 lg:w-28 lg:h-28"
          aria-hidden="true"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <circle cx="60" cy="60" r="56" stroke="#2c4a7c" strokeWidth="2" fill="none" />
            <circle cx="60" cy="60" r="46" stroke="#2c4a7c" strokeWidth="1" fill="none" />
            <path id="badge-arc" d="M 60,60 m -40,0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
            <text fill="#2c4a7c" fontSize="8" fontWeight="700" letterSpacing="2.5">
              <textPath href="#badge-arc">CAFÉ RYNOK · COIMBRA · 2023 ·</textPath>
            </text>
            <image href="/images/cafe-rynok-logo.png" x="34" y="34" width="52" height="52" />
          </svg>
        </motion.div>

        {/* Eyebrow tag */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center border border-stone-400 text-stone-500 text-[10px] font-semibold uppercase tracking-[0.25em] px-3 py-1.5 rounded-sm mb-6 lg:mb-8"
        >
          Ukrainian Kitchen
        </motion.div>

        {/* Giant bold headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-serif font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.0] tracking-tight text-balance mb-5"
          style={{ color: '#1a2e4a' }}
        >
          CAFÉ<br />RYNOK
        </motion.h1>

        {/* Decorative divider with leaf motif */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-10 h-px bg-stone-400" />
          <svg width="20" height="16" viewBox="0 0 24 18" fill="none" aria-hidden="true">
            <path d="M12 0C8 5 4 7 0 7v4c4 0 8 2 12 7 4-5 8-7 12-7V7c-4 0-8-2-12-7z" fill="#e8c840" />
          </svg>
          <span className="w-10 h-px bg-stone-400" />
        </motion.div>

        {/* Body text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="text-stone-600 text-base leading-relaxed max-w-sm mb-8 lg:mb-10"
        >
          Handcrafted Ukrainian dishes made fresh every morning — borscht, varenyky, holubtsy and more, served at the heart of Coimbra&apos;s Municipal Market.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-4"
        >
          <Link
            href="/menu"
            className="border-2 font-bold px-10 py-3.5 text-sm uppercase tracking-[0.2em] transition-all hover:opacity-80"
            style={{ borderColor: '#1a2e4a', color: '#1a2e4a', backgroundColor: 'transparent' }}
          >
            Our Menu
          </Link>
          <a
            href="https://caferynok-delivery.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold px-8 py-3.5 text-sm uppercase tracking-[0.2em] transition-all hover:opacity-70"
            style={{ color: '#2c4a7c' }}
          >
            Order Online →
          </a>
        </motion.div>

        {/* Hours & location footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 lg:mt-10 text-stone-500 text-xs tracking-wide"
        >
          Tue–Sat · 12h–15h · Mercado Municipal de Coimbra
        </motion.div>

        {/* Soft background texture accent */}
        <div className="absolute bottom-0 right-0 w-64 h-64 pointer-events-none opacity-20">
          <Image src="/images/bh-bg.png" alt="" fill className="object-cover" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}