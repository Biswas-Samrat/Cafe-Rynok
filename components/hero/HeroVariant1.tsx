// 'use client'

// import Image from 'next/image'
// import Link from 'next/link'
// import { motion } from 'framer-motion'
// import { ChevronLeft, ChevronRight, ArrowDown, MapPin } from 'lucide-react'

// function InstagramIcon() {
//   return (
//     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//       <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
//     </svg>
//   )
// }

// function FacebookIcon() {
//   return (
//     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//       <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
//     </svg>
//   )
// }

// const slides = [
//   { src: '/images/hero-dark.png', alt: 'Ukrainian borscht in dark ceramic bowl' },
//   { src: '/images/holubtsy.png', alt: 'Holubtsy stuffed cabbage rolls' },
//   { src: '/images/varenyky-potato.png', alt: 'Varenyky potato dumplings' },
// ]

// export default function HeroVariant1() {
//   return (
//     <section
//       id="hero"
//       className="w-full min-h-[calc(100vh-90px)] relative flex items-center justify-center overflow-hidden bg-zinc-950"
//     >
//       {/* Full-bleed background photo */}
//       <div className="absolute inset-0">
//         <Image
//           src="/images/hero-dark.png"
//           alt="Ukrainian borscht — signature dish"
//           fill
//           className="object-cover object-center"
//           priority
//         />
//         {/* Dark overlay — matches Tastyc's tonal dark treatment */}
//         <div className="absolute inset-0 bg-zinc-950/60" />
//         {/* Extra bottom tint for readability */}
//         <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/30" />
//       </div>

//       {/* Left social sidebar */}
//       <div className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-0 hidden lg:flex">
//         <div className="h-16 w-px bg-zinc-600" />
//         <div className="flex flex-col items-center gap-4 py-4 px-2">
//           {[
//             { label: 'YT', href: 'https://youtube.com' },
//             { label: 'IG', href: 'https://instagram.com' },
//             { label: 'FB', href: 'https://facebook.com' },
//           ].map((s) => (
//             <a
//               key={s.label}
//               href={s.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-zinc-500 hover:text-white text-[10px] font-bold uppercase tracking-[0.15em] transition-colors"
//               style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
//             >
//               {s.label}
//             </a>
//           ))}
//         </div>
//         <div className="h-16 w-px bg-zinc-600" />
//       </div>

//       {/* Slide prev/next arrows */}
//       <button
//         className="absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-zinc-600 hover:border-white text-zinc-400 hover:text-white flex items-center justify-center transition-all"
//         aria-label="Previous slide"
//       >
//         <ChevronLeft size={18} />
//       </button>
//       <button
//         className="absolute right-8 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-zinc-600 hover:border-white text-zinc-400 hover:text-white flex items-center justify-center transition-all"
//         aria-label="Next slide"
//       >
//         <ChevronRight size={18} />
//       </button>

//       {/* Right utility icons */}
//       <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex-col gap-3 hidden lg:flex pr-1">
//         {[InstagramIcon, FacebookIcon].map((Icon, i) => (
//           <div key={i} className="w-9 h-9 bg-zinc-900/80 border border-zinc-700 rounded flex items-center justify-center text-zinc-400">
//             <Icon />
//           </div>
//         ))}
//         <div className="w-9 h-9 bg-zinc-900/80 border border-zinc-700 rounded flex items-center justify-center text-zinc-400">
//           <MapPin size={12} />
//         </div>
//       </div>

//       {/* Center content */}
//       <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
//         {/* Gold spaced uppercase label */}
//         <motion.p
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em] mb-6"
//         >
//           Traditional Ukrainian Taste
//         </motion.p>

//         {/* Giant serif headline */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.35, duration: 0.8 }}
//           className="text-white font-serif font-bold text-5xl sm:text-7xl lg:text-8xl leading-[1.0] tracking-tight text-balance mb-4"
//         >
//           Café Rynok
//         </motion.h1>

