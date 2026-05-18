import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { visuals } from '@/lib/visuals'

export default function Loading() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--bg-primary)]">
      <VisualBackdrop src={visuals.loading} overlay="section" imageClassName="opacity-55" />
      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="relative h-28 w-28">
          <div className="loading-rings absolute inset-0 rounded-full" />
          <div className="absolute inset-6 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(10,14,39,0.58)] backdrop-blur-md" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-[var(--text-secondary)]">
          Loading experience
        </p>
      </div>
    </div>
  )
}
