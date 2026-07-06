'use client'

import { useApp } from '@/lib/context'
import MenuVariant1 from './MenuVariant1'
import MenuVariant2 from './MenuVariant2'
import MenuVariant3 from './MenuVariant3'

export default function MenuSection() {
  const { variant } = useApp()
  if (variant === 1) return <MenuVariant1 />
  if (variant === 2) return <MenuVariant2 />
  return <MenuVariant3 />
}
