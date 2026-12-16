import type { NextConfig } from 'next'

const isPreview = ['deploy-preview', 'branch-deploy'].includes(process.env.CONTEXT ?? '')
  || process.env.VERCEL_ENV === 'preview'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/integrityreport.html', destination: '/servicios/integrity-report', permanent: true },
      { source: '/poligrafo.html', destination: '/servicios/poligrafo', permanent: true },
      { source: '/integritest.html', destination: '/servicios/amitai-honestidad', permanent: true },
      { source: '/contact.html', destination: '/contacto', permanent: true },
    ]
  },
  async headers() {
    return [{
      source: isPreview ? '/:path*' : '/studio/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
        pathname: '/images/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
