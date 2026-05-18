import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/mdx'
import { ProjectsSection } from '@/components/sections/ProjectsSection'

export const metadata: Metadata = {
  title: '全部作品',
  description: '查看所有项目和作品',
}

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <ProjectsSection />
    </div>
  )
}
