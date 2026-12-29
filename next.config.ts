import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets the dev server be opened at http://127.0.0.1:3100 (localhost:3000 is taken by another app here).
  allowedDevOrigins: ['127.0.0.1'],
  // Put the CSS in the page itself: no render-blocking stylesheet requests before the first paint on phones.
  experimental: { inlineCss: true },
  // The deal photo (the page's largest paint) goes through Next's optimizer, so it comes from our own domain and
  // CDN: no extra connection to Supabase on a slow phone network. See src/lib/imageUrl.ts.
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'slhjiyxfjplbyhmrqgyy.supabase.co', pathname: '/storage/v1/**' }],
    imageSizes: [64, 128, 256, 384, 480],
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75],
    minimumCacheTTL: 604800,
  },
};

export default nextConfig;