//         {/* Decorative divider */}
//         <motion.div
//           initial={{ opacity: 0, scaleX: 0 }}
//           animate={{ opacity: 1, scaleX: 1 }}
//           transition={{ delay: 0.6 }}
//           className="flex items-center gap-3 my-5"
//         >
//           <span className="w-14 h-px bg-zinc-500" />
//           <svg width="18" height="14" viewBox="0 0 24 18" fill="none" aria-hidden="true">
//             <path d="M12 0C8 5 4 7 0 7v4c4 0 8 2 12 7 4-5 8-7 12-7V7c-4 0-8-2-12-7z" fill="#facc15" opacity="0.7"/>
//           </svg>
//           <span className="w-14 h-px bg-zinc-500" />
//         </motion.div>

//         {/* Subtitle */}
//         <motion.p
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.7 }}
//           className="text-zinc-300 text-base leading-relaxed max-w-lg mb-10"
//         >
//           Home-cooked Ukrainian dishes handcrafted daily at Coimbra&apos;s Municipal Market — varenyky, borscht, holubtsy, and more.
//         </motion.p>

//         {/* CTA pair */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.85 }}
//           className="flex flex-wrap justify-center gap-4"
//         >
//           <Link
//             href="/menu"
//             className="border border-white/70 hover:bg-white hover:text-zinc-900 text-white font-bold px-10 py-3.5 text-sm uppercase tracking-widest transition-all"
//           >
//             View Menu
//           </Link>
//           <a
//             href="https://caferynok-delivery.lovable.app"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-zinc-300 hover:text-white font-semibold px-8 py-3.5 text-sm uppercase tracking-widest transition-colors"
//           >
//             Order Delivery
//           </a>
//         </motion.div>
//       </div>

//       {/* Spinning "EXPLORE MENU" circular badge at bottom center */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 1.1 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
//       >
//         <div className="relative w-20 h-20">
//           {/* Rotating text ring */}
//           <motion.svg
//             className="absolute inset-0 w-full h-full text-zinc-400"
//             viewBox="0 0 80 80"
//             animate={{ rotate: 360 }}
//             transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
//             aria-hidden="true"
//           >
//             <defs>
//               <path id="circle-text-path" d="M 40,40 m -27,0 a 27,27 0 1,1 54,0 a 27,27 0 1,1 -54,0" />
//             </defs>
//             <text fill="currentColor" fontSize="7.5" fontWeight="600" letterSpacing="2" textAnchor="start" fontFamily="inherit">
//               <textPath href="#circle-text-path">EXPLORE MENU · EXPLORE MENU ·</textPath>
//             </text>
//           </motion.svg>
//           {/* Center arrow pill */}
//           <div className="absolute inset-0 flex items-center justify-center">
//             <div className="w-10 h-10 bg-zinc-900/80 border border-zinc-600 rounded-full flex items-center justify-center">
//               <ArrowDown size={14} className="text-yellow-400" />
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Bottom dark teal wave — matching Tastyc */}
//       <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none pointer-events-none">
//         <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
//           <path d="M0 60 C360 20 1080 20 1440 60 L1440 60 L0 60Z" fill="#09090b"/>
//         </svg>
//       </div>
//     </section>
//   )
// }


'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowDown, MapPin } from 'lucide-react'
import { useState } from 'react'

function InstagramIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

const slides = [
  { src: '/images/hero-dark.png', alt: 'Ukrainian borscht in dark ceramic bowl' },
  { src: '/images/holubtsy.png', alt: 'Holubtsy stuffed cabbage rolls' },
  { src: '/images/varenyky-potato.png', alt: 'Varenyky potato dumplings' },
]

