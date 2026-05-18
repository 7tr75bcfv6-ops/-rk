'use client'

import { NeonButton } from '@/components/ui/NeonButton'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { visuals } from '@/lib/visuals'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 bg-[var(--bg-primary)]">
      <VisualBackdrop src={visuals.shaderFrame} overlay="hero" imageClassName="opacity-82" />
      <div className="relative z-10 max-w-xl text-center">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-[var(--text-secondary)]">
          Runtime issue
        </p>
        <h1 className="neon-text mb-4 text-6xl font-extrabold">Oops!</h1>
        <p className="mb-2 text-lg text-[var(--text-secondary)]">出了一些问题</p>
        <p className="mb-8 text-sm text-[var(--text-secondary)]/70">
          {error.message || '未知错误'}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <NeonButton onClick={reset} variant="filled">重试</NeonButton>
          <NeonButton href="/" variant="outline">返回首页</NeonButton>
        </div>
      </div>
    </div>
  )
}
