import { cn } from '@/lib/utils'

interface TagBadgeProps {
  label: string
  color?: 'green' | 'cyan' | 'purple' | 'pink'
  className?: string
}

const colorMap = {
  green: 'border-[rgba(0,255,135,0.3)] text-[#00FF87] hover:shadow-[0_0_12px_rgba(0,255,135,0.3)]',
  cyan: 'border-[rgba(96,239,255,0.3)] text-[#60EFFF] hover:shadow-[0_0_12px_rgba(96,239,255,0.3)]',
  purple: 'border-[rgba(123,47,190,0.3)] text-[#B57EDC] hover:shadow-[0_0_12px_rgba(123,47,190,0.3)]',
  pink: 'border-[rgba(255,107,157,0.3)] text-[#FF6B9D] hover:shadow-[0_0_12px_rgba(255,107,157,0.3)]',
}

export function TagBadge({ label, color = 'green', className }: TagBadgeProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-full border px-3 py-1 text-xs font-mono font-medium transition-shadow duration-300',
        colorMap[color],
        className
      )}
    >
      {label}
    </span>
  )
}
