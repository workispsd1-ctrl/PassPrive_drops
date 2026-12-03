import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets the dev server be opened at http://127.0.0.1:3100 (localhost:3000 is taken by another app here).
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
