import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

// Paths end in "/" to match `trailingSlash: true`; the slash-less form 301s on the host.
const pages: { path: string; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }[] = [
    { path: '/', changeFrequency: 'monthly', priority: 1 },
    { path: '/campground/', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/cabins/', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/reservations/', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/rates/', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/crawford-notch/', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/crawford-notch-state-park-camping/', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/general-store/', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/activities/', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/campground-map/', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/directions/', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/policies/', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/rules/', changeFrequency: 'yearly', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return pages.map(({ path, changeFrequency, priority }) => ({
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency,
        priority,
    }));
}
