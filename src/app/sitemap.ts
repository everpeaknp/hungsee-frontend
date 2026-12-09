import type { MetadataRoute } from 'next'
import { marketingPaths, siteOrigin } from '@/data/site-metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return []
  return marketingPaths.map(path => ({ url: new URL(path, siteOrigin).href }))
}
