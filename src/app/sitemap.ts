import type { MetadataRoute } from 'next';
import { COMMUNITY_LINKS } from '../data/communityData';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: COMMUNITY_LINKS.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
