import type { NextConfig } from "next"

const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  // Vloeiende overgangen tussen pagina's (View Transitions)
  experimental: {
    viewTransition: true,
  },
  async redirects() {
    return [
      // Eén adres voor zoekmachines: www verwijst naar zenspa.nl
      { source: '/:path*', has: [{ type: 'host', value: 'www.zenspa.nl' }], destination: 'https://zenspa.nl/:path*', permanent: true },
      { source: '/project', destination: '/behandelingen', permanent: true },
      { source: '/behandelingen/mini-zen-moment', destination: '/behandelingen', permanent: true },
      // URL's van de oude zenspa.nl
      ...[
        'lichaamsbehandelingen',
        'lichaamsbehandelingen-2',
        'gezichtsbehandelingen',
        'ontharingsbehandelingen',
        'haar-make-up',
        'wimpers-en-wenkbrauwen',
      ].map((slug) => ({ source: `/${slug}`, destination: '/behandelingen', permanent: true })),
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
