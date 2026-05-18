import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectsClient } from '@/components/sections/ProjectsClient'
import { VisualBackdrop } from '@/components/ui/VisualBackdrop'
import { getAllProjects } from '@/lib/mdx'
import { visuals } from '@/lib/visuals'

export function ProjectsSection() {
  const projects = getAllProjects()

  return (
    <section id="projects" className="relative overflow-hidden px-6 py-28">
      <VisualBackdrop src={visuals.particleField} overlay="section" imageClassName="object-[70%_50%] opacity-62" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeading
          title="我的作品"
          subtitle="精选项目展示，每个作品都以产品价值、工程实现和视觉体验共同打磨"
        />
      </div>
      <ProjectsClient projects={projects} />
    </section>
  )
}
