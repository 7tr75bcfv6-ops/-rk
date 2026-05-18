'use client'

import { SectionHeading } from '@/components/ui/SectionHeading'
import { TagBadge } from '@/components/ui/TagBadge'
import { ScrollReveal } from '@/components/animations/ScrollReveal'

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
    <section id="skills" className="py-24 px-6 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="技能"
          subtitle="我的技术栈和工具箱"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <ScrollReveal key={group.title} delay={index * 0.1}>
              <div className="glass p-6">
                <h3 className="text-lg font-semibold mb-4 text-[var(--text-primary)]">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TagBadge key={skill} label={skill} color={group.color} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
