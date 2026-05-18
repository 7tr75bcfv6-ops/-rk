'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { GitFork, Link2, Mail, ChevronDown, Sparkles, Play, ArrowUpRight } from 'lucide-react'
import { NeonButton } from '@/components/ui/NeonButton'
import { MagneticButton } from '@/components/animations/MagneticButton'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { visuals } from '@/lib/visuals'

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
      className="relative min-h-screen overflow-hidden"
    >
      <VisualBackdrop
        src={visuals.heroScene}
        priority
        overlay="hero"
        imageClassName="object-[70%_50%] opacity-80"
      />

      <div className="aurora-video-surface z-[1]" />
      <div className="shader-grain z-[2]" />

      {/* 3D Background */}
      <div className="absolute inset-0 z-[3] opacity-90">
        <HeroScene />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[4] bg-[linear-gradient(90deg,rgba(10,14,39,0.94)_0%,rgba(10,14,39,0.78)_38%,rgba(10,14,39,0.2)_68%,rgba(10,14,39,0.72)_100%)]" />

      {/* Content */}
      <div ref={textRef} className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 pb-20 pt-28">
        <div className="max-w-3xl">
          <div className="hero-cta mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(96,239,255,0.22)] bg-[rgba(255,255,255,0.06)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)] shadow-[0_0_30px_rgba(96,239,255,0.08)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Immersive Product Portfolio
          </div>

          <p className="hero-name neon-text text-5xl font-extrabold leading-none md:text-7xl lg:text-8xl">
            Creative Developer
          </p>
          <h1 className="hero-title mt-5 max-w-2xl text-2xl font-semibold leading-tight text-[var(--text-primary)] md:text-4xl">
            把产品想法打磨成高性能、会呼吸的 Web 体验
          </h1>
          <p className="hero-desc mt-6 max-w-xl text-base leading-8 text-[var(--text-secondary)] md:text-lg">
            以 Next.js、Three.js、动画系统和 AI 工具链构建持续迭代的软件作品集。
            这里展示的不只是项目列表，而是每个产品从视觉、交互到工程质量的完整状态。
          </p>

          <div className="hero-cta mt-9 flex flex-wrap gap-4">
            <MagneticButton>
              <NeonButton href="/#projects" variant="filled">
                <ArrowUpRight className="h-4 w-4" />
                查看作品
              </NeonButton>
            </MagneticButton>
            <MagneticButton>
              <NeonButton href="/#contact" variant="outline">
                联系我
              </NeonButton>
            </MagneticButton>
          </div>

          <div className="hero-cta mt-8 grid max-w-xl grid-cols-3 gap-3">
            {[
              ['10+', '产品构想'],
              ['3D', '沉浸交互'],
              ['SSG', '高速交付'],
            ].map(([value, label]) => (
              <div key={label} className="glass rounded-xl px-4 py-3">
                <p className="text-xl font-bold text-[var(--text-primary)]">{value}</p>
                <p className="text-xs text-[var(--text-secondary)]">{label}</p>
              </div>
            ))}
          </div>

          <div className="hero-social mt-10 flex items-center gap-4">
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

        <div className="pointer-events-none absolute bottom-20 right-6 hidden w-[min(32vw,360px)] rounded-2xl border border-[rgba(96,239,255,0.18)] bg-[rgba(10,14,39,0.42)] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.35),0_0_60px_rgba(0,255,135,0.08)] backdrop-blur-xl lg:block">
          <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>Shader preview</span>
            <span className="inline-flex items-center gap-1 text-[var(--accent-primary)]">
              <Play className="h-3 w-3 fill-current" />
              live
            </span>
          </div>
          <div className="relative h-28 overflow-hidden rounded-xl bg-[var(--bg-secondary)]">
            <VisualBackdrop src={visuals.shaderFrame} overlay="soft" imageClassName="opacity-95" />
            <div className="aurora-video-surface opacity-80" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-6 w-6 text-[var(--text-secondary)]" />
      </div>
    </section>
  )
}
