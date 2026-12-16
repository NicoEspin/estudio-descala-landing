import type { MetadataRoute } from 'next'
import { projects } from '@/content/site-content'
import { siteConfig } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.canonicalBase) return []
  return [
    { url: siteConfig.canonicalBase, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...projects.map(({ slug }) => ({ url: `${siteConfig.canonicalBase}/proyectos/${slug}`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.5 })),
  ]
}
