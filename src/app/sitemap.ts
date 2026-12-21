import { getSortedPostsData } from '@/lib/posts'
import { services } from '@/lib/services'
import { site } from '@/lib/site'
import type { MetadataRoute } from 'next'

// Last significant content update, not the current build time.
const portfolioUpdated = '2026-12-20'
const updatedServiceSlugs = new Set([
  'pressure-washing',
  'post-construction-cleaning',
  'window-cleaning',
  'parking-lot-striping',
  'site-cleanup',
])

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: portfolioUpdated, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/services`, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      ...(updatedServiceSlugs.has(s.slug) ? { lastModified: portfolioUpdated } : {}),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${site.url}/company`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${site.url}/careers`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${site.url}/blog`, changeFrequency: 'weekly', priority: 0.4 },
    ...getSortedPostsData().map((post) => ({
      url: `${site.url}/blog/${post.id}`,
      lastModified: new Date(post.date),
      priority: 0.3,
    })),
  ]
}
