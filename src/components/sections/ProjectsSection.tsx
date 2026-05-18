import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectsClient } from '@/components/sections/ProjectsClient'
import { getAllProjects } from '@/lib/mdx'

export function ProjectsSection() {
  const projects = getAllProjects()

  return (
    <>
      <SectionHeading
        title="我的作品"
        subtitle="精选项目展示，每个作品都倾注了热情与思考"
      />
      <ProjectsClient projects={projects} />
    </>
  )
}
