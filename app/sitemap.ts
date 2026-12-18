import type { MetadataRoute } from 'next'
import { getAllTreatments } from '@/lib/behandelingen-data'

const PAGES = [
  '', '/behandelingen', '/boeken', '/over-mij', '/contact', '/parfums',
  '/cadeaubon', '/feedback', '/privacybeleid', '/algemene-voorwaarden',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const treatments = getAllTreatments().map((t) => `/behandelingen/${t.slug}`)
  return [...PAGES, ...treatments].map((path) => ({ url: `https://zenspa.nl${path}` }))
}
