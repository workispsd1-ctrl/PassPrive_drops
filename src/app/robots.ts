import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/drop';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/merchant/', '/preview/', '/api/'] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
