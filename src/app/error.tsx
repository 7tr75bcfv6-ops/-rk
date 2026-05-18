'use client'

import { NeonButton } from '@/components/ui/NeonButton'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[var(--bg-primary)]">
      <h1 className="neon-text text-6xl font-extrabold mb-4">Oops!</h1>
      <p className="text-lg text-[var(--text-secondary)] mb-2">出了一些问题</p>
      <p className="text-sm text-[var(--text-secondary)]/60 mb-8">{error.message || '未知错误'}</p>
      <div className="flex gap-4">
        <NeonButton onClick={reset} variant="filled">重试</NeonButton>
        <NeonButton href="/" variant="outline">返回首页</NeonButton>
      </div>
    </div>
  )
}
