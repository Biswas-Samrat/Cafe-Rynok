'use client'

import { useApp } from '@/lib/context'
import type { DesignVariant } from '@/lib/types'
import { Layers, Sparkles, Palette } from 'lucide-react'

const variants: {
  id: DesignVariant
  label: string
  sublabel: string
  icon: React.ReactNode
  activeClass: string
  dotColor: string
}[] = [
  {
    id: 1,
    label: 'Dark Market',
    sublabel: 'Charcoal + Yellow',
    icon: <Layers size={14} />,
    activeClass: 'bg-yellow-400 text-zinc-900',
    dotColor: 'bg-yellow-400',
  },
  {
    id: 2,
    label: 'Elegant Editorial',
    sublabel: 'Cream + Serif',
    icon: <Sparkles size={14} />,
    activeClass: 'bg-stone-800 text-stone-100',
    dotColor: 'bg-stone-600',
  },
  {
    id: 3,
    label: 'Cultural Fusion',
    sublabel: 'Folk + Vibrant',
    icon: <Palette size={14} />,
    activeClass: 'bg-red-600 text-white',
    dotColor: 'bg-red-500',
  },
]

export default function DemoControlBar() {
  const { variant, setVariant } = useApp()

  return (
    <div className="sticky top-0 z-[100] w-full bg-zinc-950 border-b border-zinc-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 mr-2">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-widest whitespace-nowrap">
            Demo Mode
          </span>
          <span className="w-px h-4 bg-zinc-700" />
          <span className="text-xs text-zinc-500 whitespace-nowrap hidden sm:block">
            Switch design concept:
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {variants.map((v) => (
            <button
              key={v.id}
              onClick={() => setVariant(v.id)}
              className={`
                flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                transition-all duration-200 border
                ${
                  variant === v.id
                    ? `${v.activeClass} border-transparent shadow-md scale-[1.03]`
                    : 'bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-zinc-700'
                }
              `}
            >
              <span className={`w-2 h-2 rounded-full shrink-0 ${variant === v.id ? 'bg-current opacity-70' : v.dotColor}`} />
              {v.icon}
              <span>{v.label}</span>
              <span className={`hidden sm:inline opacity-60 font-normal`}>
                — {v.sublabel}
              </span>
            </button>
          ))}
        </div>

        <div className="ml-auto hidden md:flex items-center gap-1 text-xs text-zinc-600">
          <span>Concept {variant}/3 active</span>
        </div>
      </div>
    </div>
  )
}
