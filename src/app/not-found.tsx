import Link from 'next/link'
import { NeonButton } from '@/components/ui/NeonButton'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { visuals } from '@/lib/visuals'

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 bg-[var(--bg-primary)]">
      <VisualBackdrop src={visuals.notFound} overlay="hero" imageClassName="opacity-85" />
      <div className="relative z-10 max-w-xl text-center">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-[var(--text-secondary)]">
          Lost in space
        </p>
        <h1 className="neon-text mb-4 text-7xl font-extrabold md:text-8xl">404</h1>
        <p className="mb-8 text-lg text-[var(--text-secondary)]">页面不存在或已被移除</p>
        <NeonButton href="/" variant="filled">
          返回首页
        </NeonButton>
      </div>
    </div>
  )
}
