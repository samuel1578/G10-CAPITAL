import type { MetadataRoute } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://g10capitalpartners.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/contact/thank-you'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
