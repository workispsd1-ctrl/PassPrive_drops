import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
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
    "Mauritius' everyday savings app is almost here. Redeem a Privé Drop, handpicked deals live now, and become an early member.",
  openGraph: {
    title: 'Skip the waitlist. Treat yourself.',
    description: 'Handpicked Holiday/Festive , live now. Early members only. Redeem with your mobile number.',
    siteName: 'PassPrivé',
    locale: 'en_MU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skip the waitlist. Treat yourself.',
    description: 'Handpicked Holiday/Festive , live now. Early members only. Redeem with your mobile number.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0e192d',
};

/** Microsoft Clarity project "PassPrivé - Deals Page". Only on the live site, so local and preview
 *  visits don't land in the analytics. Clarity masks what guests type in inputs by default. */
const CLARITY_ID = 'zy2lzm6e02';
const loadClarity = process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${libreBaskerville.variable}`}>
      <body>
        {children}
        <Analytics />
        {loadClarity && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
