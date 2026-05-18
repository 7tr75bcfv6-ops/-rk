import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllProjects, getProject } from '@/lib/mdx'
import { TagBadge } from '@/components/ui/TagBadge'
import { NeonButton } from '@/components/ui/NeonButton'
import { GlassCard } from '@/components/ui/GlassCard'
import { ArrowLeft, ExternalLink, GitFork } from 'lucide-react'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const projects = getAllProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: '项目未找到' }
  return {
    title: project.frontmatter.title,
    description: project.frontmatter.description,
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const allProjects = getAllProjects()
  const currentIndex = allProjects.findIndex(p => p.slug === slug)
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          返回作品列表
        </Link>

        {/* Hero */}
        <div className="mb-10">
          <h1 className="neon-text text-4xl md:text-5xl font-extrabold mb-4">
            {project.frontmatter.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] mb-6">
            {project.frontmatter.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.frontmatter.tags.map((tag) => (
              <TagBadge key={tag} label={tag} color="green" />
            ))}
          </div>

          <div className="flex gap-4">
            {project.frontmatter.liveUrl && (
              <NeonButton href={project.frontmatter.liveUrl} variant="filled">
                <ExternalLink className="w-4 h-4" />
                在线演示
              </NeonButton>
            )}
            {project.frontmatter.repoUrl && (
              <NeonButton href={project.frontmatter.repoUrl} variant="outline">
                <GitFork className="w-4 h-4" />
                查看源码
              </NeonButton>
            )}
          </div>
        </div>

        {/* Content */}
        <GlassCard className="!p-8 md:!p-12">
          <article className="prose prose-invert max-w-none prose-headings:text-[var(--text-primary)] prose-p:text-[var(--text-secondary)] prose-strong:text-[var(--text-primary)] prose-a:text-[var(--accent-primary)] prose-code:text-[var(--accent-secondary)]">
            <div dangerouslySetInnerHTML={{ __html: project.content.replace(/^#{1,6}\s/gm, (match) => match) }} />
          </article>
        </GlassCard>

        {/* Navigation */}
        <div className="flex justify-between mt-12 pt-8 border-t border-[var(--glass-border)]">
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="group">
              <p className="text-xs text-[var(--text-secondary)]">← 上一个项目</p>
              <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {prevProject.frontmatter.title}
              </p>
            </Link>
          ) : <div />}
          {nextProject ? (
            <Link href={`/projects/${nextProject.slug}`} className="group text-right">
              <p className="text-xs text-[var(--text-secondary)]">下一个项目 →</p>
              <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                {nextProject.frontmatter.title}
              </p>
            </Link>
          ) : <div />}
        </div>
      </div>
    </div>
  )
}
