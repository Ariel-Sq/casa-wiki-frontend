import type { MetadataRoute } from 'next';
import { SITE_INDEXABLE, SITE_URL } from '@/lib/env';

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL.replace(/\/$/, '');

  // Until the store opens, keep crawlers away entirely.
  if (!SITE_INDEXABLE) {
    return {
      rules: [{ userAgent: '*', disallow: '/' }],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/checkout', '/cuenta', '/ingresar'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
