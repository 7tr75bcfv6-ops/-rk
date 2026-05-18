'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { GitFork, Link2, Mail, ChevronDown } from 'lucide-react'
import { NeonButton } from '@/components/ui/NeonButton'
import { MagneticButton } from '@/components/animations/MagneticButton'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[var(--bg-primary)] flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-[var(--accent-primary)] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
})

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      tl.from('.hero-name', {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      })
      .from('.hero-title', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.6')
      .from('.hero-desc', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.5')
      .from('.hero-cta', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.15,
      }, '-=0.4')
      .from('.hero-social', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.1,
      }, '-=0.3')
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[var(--bg-primary)]/80 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl">
          <p className="hero-name neon-text text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight">
            Your Name
          </p>
          <h1 className="hero-title text-2xl md:text-3xl lg:text-4xl font-semibold text-[var(--text-primary)] mt-4">
            Creative Developer & Product Builder
          </h1>
          <p className="hero-desc text-lg text-[var(--text-secondary)] mt-6 max-w-lg leading-relaxed">
            热爱创造优秀的数字产品，专注于构建高性能、沉浸式的 Web 体验。
            用代码将创意变为现实。
          </p>

          <div className="hero-cta flex flex-wrap gap-4 mt-8">
            <MagneticButton>
              <NeonButton href="/#projects" variant="filled">
                查看作品
              </NeonButton>
            </MagneticButton>
            <MagneticButton>
              <NeonButton href="/#contact" variant="outline">
                联系我
              </NeonButton>
            </MagneticButton>
          </div>

          <div className="hero-social flex items-center gap-4 mt-10">
            {[
              { icon: GitFork, href: 'https://github.com', label: 'GitHub' },
              { icon: Link2, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:hello@example.com', label: 'Email' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:shadow-[0_0_15px_rgba(0,255,135,0.2)] transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-6 h-6 text-[var(--text-secondary)]" />
      </div>
    </section>
  )
}
