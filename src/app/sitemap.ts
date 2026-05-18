import type { MetadataRoute } from 'next'
import { getAllProjects } from '@/lib/mdx'

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects()

  return [
    {
      url: 'https://your-portfolio.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://your-portfolio.com/projects',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...projects.map((project) => ({
      url: `https://your-portfolio.com/projects/${project.slug}`,
      lastModified: new Date(project.frontmatter.date),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