export default function HeroVariant1() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section
      id="hero"
      className="w-full min-h-[calc(100vh-90px)] relative flex items-center justify-center overflow-hidden bg-zinc-950"
    >
      {/* Full-bleed background photo slider container */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.7 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentSlide].src}
              alt={slides[currentSlide].alt}
              fill
              className="object-cover object-center"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Dark overlay — matches Tastyc's tonal dark treatment */}
        <div className="absolute inset-0 bg-zinc-950/60" />
        {/* Extra bottom tint for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/30" />
      </div>

      {/* Left social sidebar */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-0 hidden lg:flex">
        <div className="h-16 w-px bg-zinc-600" />
        <div className="flex flex-col items-center gap-4 py-4 px-2">
          {[
            { label: 'YT', href: 'https://youtube.com' },
            { label: 'IG', href: 'https://instagram.com' },
            { label: 'FB', href: 'https://facebook.com' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-white text-[10px] font-bold uppercase tracking-[0.15em] transition-colors"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              {s.label}
            </a>
          ))}
        </div>
        <div className="h-16 w-px bg-zinc-600" />
      </div>

      {/* Slide prev/next arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-8 lg:left-20 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-zinc-600 hover:border-white text-zinc-400 hover:text-white flex items-center justify-center transition-all bg-zinc-900/40 backdrop-blur-xs cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-8 lg:right-20 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-zinc-600 hover:border-white text-zinc-400 hover:text-white flex items-center justify-center transition-all bg-zinc-900/40 backdrop-blur-xs cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight size={18} />
      </button>

      {/* Right utility icons */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3 hidden lg:flex">
        {[InstagramIcon, FacebookIcon].map((Icon, i) => (
          <div key={i} className="w-9 h-9 bg-zinc-900/80 border border-zinc-700 rounded flex items-center justify-center text-zinc-400">
            <Icon />
          </div>
        ))}
        <div className="w-9 h-9 bg-zinc-900/80 border border-zinc-700 rounded flex items-center justify-center text-zinc-400">
          <MapPin size={12} />
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Gold spaced uppercase label */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-yellow-400 text-xs font-bold uppercase tracking-[0.4em] mb-6"
        >
          Traditional Ukrainian Taste
        </motion.p>

        {/* Giant serif headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="text-white font-serif font-bold text-5xl sm:text-7xl lg:text-8xl leading-[1.0] tracking-tight text-balance mb-4"
        >
          Café Rynok
        </motion.h1>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-3 my-5"
        >
          <span className="w-14 h-px bg-zinc-500" />
          <svg width="18" height="14" viewBox="0 0 24 18" fill="none" aria-hidden="true">
            <path d="M12 0C8 5 4 7 0 7v4c4 0 8 2 12 7 4-5 8-7 12-7V7c-4 0-8-2-12-7z" fill="#facc15" opacity="0.7" />
          </svg>
          <span className="w-14 h-px bg-zinc-500" />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-zinc-300 text-base leading-relaxed max-w-lg mb-10"
        >
          Home-cooked Ukrainian dishes handcrafted daily at Coimbra&apos;s Municipal Market — varenyky, borscht, holubtsy, and more.
        </motion.p>

        {/* CTA pair with maximized horizontal separation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap justify-center gap-y-6 gap-x-16 items-center w-full"
        >
          <Link
            href="/menu"
            className="border border-white/70 hover:bg-white hover:text-zinc-900 text-white font-bold px-10 py-3.5 text-sm uppercase tracking-widest transition-all min-w-[180px]"
          >
            View Menu
          </Link>
          <a
            href="https://caferynok-delivery.lovable.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-300 hover:text-white font-semibold px-8 py-3.5 text-sm uppercase tracking-widest transition-colors min-w-[180px]"
          >
            Order Delivery
          </a>
        </motion.div>
      </div>

      {/* Spinning "EXPLORE MENU" circular badge at bottom center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <div className="relative w-20 h-20">
          {/* Rotating text ring */}
          <motion.svg
            className="absolute inset-0 w-full h-full text-zinc-400"
            viewBox="0 0 80 80"
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <defs>
              <path id="circle-text-path" d="M 40,40 m -27,0 a 27,27 0 1,1 54,0 a 27,27 0 1,1 -54,0" />
            </defs>
            <text fill="currentColor" fontSize="7.5" fontWeight="600" letterSpacing="2" textAnchor="start" fontFamily="inherit">
              <textPath href="#circle-text-path">EXPLORE MENU · EXPLORE MENU ·</textPath>
            </text>
          </motion.svg>
          {/* Center arrow pill */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-zinc-900/80 border border-zinc-600 rounded-full flex items-center justify-center">
              <ArrowDown size={14} className="text-yellow-400" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom dark teal wave — matching Tastyc */}
      <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60 C360 20 1080 20 1440 60 L1440 60 L0 60Z" fill="#09090b" />
        </svg>
      </div>
    </section>
  )
}