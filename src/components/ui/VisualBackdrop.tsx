import Image from 'next/image'
import { cn } from '@/lib/utils'

interface VisualBackdropProps {
  src: string
  alt?: string
  className?: string
  imageClassName?: string
  priority?: boolean
  overlay?: 'hero' | 'section' | 'soft'
}

export function VisualBackdrop({
  src,
  alt = '',
  className,
  imageClassName,
  priority = false,
  overlay = 'section',
}: VisualBackdropProps) {
  const overlayClass = {
    hero: 'bg-[radial-gradient(circle_at_72%_32%,rgba(0,255,135,0.12),transparent_30%),linear-gradient(90deg,rgba(10,14,39,0.95)_0%,rgba(10,14,39,0.72)_38%,rgba(10,14,39,0.34)_70%,rgba(10,14,39,0.76)_100%)]',
    section: 'bg-[linear-gradient(180deg,rgba(10,14,39,0.86),rgba(10,14,39,0.62)_45%,rgba(10,14,39,0.9))]',
    soft: 'bg-[linear-gradient(180deg,rgba(10,14,39,0.52),rgba(10,14,39,0.76))]',
  }[overlay]

  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className={cn('object-cover opacity-75', imageClassName)}
      />
      <div className={cn('absolute inset-0', overlayClass)} />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--bg-primary)] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
    </div>
  )
}

