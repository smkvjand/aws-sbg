import type { MetadataRoute } from 'next';
import { COMMUNITY_LINKS } from '../data/communityData';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${COMMUNITY_LINKS.siteUrl}/sitemap.xml`,
    host: COMMUNITY_LINKS.siteUrl,
  };
}
