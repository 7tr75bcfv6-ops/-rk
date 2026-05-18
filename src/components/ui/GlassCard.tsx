'use client'

import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hoverEffect?: boolean
  glowColor?: string
}

export function GlassCard({ children, className, hoverEffect = false, glowColor = 'rgba(0, 255, 135, 0.3)' }: GlassCardProps) {
  return (
    <div
      className={cn(
        'glass p-6 transition-all duration-[400ms]',
        hoverEffect && 'hover:-translate-y-2 cursor-pointer',
        className
      )}
      style={hoverEffect ? {
        '--hover-glow': glowColor,
      } as React.CSSProperties : undefined}
      onMouseEnter={(e) => {
        if (!hoverEffect) return
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = glowColor
        el.style.boxShadow = `0 20px 40px rgba(0,0,0,0.2), 0 0 30px ${glowColor}`
        el.style.background = 'rgba(255, 255, 255, 0.15)'
      }}
      onMouseLeave={(e) => {
        if (!hoverEffect) return
        const el = e.currentTarget as HTMLElement
        el.style.borderColor = ''
        el.style.boxShadow = ''
        el.style.background = ''
      }}
    >
      {children}
    </div>
  )
}
