import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/site-metadata'

export default function robots(): MetadataRoute.Robots {
  return {
    // Workflow pages must be crawlable for crawlers to see their noindex metadata.
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteOrigin ? new URL('/sitemap.xml', siteOrigin).href : undefined,
  }
}
