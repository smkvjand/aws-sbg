import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AWS Student Builder Group — ABV-IIITM Gwalior',
    short_name: 'AWS SBG',
    description:
      'Independent student-led developer community at ABV-IIITM Gwalior exploring AWS cloud computing, AI, and modern software engineering.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0E',
    theme_color: '#0B0B0E',
    icons: [
      {
        src: '/icon/192',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon/512',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
