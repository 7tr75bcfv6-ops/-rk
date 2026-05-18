'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface NeonButtonProps {
  children: React.ReactNode
  variant?: 'filled' | 'outline' | 'ghost'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
}

export function NeonButton({ children, variant = 'filled', href, onClick, className, type = 'button' }: NeonButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 font-semibold text-sm transition-all duration-[400ms] hover:scale-105'

  const variants = {
    filled: 'bg-gradient-to-r from-[#00FF87] to-[#60EFFF] text-[#0A0E27] shadow-[0_0_20px_rgba(0,255,135,0.4)] hover:shadow-[0_0_40px_rgba(0,255,135,0.6),0_0_80px_rgba(96,239,255,0.3)]',
    outline: 'bg-transparent border-2 border-[#00FF87] text-[#00FF87] hover:bg-[#00FF87] hover:text-[#0A0E27] hover:shadow-[0_0_20px_rgba(0,255,135,0.4)]',
    ghost: 'bg-transparent text-[#E8E8F0] hover:bg-[rgba(255,255,255,0.08)]',
  }

  const classes = cn(baseStyles, variants[variant], className)

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
