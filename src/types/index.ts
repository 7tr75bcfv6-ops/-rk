export interface ProjectFrontmatter {
  title: string
  description: string
  date: string
  tags: string[]
  category: 'web-app' | 'mobile' | 'open-source' | 'experiment'
  thumbnail: string
  screenshots?: string[]
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

export interface Project {
  slug: string
  frontmatter: ProjectFrontmatter
  content: string
}

export type CategoryLabel = {
  value: ProjectFrontmatter['category']
  label: string
}

export const CATEGORIES: CategoryLabel[] = [
  { value: 'web-app', label: 'Web 应用' },
  { value: 'mobile', label: '移动应用' },
  { value: 'open-source', label: '开源工具' },
  { value: 'experiment', label: '实验项目' },
]
