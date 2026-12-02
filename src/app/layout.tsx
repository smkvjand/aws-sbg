import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Mulish, Spline_Sans_Mono } from 'next/font/google';
import { COMMUNITY_LINKS } from '../data/communityData';
import './globals.css';

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-mulish',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

function resolveMetadataBase(): URL {
  const candidates = [process.env.NEXT_PUBLIC_SITE_URL, process.env.APP_URL];
  for (const raw of candidates) {
    if (raw && raw !== 'MY_APP_URL' && !raw.includes('localhost')) {
      try {
        return new URL(raw);
      } catch {
        // Try next candidate
      }
    }
  }
  return new URL(COMMUNITY_LINKS.siteUrl);
}

const SITE_TITLE = 'AWS Student Builder Group — ABV-IIITM Gwalior';
const SITE_DESCRIPTION =
  'Official AWS Student Builder Group at ABV-IIITM Gwalior. Student-led community exploring AWS cloud architecture, AI, and hands-on software engineering.';

export const viewport: Viewport = {
  themeColor: '#0B0B0E',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: 'AWS Student Builder Group',
  keywords: [
    'AWS Student Builder Group',
    'AWS SBG IIITM',
    'AWS SBG ABV-IIITM Gwalior',
    'ABV-IIITM Gwalior',
    'IIITM Gwalior cloud community',
    'AWS student community Gwalior',
    'cloud computing ABV-IIITM',
    'GenAI student builders India',
  ],
  authors: [{ name: 'AWS Student Builder Group — ABV-IIITM Gwalior' }],
  creator: 'AWS Student Builder Group — ABV-IIITM Gwalior',
  publisher: 'AWS Student Builder Group — ABV-IIITM Gwalior',
  alternates: {
    canonical: COMMUNITY_LINKS.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  appleWebApp: {
    capable: true,
    title: 'AWS SBG',
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: COMMUNITY_LINKS.siteUrl,
    siteName: 'AWS Student Builder Group — ABV-IIITM Gwalior',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const structuredDataGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${COMMUNITY_LINKS.siteUrl}/#organization`,
      name: 'AWS Student Builder Group — ABV-IIITM Gwalior',
      alternateName: ['AWS SBG IIITM', 'AWS SBG ABV-IIITM Gwalior'],
      url: COMMUNITY_LINKS.siteUrl,
      logo: `${COMMUNITY_LINKS.siteUrl}/icon/512`,
      description: SITE_DESCRIPTION,
      email: COMMUNITY_LINKS.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Morena Link Road, ABV-IIITM Campus',
        addressLocality: 'Gwalior',
        addressRegion: 'Madhya Pradesh',
        postalCode: '474015',
        addressCountry: 'IN',
      },
      sameAs: [COMMUNITY_LINKS.meetup, COMMUNITY_LINKS.whatsapp],
    },
    {
      '@type': 'WebSite',
      '@id': `${COMMUNITY_LINKS.siteUrl}/#website`,
      url: COMMUNITY_LINKS.siteUrl,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      publisher: {
        '@id': `${COMMUNITY_LINKS.siteUrl}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth overflow-x-clip ${mulish.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredDataGraph) }}
        />
        {children}
      </body>
    </html>
  );
}
