import type { Metadata, Viewport } from 'next';
import { DM_Sans, Libre_Baskerville } from 'next/font/google';
import { SITE_URL } from '@/lib/drop';
import '@/styles/base.css';

// Brand type: DM Sans (variable, with the optical-size axis) and Libre Baskerville italic for accent words.
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  axes: ['opsz'],
  style: ['normal', 'italic'],
  display: 'swap',
});
const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
  style: ['normal', 'italic'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'PassPrivé Drops: early member deals in Mauritius',
  description:
    "Mauritius' everyday savings app is almost here. Redeem Drop 01, a free mocktail with every plate at CocoChill, and become an early member.",
  openGraph: {
    title: 'Skip the waitlist. Sip a mocktail.',
    description: 'Free mocktail with every plate at CocoChill. Early members only. Redeem with your mobile number.',
    siteName: 'PassPrivé',
    locale: 'en_MU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skip the waitlist. Sip a mocktail.',
    description: 'Free mocktail with every plate at CocoChill. Early members only. Redeem with your mobile number.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0e192d',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${libreBaskerville.variable}`}>
      <body>{children}</body>
    </html>
  );
}
