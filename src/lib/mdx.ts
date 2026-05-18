import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Project, ProjectFrontmatter } from '@/types'

const contentDir = path.join(process.cwd(), 'src/content/projects')

export function getAllProjects(): Project[] {
  if (!fs.existsSync(contentDir)) return []
  const files = fs.readdirSync(contentDir).filter(f => f.endsWith('.mdx'))
  const projects = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, '')
    const fullPath = path.join(contentDir, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    return { slug, frontmatter: data as ProjectFrontmatter, content }
  })
  return projects.sort((a, b) =>
    new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  )
}

export function getProject(slug: string): Project | null {
  const fullPath = path.join(contentDir, `${slug}.mdx`)
  if (!fs.existsSync(fullPath)) return null
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)
  return { slug, frontmatter: data as ProjectFrontmatter, content }
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter(p => p.frontmatter.featured)
}

export function getProjectsByCategory(category: string): Project[] {
  return getAllProjects().filter(p => p.frontmatter.category === category)
}

export function getAllCategories(): string[] {
  const projects = getAllProjects()
  const categories = new Set(projects.map(p => p.frontmatter.category))
  return Array.from(categories)
}
