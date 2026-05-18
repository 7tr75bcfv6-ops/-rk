import Link from 'next/link'
import { NeonButton } from '@/components/ui/NeonButton'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[var(--bg-primary)]">
      <h1 className="neon-text text-8xl font-extrabold mb-4">404</h1>
      <p className="text-xl text-[var(--text-secondary)] mb-8">页面不存在或已被移除</p>
      <NeonButton href="/" variant="filled">
        返回首页
      </NeonButton>
    </div>
  )
}
