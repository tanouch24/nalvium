/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: process.cwd(),
  // Keep a running DEV server isolated from production builds. A build must
  // not replace chunks that an existing `next dev` process is serving.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  // Cache HTML at Netlify's CDN so crawlers and repeat visits do not invoke
  // the Next.js server function on every request (free-plan function quota).
  // Content only changes on deploy, and a deploy purges the CDN cache.
  async headers() {
    return [
      {
        source: '/((?!_next/static|_next/image|api).*)',
        headers: [
          { key: 'Netlify-CDN-Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800, durable' },
        ],
      },
    ];
  },
};

export default nextConfig;
