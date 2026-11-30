/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // /hackie serves the static hackie landing page from public/hackie/.
  async rewrites() {
    return [{ source: '/hackie', destination: '/hackie/index.html' }]
  },
}

export default nextConfig
