/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
    ],
    // Cloudflare Pages doesn't support Next.js's built-in image optimization
    // server, so images are served as-is (still works fine, just without
    // automatic resizing/format conversion on the fly).
    unoptimized: true,
  },
}

module.exports = nextConfig
