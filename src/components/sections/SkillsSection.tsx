'use client'

import { SectionHeading } from '@/components/ui/SectionHeading'
import { TagBadge } from '@/components/ui/TagBadge'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { visuals } from '@/lib/visuals'

const skillGroups = [
  {
    title: '前端',
    color: 'green' as const,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Three.js', 'Framer Motion'],
  },
  {
    title: '后端',
    color: 'cyan' as const,
    skills: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'GraphQL', 'REST API'],
  },
  {
    title: '工具 & DevOps',
    color: 'purple' as const,
    skills: ['Git', 'Docker', 'Vercel', 'AWS', 'CI/CD', 'Linux'],
  },
  {
    title: '设计 & 其他',
    color: 'pink' as const,
    skills: ['Figma', 'UI/UX', 'WebGL', 'WASM', 'OpenAI API', 'Agile'],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-28">
      <VisualBackdrop src={visuals.skillsDecoration} overlay="section" imageClassName="object-[52%_42%] opacity-72" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          title="技能"
          subtitle="从产品界面、服务端能力到 3D/AI 实验的技术组合"
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <ScrollReveal key={group.title} delay={index * 0.1}>
              <div className="glass relative min-h-44 overflow-hidden p-6">
                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-[rgba(0,255,135,0.06)] blur-xl" />
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">{group.title}</h3>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    0{index + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <TagBadge key={skill} label={skill} color={group.color} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ['Frontend', '动效、状态、可访问性与性能一起考虑'],
            ['Systems', '内容管理、静态生成、部署与监控闭环'],
            ['Visual R&D', 'Three.js、Shader、AI 视觉资产协同'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-2xl border border-[rgba(96,239,255,0.16)] bg-[rgba(255,255,255,0.045)] p-5 backdrop-blur-md">
              <p className="text-sm font-semibold text-[var(--accent-secondary)]">{title}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
