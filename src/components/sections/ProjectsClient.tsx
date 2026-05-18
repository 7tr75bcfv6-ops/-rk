'use client'

import { useState, useRef, type MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { TagBadge } from '@/components/ui/TagBadge'
import { GlassCard } from '@/components/ui/GlassCard'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { ExternalLink, GitFork, ArrowUpRight, Layers3 } from 'lucide-react'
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
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <ScrollReveal key={project.slug} delay={index * 0.1}>
          <ProjectCard3D className={project.frontmatter.featured ? 'lg:col-span-2' : undefined}>
            <GlassCard hoverEffect className="group flex h-full flex-col overflow-hidden !p-0">
              {/* Thumbnail */}
              <div className={`relative w-full overflow-hidden bg-[var(--bg-tertiary)] ${project.frontmatter.featured ? 'h-72' : 'h-56'}`}>
                <Image
                  src={project.frontmatter.thumbnail}
                  alt={`${project.frontmatter.title} 项目封面`}
                  fill
                  sizes={project.frontmatter.featured ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, 100vw'}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,39,0.05),rgba(10,14,39,0.24)_40%,rgba(10,14,39,0.86))]" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.14)] bg-[rgba(10,14,39,0.58)] px-3 py-1.5 text-xs text-[var(--text-primary)] backdrop-blur-md">
                  <Layers3 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  {project.frontmatter.category}
                </div>
                {project.frontmatter.featured && (
                  <div className="absolute right-4 top-4 rounded-full bg-[var(--accent-primary)] px-3 py-1 text-xs font-bold text-[#0A0E27] shadow-[0_0_22px_rgba(0,255,135,0.42)]">
                    精选
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-lg font-bold text-[var(--text-primary)]">
                  {project.frontmatter.title}
                </h3>
                <p className="mb-4 line-clamp-2 flex-1 text-sm leading-6 text-[var(--text-secondary)]">
                  {project.frontmatter.description}
                </p>

                {/* Tags */}
                <div className="mb-5 flex flex-wrap gap-1.5">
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
                      <ExternalLink className="h-4 w-4" />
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
                      <GitFork className="h-4 w-4" />
                      源码
                    </Link>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="ml-auto flex items-center gap-1.5 text-sm text-[var(--accent-secondary)] hover:underline"
                  >
                    详情
                    <ArrowUpRight className="h-4 w-4" />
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
    <div className="relative z-10 mx-auto max-w-7xl">
        {/* Category Filter */}
        <div className="mb-10 flex flex-wrap gap-3">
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
  )
}
