'use client'

import { useApp } from '@/lib/context'
import HeroVariant1 from './HeroVariant1'
import HeroVariant2 from './HeroVariant2'
import HeroVariant3 from './HeroVariant3'

export default function HeroSection() {
  const { variant } = useApp()
  if (variant === 1) return <HeroVariant1 />
  if (variant === 2) return <HeroVariant2 />
  return <HeroVariant3 />
}
