'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Music, ChefHat, Users, Calendar } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '@/lib/context'

const events = [
  {
    type: 'Workshop',
    icon: ChefHat,
    title: 'Varenyky Making Workshop',
    titlePt: 'Workshop de Varenyky',
    date: 'Every 2nd Saturday',
    desc: 'Learn to hand-fold authentic Ukrainian dumplings with our team. Take home what you make.',
    tag: 'Show-Cooking',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/30',
  },
  {
    type: 'Music',
    icon: Music,
    title: 'Live Ukrainian Folk Music',
    titlePt: 'Música Folk Ucraniana ao Vivo',
    date: 'Last Saturday of the Month',
    desc: 'Enjoy traditional bandura and sopilka performances while you dine at the market. Community gathering with food and culture.',
    tag: 'Cultural',
    color: 'text-pink-400',
    bg: 'bg-pink-400/10',
    border: 'border-pink-400/30',
  },
  {
    type: 'Community',
    icon: Users,
    title: 'Ukrainian Community Lunch',
    titlePt: 'Almoço Comunitário Ucraniano',
    date: 'Monthly',
    desc: 'A shared table for the Ukrainian diaspora in Coimbra and Portuguese friends. Family-style dishes served together.',
    tag: 'Community',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
    border: 'border-sky-400/30',
  },
  {
    type: 'Demo',
    icon: ChefHat,
    title: 'Borscht Live Demo',
    titlePt: 'Demonstração Ao Vivo de Borscht',
    date: 'Seasonal',
    desc: 'Watch our cooks prepare traditional beet-red borscht from scratch — full explanation in Portuguese and English.',
    tag: 'Show-Cooking',
    color: 'text-red-400',
    bg: 'bg-red-400/10',
    border: 'border-red-400/30',
  },
]

export default function CulturalHappenings() {
  const [active, setActive] = useState(0)
  const { variant } = useApp()

  const bg = variant === 1 ? 'bg-zinc-950' : variant === 2 ? 'bg-stone-50' : 'bg-sky-950'
  const headingText = variant === 1 ? 'text-white' : variant === 2 ? 'text-stone-900' : 'text-white'
  const subText = variant === 1 ? 'text-zinc-400' : variant === 2 ? 'text-stone-500' : 'text-sky-400'
  const cardBg = variant === 1 ? 'bg-zinc-900 border-zinc-800' : variant === 2 ? 'bg-white border-stone-200' : 'bg-sky-900/60 border-sky-800'
  const cardText = variant === 1 ? 'text-white' : variant === 2 ? 'text-stone-900' : 'text-white'
  const cardSub = variant === 1 ? 'text-zinc-400' : variant === 2 ? 'text-stone-500' : 'text-sky-300'
  const btnBg = variant === 1 ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300' : variant === 2 ? 'bg-stone-200 hover:bg-stone-300 text-stone-700' : 'bg-sky-800 hover:bg-sky-700 text-sky-300'
  const eyebrow = variant === 1 ? 'text-yellow-400' : variant === 2 ? 'text-stone-500' : 'text-yellow-400'
  const borderTop = variant === 1 ? 'border-zinc-800' : variant === 2 ? 'border-stone-200' : 'border-sky-900'
  const dateBadge = variant === 1 ? 'bg-zinc-800 text-zinc-400' : variant === 2 ? 'bg-stone-100 text-stone-600' : 'bg-sky-800/60 text-sky-400'

  const prev = () => setActive((a) => (a === 0 ? events.length - 1 : a - 1))
  const next = () => setActive((a) => (a === events.length - 1 ? 0 : a + 1))

  return (
    <section id="events" className={`${bg} py-16 px-4 sm:px-6 border-t ${borderTop}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className={`${eyebrow} text-xs font-bold uppercase tracking-[0.3em] mb-2`}>
              Events & Culture
            </div>
            <h2 className={`${headingText} font-bold text-3xl sm:text-4xl`}>
              Cultural Happenings
            </h2>
            <p className={`${subText} text-sm mt-2 max-w-md`}>
              Live cooking demos, folk music, community lunches and hands-on workshops at Café Rynok.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={prev}
              className={`p-2 rounded-xl transition-colors ${btnBg}`}
              aria-label="Previous event"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className={`p-2 rounded-xl transition-colors ${btnBg}`}
              aria-label="Next event"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
              className={`${cardBg} border rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl ${events[active].bg} border ${events[active].border} flex items-center justify-center shrink-0`}
              >
                {(() => {
                  const Icon = events[active].icon
                  return <Icon size={24} className={events[active].color} />
                })()}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${events[active].bg} ${events[active].color} border ${events[active].border}`}
                  >
                    {events[active].tag}
                  </span>
                  <span className={`flex items-center gap-1 text-xs ${dateBadge} px-2.5 py-1 rounded-full`}>
                    <Calendar size={11} />
                    {events[active].date}
                  </span>
                </div>
                <h3 className={`${cardText} font-bold text-xl sm:text-2xl leading-tight mb-1`}>
                  {events[active].title}
                </h3>
                <p className={`${cardSub} text-sm italic mb-3`}>{events[active].titlePt}</p>
                <p className={`${cardSub} text-sm leading-relaxed max-w-2xl`}>
                  {events[active].desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {events.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`transition-all duration-200 rounded-full h-2 ${
                i === active ? 'w-6 bg-yellow-400' : `w-2 ${variant === 2 ? 'bg-stone-300 hover:bg-stone-400' : 'bg-zinc-700 hover:bg-zinc-500'}`
              }`}
              aria-label={`Go to event ${i + 1}`}
            />
          ))}
        </div>

        {/* All events list */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {events.map((e, i) => {
            const Icon = e.icon
            return (
              <button
                key={e.title}
                onClick={() => setActive(i)}
                className={`${cardBg} border rounded-2xl p-4 text-left hover:border-yellow-400/40 transition-all ${active === i ? 'ring-1 ring-yellow-400/40' : ''}`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon size={14} className={e.color} />
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${e.color}`}>
                    {e.tag}
                  </span>
                </div>
                <h4 className={`${cardText} font-semibold text-sm leading-tight mb-1`}>
                  {e.title}
                </h4>
                <p className={`${cardSub} text-xs`}>{e.date}</p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
