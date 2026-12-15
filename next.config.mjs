/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  // Keep unoptimized for standalone Docker reliability; static assets are pre-compressed to WebP.
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'riteshglobalca.com',
        pathname: '/strapi/**',
      },
    ],
  },
  output: 'standalone',
  async headers() {
    const longCache = 'public, max-age=31536000, immutable'
    const shortCache = 'public, max-age=3600, stale-while-revalidate=86400'
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|gif|ico|woff|woff2)',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: longCache }],
      },
      {
        source: '/pdfs/:path*',
        headers: [{ key: 'Cache-Control', value: shortCache }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.riteshglobalca.com' }],
        destination: 'https://riteshglobalca.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
