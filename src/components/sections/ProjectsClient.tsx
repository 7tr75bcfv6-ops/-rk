'use client'

import { useState, useRef, type MouseEvent } from 'react'
import Link from 'next/link'
import { TagBadge } from '@/components/ui/TagBadge'
import { GlassCard } from '@/components/ui/GlassCard'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { ExternalLink, GitFork } from 'lucide-react'
import type { Project } from '@/types'
import { CATEGORIES } from '@/types'

function ProjectCard3D({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-8px)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)'
  }

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)' }}
    >
      {children}
    </div>
  )
}

function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project, index) => (
        <ScrollReveal key={project.slug} delay={index * 0.1}>
          <ProjectCard3D>
            <GlassCard hoverEffect className="!p-0 overflow-hidden h-full flex flex-col">
              {/* Thumbnail */}
              <div className="relative w-full h-48 bg-[var(--bg-tertiary)] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-4xl">
                  🚀
                </div>
                {project.frontmatter.featured && (
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[var(--accent-primary)] text-[#0A0E27] text-xs font-bold">
                    精选
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {project.frontmatter.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2 flex-1">
                  {project.frontmatter.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.frontmatter.tags.slice(0, 4).map((tag) => (
                    <TagBadge key={tag} label={tag} color="green" />
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3">
                  {project.frontmatter.liveUrl && (
                    <Link
                      href={project.frontmatter.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-[var(--accent-primary)] hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      演示
                    </Link>
                  )}
                  {project.frontmatter.repoUrl && (
                    <Link
                      href={project.frontmatter.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <GitFork className="w-4 h-4" />
                      源码
                    </Link>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-1.5 text-sm text-[var(--accent-secondary)] hover:underline ml-auto"
                  >
                    详情 →
                  </Link>
                </div>
              </div>
            </GlassCard>
          </ProjectCard3D>
        </ScrollReveal>
      ))}
    </div>
  )
}

export function ProjectsClient({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.frontmatter.category === activeCategory)

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
              activeCategory === 'all'
                ? 'bg-[var(--accent-primary)] text-[#0A0E27] shadow-[0_0_20px_rgba(0,255,135,0.4)]'
                : 'glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            全部
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.value
                  ? 'bg-[var(--accent-primary)] text-[#0A0E27] shadow-[0_0_20px_rgba(0,255,135,0.4)]'
                  : 'glass text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <ProjectGrid projects={filteredProjects} />
        ) : (
          <div className="text-center py-20 text-[var(--text-secondary)]">
            <p className="text-lg">暂无项目，敬请期待...</p>
          </div>
        )}
      </div>
    </section>
  )
}
