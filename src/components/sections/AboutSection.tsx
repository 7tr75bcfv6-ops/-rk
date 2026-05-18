'use client'

import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Code2, Palette, Rocket, Lightbulb } from 'lucide-react'

const highlights = [
  { icon: Code2, title: '全栈开发', desc: '精通前后端技术栈，从概念到部署全流程把控' },
  { icon: Palette, title: '用户体验', desc: '注重交互细节与视觉美感，打造令人愉悦的产品' },
  { icon: Rocket, title: '性能优先', desc: '追求极致性能，让每个毫秒都有意义' },
  { icon: Lightbulb, title: '持续创新', desc: '紧跟技术前沿，用最新工具解决实际问题' },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="关于我"
          subtitle="一个热爱编程和创造的开发者，致力于打造优秀的数字产品"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <ScrollReveal direction="left">
            <div className="relative mx-auto w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00FF87] to-[#60EFFF] opacity-20 blur-2xl" />
              <div className="relative w-full h-full rounded-2xl glass overflow-hidden flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>
          </ScrollReveal>

          {/* Text + Highlights */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <p className="text-[var(--text-secondary)] leading-relaxed text-lg">
                我是一名全栈开发者，拥有多年软件开发经验。我热衷于将复杂的业务需求转化为优雅的技术方案，
                并始终保持对新技术的好奇心和学习热情。
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                在工作之余，我喜欢探索 3D Web、创意编程和开源项目。
                我相信好的产品应该是技术与设计的完美结合。
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {highlights.map((item) => (
                  <GlassCard key={item.title} className="!p-4">
                    <item.icon className="w-6 h-6 text-[var(--accent-primary)] mb-2" />
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    <p className="text-xs text-[var(--text-secondary)] mt-1">{item.desc}</p>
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
