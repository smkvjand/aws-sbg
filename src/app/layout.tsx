import type { Metadata } from 'next';
import { Instrument_Sans, Mulish, Spline_Sans_Mono } from 'next/font/google';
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

export const metadata: Metadata = {
  title: 'AWS Student Builder Group — ABV-IIITM Gwalior',
  description:
    'An independent student-led developer community at ABV-IIITM Gwalior exploring AWS cloud computing, artificial intelligence, and emerging technologies through hands-on creation.',
  openGraph: {
    title: 'AWS Student Builder Group — ABV-IIITM Gwalior',
    description:
      'An independent student-led developer community at ABV-IIITM Gwalior exploring AWS cloud computing, artificial intelligence, and emerging technologies through hands-on creation.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${mulish.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
