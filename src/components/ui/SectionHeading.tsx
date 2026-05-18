'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface SectionHeadingProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ title, subtitle, align = 'left', className }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className={cn('mb-12', align === 'center' && 'text-center', className)}>
      <div className={cn('flex items-center gap-4', align === 'center' && 'justify-center')}>
        <div className="w-1 h-10 rounded-full bg-gradient-to-b from-[#00FF87] to-[#60EFFF] shadow-[0_0_10px_rgba(0,255,135,0.5)]" />
        <h2 className="neon-text text-3xl font-bold md:text-4xl lg:text-5xl">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="mt-4 text-[var(--text-secondary)] text-lg max-w-2xl" style={align === 'center' ? { margin: '1rem auto 0' } : {}}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
