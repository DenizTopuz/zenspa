import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/annuleren'] },
    sitemap: 'https://zenspa.nl/sitemap.xml',
  }
}
