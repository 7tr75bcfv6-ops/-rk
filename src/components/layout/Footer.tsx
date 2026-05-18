'use client'

import Link from 'next/link'
import { GitFork, Link2, Mail, ArrowUp } from 'lucide-react'

const socialLinks = [
  { href: 'https://github.com', icon: GitFork, label: 'GitHub' },
  { href: 'https://linkedin.com', icon: Link2, label: 'LinkedIn' },
  { href: 'mailto:hello@example.com', icon: Mail, label: 'Email' },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 py-12">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(circle_at_50%_100%,rgba(0,255,135,0.1),transparent_42%)]" />
      {/* Glass separator line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[var(--glass-border)] to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-sm text-[var(--text-secondary)]">
          © {new Date().getFullYear()} RK Studio. Crafted with Next.js and WebGL.
        </p>

        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] hover:shadow-[0_0_15px_rgba(0,255,135,0.2)] transition-all duration-300"
              aria-label={link.label}
            >
              <link.icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all duration-300"
          aria-label="返回顶部"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  )
}
