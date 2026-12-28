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
    description: 'Handpicked Holiday deals , live now. Redeem with your mobile number.',
    siteName: 'PassPrivé',
    locale: 'en_MU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Skip the waitlist. Treat yourself.',
    description: 'Handpicked Holiday deals , live now. Redeem with your mobile number.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0e192d',
};

/** Third-party analytics load only on the live site, so local and preview visits don't land in them. */
const loadTrackers = process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';

/** Microsoft Clarity project "PassPrivé - Deals Page". Clarity masks what guests type in inputs by default. */
const CLARITY_ID = 'zy2lzm6e02';

/** Google Tag Manager container for the deals page. It carries the GA4 property, so don't add a separate GA4 tag. */
const GTM_ID = 'GTM-MCQDV49M';

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${libreBaskerville.variable}`}>
      <body>
        {children}
        <Analytics />
        {loadTrackers && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
        {loadTrackers && (
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
