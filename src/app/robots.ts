import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            // /map-editor/ stays crawlable so Google can read its noindex.
            disallow: '/private/',
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
