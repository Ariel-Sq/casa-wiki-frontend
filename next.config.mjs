/** @type {import('next').NextConfig} */
const backend = process.env.BACKEND_URL ?? 'http://localhost:8081';

const nextConfig = {
  // Lets local checks build into a separate folder so `next dev` keeps working.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: {
    // AVIF/WebP are noticeably lighter than the default, and a long optimizer
    // cache means repeat views serve the image from the edge instead of
    // re-optimizing it after 60 seconds.
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080',
        pathname: '/api/images/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8081',
        pathname: '/api/images/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_BACKEND_URL: backend,
  },
};

export default nextConfig;
