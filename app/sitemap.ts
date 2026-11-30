import type { MetadataRoute } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://g10capitalpartners.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/businesses', '/capital-providers', '/how-it-works', '/about', '/contact', '/privacy', '/terms', '/cookies'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
