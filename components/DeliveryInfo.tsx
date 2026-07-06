'use client'

import { useApp } from '@/lib/context'
import {
  MapPin,
  Truck,
  Snowflake,
  ShoppingBag,
  Clock,
  ExternalLink,
  ThumbsUp,
} from 'lucide-react'

const channels = [
  {
    icon: MapPin,
    title: 'At the Market',
    titlePt: 'No Mercado',
    desc: 'Visit us directly at Coimbra Municipal Market (Mercado Municipal de Coimbra). Fresh items served hot, ready to eat.',
    detail: 'Tue–Sat · 12h–15h',
  },
  {
    icon: ShoppingBag,
    title: 'Market Takeaway',
    titlePt: 'Takeaway no Local',
    desc: 'Order at the stall and take your food to go. Packed in eco-friendly containers. Perfect for market visits.',
    detail: 'Same-day · No minimum',
  },
  {
    icon: Truck,
    title: 'Online Delivery',
    titlePt: 'Entrega Online',
    desc: 'Order fresh or frozen items through our delivery platform. Available across Coimbra and surrounding areas.',
    detail: 'caferynok-delivery.lovable.app',
    link: 'https://caferynok-delivery.lovable.app',
  },
]

const frozenGuide = [
  {
    icon: Snowflake,
    title: 'Storage',
    desc: 'Keep frozen at -18°C. Shelf life: up to 3 months. Do not refreeze once thawed.',
  },
  {
    icon: ThumbsUp,
    title: 'Best Practice',
    desc: 'Thaw overnight in refrigerator before cooking. This preserves texture and flavor.',
  },
  {
    icon: Clock,
    title: 'Cooking from Frozen',
    desc: 'Most items can be cooked directly from frozen. Follow individual item instructions. Add 2–3 min extra cooking time.',
  },
]

function Section1() {
  return (
    <section id="delivery" className="bg-zinc-900 py-16 px-4 sm:px-6 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="text-yellow-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">
            How to Get Your Food
          </div>
          <h2 className="text-white font-bold text-3xl sm:text-4xl">
            Delivery & Distribution
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          {channels.map((c) => (
            <div
              key={c.title}
              className="bg-zinc-800 border border-zinc-700 rounded-2xl p-5 flex flex-col gap-3 hover:border-yellow-400/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                <c.icon size={20} className="text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base">{c.title}</h3>
                <p className="text-zinc-500 text-xs font-medium">{c.titlePt}</p>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed flex-1">{c.desc}</p>
              {c.link ? (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-yellow-400 hover:text-yellow-300 text-xs font-semibold transition-colors"
                >
                  <ExternalLink size={12} />
                  {c.detail}
                </a>
              ) : (
                <span className="text-zinc-500 text-xs font-semibold">{c.detail}</span>
              )}
            </div>
          ))}
        </div>

        {/* Frozen guide */}
        <div className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Snowflake size={18} className="text-sky-400" />
            <h3 className="text-white font-bold text-lg">Frozen Item Handling Guide</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {frozenGuide.map((g) => (
              <div key={g.title} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-400/10 flex items-center justify-center shrink-0 mt-0.5">
                  <g.icon size={15} className="text-sky-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">{g.title}</h4>
                  <p className="text-zinc-400 text-xs leading-relaxed">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Section2() {
  return (
    <section id="delivery" className="bg-stone-100 py-16 px-4 sm:px-6 border-t border-stone-200">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-12 h-px bg-stone-400" />
            <span className="text-stone-500 text-xs font-semibold uppercase tracking-[0.3em]">
              Getting Your Order
            </span>
            <span className="w-12 h-px bg-stone-400" />
          </div>
          <h2 className="font-serif text-stone-900 font-bold text-3xl sm:text-4xl">
            Delivery & Collection
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {channels.map((c) => (
            <div key={c.title} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center mb-4">
                <c.icon size={18} className="text-white" />
              </div>
              <h3 className="font-serif text-stone-900 font-bold text-lg mb-1">{c.title}</h3>
              <p className="text-stone-400 text-xs mb-3 italic">{c.titlePt}</p>
              <p className="text-stone-600 text-sm leading-relaxed mb-4">{c.desc}</p>
              {c.link ? (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-stone-700 hover:text-stone-900 text-xs font-semibold border-b border-stone-400 pb-0.5 w-fit transition-colors"
                >
                  {c.detail} <ExternalLink size={11} />
                </a>
              ) : (
                <span className="text-stone-500 text-xs font-medium">{c.detail}</span>
              )}
            </div>
          ))}
        </div>

        <div className="bg-stone-200/60 border border-stone-300 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Snowflake size={16} className="text-stone-600" />
            <h3 className="font-serif text-stone-800 font-bold text-xl">Frozen Item Guide</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {frozenGuide.map((g) => (
              <div key={g.title}>
                <h4 className="text-stone-800 font-semibold text-sm mb-1">{g.title}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Section3() {
  return (
    <section id="delivery" className="bg-sky-900 py-16 px-4 sm:px-6 border-t border-sky-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/30 text-yellow-400 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
            Logistics
          </div>
          <h2 className="text-white font-bold text-3xl sm:text-4xl">
            Get Your Food
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {channels.map((c) => (
            <div
              key={c.title}
              className="bg-sky-950/60 border border-sky-800 rounded-2xl p-5 flex flex-col gap-3 hover:border-yellow-400/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                <c.icon size={20} className="text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-base">{c.title}</h3>
                <p className="text-sky-500 text-xs">{c.titlePt}</p>
              </div>
              <p className="text-sky-300 text-sm leading-relaxed flex-1">{c.desc}</p>
              {c.link ? (
                <a
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-yellow-400 text-xs font-semibold"
                >
                  <ExternalLink size={12} />
                  {c.detail}
                </a>
              ) : (
                <span className="text-sky-500 text-xs font-semibold">{c.detail}</span>
              )}
            </div>
          ))}
        </div>

        <div className="bg-sky-950/60 border border-sky-800 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Snowflake size={18} className="text-sky-400" />
            <h3 className="text-white font-bold text-lg">Frozen Item Handling</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {frozenGuide.map((g) => (
              <div key={g.title} className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-400/10 flex items-center justify-center shrink-0 mt-0.5">
                  <g.icon size={15} className="text-sky-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">{g.title}</h4>
                  <p className="text-sky-400 text-xs leading-relaxed">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function DeliveryInfo() {
  const { variant } = useApp()
  if (variant === 1) return <Section1 />
  if (variant === 2) return <Section2 />
  return <Section3 />
}
