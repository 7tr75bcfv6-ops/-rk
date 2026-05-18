'use client'

import { useState, type FormEvent } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { NeonButton } from '@/components/ui/NeonButton'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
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
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="联系我"
          subtitle="有项目想法或合作意向？随时联系我"
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ScrollReveal direction="left">
            <GlassCard className="!p-8">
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
              <div>
                <h3 className="text-xl font-semibold mb-4">让我们建立联系</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  无论是项目合作、技术交流还是只是打个招呼，我都很乐意收到你的消息。
                  通常会在 24 小时内回复。
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@example.com', href: 'mailto:hello@example.com' },
                  { icon: GitFork, label: 'GitHub', value: 'github.com/username', href: 'https://github.com' },
                  { icon: Link2, label: 'LinkedIn', value: 'linkedin.com/in/username', href: 'https://linkedin.com' },
                  { icon: MapPin, label: '位置', value: '中国 · 远程办公', href: undefined },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-[var(--accent-primary)] group-hover:shadow-[0_0_15px_rgba(0,255,135,0.2)] transition-shadow duration-300">
                      <item.icon className="w-5 h-5" />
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
