'use client'

import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { visuals } from '@/lib/visuals'
import { Code2, Palette, Rocket, Lightbulb, Layers3, Sparkles } from 'lucide-react'

const highlights = [
  { icon: Code2, title: '全栈开发', desc: '精通前后端技术栈，从概念到部署全流程把控' },
  { icon: Palette, title: '用户体验', desc: '注重交互细节与视觉美感，打造令人愉悦的产品' },
  { icon: Rocket, title: '性能优先', desc: '追求极致性能，让每个毫秒都有意义' },
  { icon: Lightbulb, title: '持续创新', desc: '紧跟技术前沿，用最新工具解决实际问题' },
]

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-28">
      <VisualBackdrop src={visuals.aboutBackground} overlay="section" imageClassName="object-[30%_50%] opacity-70" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          title="关于我"
          subtitle="我把产品思维、工程实现和视觉表达放在同一张工作台上"
        />

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Photo */}
          <ScrollReveal direction="left">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[#00FF87]/20 via-[#60EFFF]/10 to-[#7B2FBE]/25 blur-3xl" />
              <div className="glass relative overflow-hidden rounded-2xl p-5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(10,14,39,0.7)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,255,135,0.28),transparent_24%),radial-gradient(circle_at_80%_70%,rgba(123,47,190,0.28),transparent_28%)]" />
                  <div className="absolute inset-x-8 bottom-10 rounded-2xl border border-[rgba(96,239,255,0.2)] bg-[rgba(255,255,255,0.06)] p-5 backdrop-blur-md">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(0,255,135,0.12)] text-[var(--accent-primary)]">
                        <Layers3 className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">Product Engineer</p>
                        <p className="text-xs text-[var(--text-secondary)]">Design-aware builder</p>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-[rgba(255,255,255,0.08)]">
                      <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-[#00FF87] to-[#60EFFF] shadow-[0_0_18px_rgba(0,255,135,0.32)]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Text + Highlights */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(0,255,135,0.2)] bg-[rgba(0,255,135,0.06)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                Code / Motion / Product
              </div>
              <p className="text-lg leading-8 text-[var(--text-secondary)]">
                我是一名全栈开发者，擅长把复杂需求拆成清晰的信息架构、稳定的前后端实现和有记忆点的交互体验。
                这个作品集会持续记录我正在构建的软件产品、实验项目和开源工具。
              </p>
              <p className="leading-8 text-[var(--text-secondary)]">
                我尤其关注 3D Web、动效系统、AI 产品工作流和可持续维护的工程架构。
                一个好的产品页应该让用户快速看懂价值，也能让技术细节经得起反复查看。
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <GlassCard key={item.title} hoverEffect className="!p-5">
                    <item.icon className="mb-3 h-6 w-6 text-[var(--accent-primary)]" />
                    <h4 className="text-sm font-semibold">{item.title}</h4>
                    <p className="mt-2 text-xs leading-5 text-[var(--text-secondary)]">{item.desc}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
