'use client'

import { useState, type FormEvent } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { NeonButton } from '@/components/ui/NeonButton'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { visuals } from '@/lib/visuals'
import { Send, GitFork, Link2, Mail, MapPin } from 'lucide-react'

export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // TODO: integrate with email service (e.g., Resend, SendGrid)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormState({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28">
      <VisualBackdrop src={visuals.contactBackground} overlay="soft" imageClassName="object-[55%_48%] opacity-86" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_70%,rgba(0,255,135,0.12),transparent_24%)]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          title="联系我"
          subtitle="有产品想法、外包项目或技术交流，直接把上下文发过来"
        />

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Contact Form */}
          <ScrollReveal direction="left">
            <GlassCard className="!p-6 md:!p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">
                    姓名
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:shadow-[0_0_15px_rgba(0,255,135,0.15)] transition-all duration-300"
                    placeholder="你的名字"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">
                    邮箱
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:shadow-[0_0_15px_rgba(0,255,135,0.15)] transition-all duration-300"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2 text-[var(--text-secondary)]">
                    消息
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[var(--glass-border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:outline-none focus:border-[var(--accent-primary)] focus:shadow-[0_0_15px_rgba(0,255,135,0.15)] transition-all duration-300 resize-none"
                    placeholder="说说你的想法..."
                  />
                </div>
                <NeonButton type="submit" variant="filled" className="w-full">
                  <Send className="w-4 h-4" />
                  {submitted ? '已发送 ✓' : '发送消息'}
                </NeonButton>
              </form>
            </GlassCard>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal direction="right">
            <div className="space-y-8">
              <div className="glass p-7">
                <h3 className="mb-4 text-2xl font-semibold">让我们建立联系</h3>
                <p className="leading-8 text-[var(--text-secondary)]">
                  无论是项目合作、技术交流还是只是打个招呼，我都很乐意收到你的消息。
                  通常会在 24 小时内回复。
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[rgba(255,255,255,0.05)] p-4">
                    <p className="text-2xl font-bold text-[var(--accent-primary)]">24h</p>
                    <p className="text-xs text-[var(--text-secondary)]">平均回复</p>
                  </div>
                  <div className="rounded-xl bg-[rgba(255,255,255,0.05)] p-4">
                    <p className="text-2xl font-bold text-[var(--accent-secondary)]">Remote</p>
                    <p className="text-xs text-[var(--text-secondary)]">协作友好</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com' },
                  { icon: GitFork, label: 'GitHub', value: 'github.com/username', href: 'https://github.com' },
                  { icon: Link2, label: 'LinkedIn', value: 'linkedin.com/in/username', href: 'https://linkedin.com' },
                  { icon: MapPin, label: '位置', value: '中国 · 远程办公', href: undefined },
                ].map((item) => (
                  <div key={item.label} className="group flex items-center gap-4">
                    <div className="glass flex h-12 w-12 items-center justify-center rounded-xl text-[var(--accent-primary)] transition-shadow duration-300 group-hover:shadow-[0_0_15px_rgba(0,255,135,0.2)]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-[var(--text-primary)]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
