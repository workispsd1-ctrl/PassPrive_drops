import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { DM_Sans, Libre_Baskerville } from 'next/font/google';
import { SITE_URL } from '@/lib/drop';
import '@/styles/base.css';

// Brand type: DM Sans (variable weight; the optical-size axis is left out, it nearly doubled the file) and
// Libre Baskerville italic for accent words.
// Only DM Sans upright is preloaded: it sets almost every word. The serif is only ever used in italic and
// swaps in after the first paint, so it never holds up the deal photo on a slow phone connection.
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  style: ['normal'],
  display: 'swap',
});
const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  variable: '--font-libre-baskerville',
  style: ['italic'],
  display: 'swap',
  preload: false,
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

/**
 * GTM and Clarity are about 210 KB of script with long tasks of their own. They start on the guest's first
 * scroll, tap or key press, or 4 seconds after the page has loaded, whichever comes first, so they never
 * compete with the deal photo or block the first taps on a phone. The dataLayer exists from the start, so
 * events pushed before GTM arrives (drop_story_open, drop_redeem_tap...) are queued and sent when it loads.
 */
const TRACKERS_JS = `(function(w,d){w.dataLayer=w.dataLayer||[];w.clarity=w.clarity||function(){(w.clarity.q=w.clarity.q||[]).push(arguments)};var done=0,ev=['pointerdown','scroll','keydown','touchstart'];function add(src){var j=d.createElement('script');j.async=true;j.src=src;d.head.appendChild(j);}function go(){if(done)return;done=1;ev.forEach(function(e){w.removeEventListener(e,go,{passive:true});});w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});add('https://www.googletagmanager.com/gtm.js?id=${GTM_ID}');add('https://www.clarity.ms/tag/${CLARITY_ID}');}ev.forEach(function(e){w.addEventListener(e,go,{passive:true,once:true});});function later(){setTimeout(go,4000);}if(d.readyState==='complete')later();else w.addEventListener('load',later,{once:true});})(window,document);`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${libreBaskerville.variable}`}>
      <body>
        {children}
        <Analytics />
        {loadTrackers && (
          <Script id="trackers" strategy="afterInteractive">
            {TRACKERS_JS}
          </Script>
        )}
      </body>
    </html>
  );
}
