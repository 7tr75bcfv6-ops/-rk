export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--glass-border)]" />
          <div className="absolute inset-0 rounded-full border-2 border-t-[var(--accent-primary)] animate-spin" />
        </div>
        <p className="text-sm text-[var(--text-secondary)] animate-pulse">Loading...</p>
      </div>
    </div>
  )
}
