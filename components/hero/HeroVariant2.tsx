'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Clock, MapPin, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function HeroVariant2() {
  return (
    <section
      id="hero"
      className="w-full min-h-[calc(100vh-90px)] relative flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#fdfbf8' }}
    >
      {/* Bh.png as full-section background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bh-bg.png"
          alt=""
          fill
          className="object-cover object-center opacity-80"
          priority
          aria-hidden="true"
        />
      </div>

      {/* Subtle warm overlay to ensure text readability */}
      <div className="absolute inset-0 z-[1] bg-white/10" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-16 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-12 h-px bg-stone-400" />
          <span className="text-stone-500 text-xs font-semibold uppercase tracking-[0.3em]">
            Coimbra · Portugal
          </span>
          <span className="w-12 h-px bg-stone-400" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-stone-900 text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.95] tracking-tight text-balance mb-4"
        >
          Café
          <br />
          <span className="italic text-stone-600">Rynok</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-3 my-6"
        >
          <span className="w-8 h-px bg-stone-400" />
          <span className="text-stone-500 text-sm font-medium tracking-wide">
            Authentic Ukrainian Kitchen
          </span>
          <span className="w-8 h-px bg-stone-400" />
        </motion.div>

        {/* Dish image with soft shadow — floats above the illustrated background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.9 }}
          className="relative w-full max-w-2xl aspect-[16/7] rounded-3xl overflow-hidden shadow-2xl my-8"
        >
          <Image
            src="/images/hero-light.png"
            alt="Signature Ukrainian varenyky dish"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/25 to-transparent" />

          {/* Floating info tags on image */}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              <Clock size={11} />
              Tue–Sat 12h–15h
            </div>
            <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
              <MapPin size={11} />
              Coimbra Municipal Market
            </div>
          </div>
          <div className="absolute top-4 right-4">
            <div className="bg-stone-900/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
              Borscht &amp; Rye Bread
            </div>
          </div>
        </motion.div>

        {/* Tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {['Varenyky', 'Holubtsy', 'Deruny', 'Mlyntsy', 'Syrnyky', 'Medivnyk', 'Borscht'].map(
            (tag) => (
              <span
                key={tag}
                className="text-stone-500 text-sm border border-stone-300 bg-white/60 px-3 py-1 rounded-full hover:border-stone-600 hover:text-stone-700 transition-colors cursor-default backdrop-blur-sm"
              >
                {tag}
              </span>
            )
          )}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link
            href="/menu"
            className="flex items-center gap-2 bg-stone-900 hover:bg-stone-700 text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-all hover:shadow-lg"
          >
            Explore Menu
            <ArrowRight size={15} />
          </Link>
          <a
            href="https://caferynok-delivery.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border-2 border-stone-300 hover:border-stone-600 text-stone-700 font-semibold px-8 py-3.5 rounded-full text-sm transition-all bg-white/60 backdrop-blur-sm"
          >
            Order for Delivery
          </a>
        </motion.div>

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 text-stone-400 text-xs font-medium"
        >
          Handcrafted daily by Ukrainian women at Mercado Municipal de Coimbra
        </motion.p>
      </div>
    </section>
  )
}
