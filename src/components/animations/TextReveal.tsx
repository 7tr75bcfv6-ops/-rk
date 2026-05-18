'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface TextRevealProps {
  children: string
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p'
  splitBy?: 'word' | 'char'
  className?: string
}

export function TextReveal({ children, as: Tag = 'p', splitBy = 'word', className }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const text = children
    const units = splitBy === 'char' ? text.split('') : text.split(' ')
    const separator = splitBy === 'char' ? '' : ' '

    el.innerHTML = units
      .map((unit) => `<span class="inline-block">${unit}${separator}</span>`)
      .join('')

    const spans = el.querySelectorAll('span')

    const ctx = gsap.context(() => {
      gsap.from(spans, {
        y: 40,
        opacity: 0,
        rotateX: -90,
        duration: 0.6,
        stagger: splitBy === 'char' ? 0.02 : 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [children, splitBy])

  return (
    <Tag ref={ref as React.RefObject<never>} className={className} style={{ perspective: '500px' }}>
      {children}
    </Tag>
  )
}
