import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getAllProjects, getProject } from '@/lib/mdx'
import { renderMarkdown } from '@/lib/markdown'
import { TagBadge } from '@/components/ui/TagBadge'
import { NeonButton } from '@/components/ui/NeonButton'
import { GlassCard } from '@/components/ui/GlassCard'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { visuals } from '@/lib/visuals'
import { ArrowLeft, ExternalLink, GitFork, Play, Sparkles } from 'lucide-react'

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
  const contentHtml = renderMarkdown(project.content)

  return (
    <div className="relative overflow-hidden px-6 pb-20 pt-28">
      <VisualBackdrop src={visuals.shaderFrame} overlay="hero" imageClassName="opacity-55" />
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          返回作品列表
        </Link>

        {/* Hero */}
        <div className="mb-10 grid items-end gap-8 lg:grid-cols-[1fr_0.86fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[rgba(0,255,135,0.2)] bg-[rgba(0,255,135,0.06)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Featured build
            </div>
            <h1 className="neon-text mb-4 text-4xl font-extrabold md:text-6xl">
              {project.frontmatter.title}
            </h1>
            <p className="mb-6 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
              {project.frontmatter.description}
            </p>

            <div className="mb-7 flex flex-wrap gap-2">
              {project.frontmatter.tags.map((tag) => (
                <TagBadge key={tag} label={tag} color="green" />
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              {project.frontmatter.liveUrl && (
                <NeonButton href={project.frontmatter.liveUrl} variant="filled">
                  <ExternalLink className="h-4 w-4" />
                  在线演示
                </NeonButton>
              )}
              {project.frontmatter.repoUrl && (
                <NeonButton href={project.frontmatter.repoUrl} variant="outline">
                  <GitFork className="h-4 w-4" />
                  查看源码
                </NeonButton>
              )}
            </div>
          </div>

          <div className="glass relative overflow-hidden !p-3">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
              <Image
                src={project.frontmatter.thumbnail}
                alt={`${project.frontmatter.title} 项目截图`}
                fill
                priority
                sizes="(min-width: 1024px) 44vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(10,14,39,0.78))]" />
            </div>
          </div>
        </div>

        <GlassCard className="mb-10 !p-4 md:!p-5">
          <div className="relative overflow-hidden rounded-2xl border border-[rgba(96,239,255,0.16)] bg-[rgba(10,14,39,0.7)]">
            <div className="relative aspect-video">
              <Image
                src={visuals.projectHover}
                alt="项目演示视频封面"
                fill
                sizes="100vw"
                className="object-cover opacity-[0.88]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,39,0.76),rgba(10,14,39,0.18),rgba(10,14,39,0.68))]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[#0A0E27] shadow-[0_0_44px_rgba(0,255,135,0.45)]" aria-label="播放项目演示视频">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </button>
              </div>
              <div className="absolute bottom-5 left-5">
                <p className="text-sm font-semibold text-[var(--text-primary)]">30-90s Demo Video</p>
                <p className="text-xs text-[var(--text-secondary)]">后续可替换为真实产品演示视频，当前保留视频容器与封面体验。</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Content */}
        <GlassCard className="!p-8 md:!p-12">
          <article className="project-prose max-w-none">
            <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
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
