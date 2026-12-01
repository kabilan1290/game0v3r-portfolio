/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // /hackie and /flamingo serve static landing pages from public/.
  async rewrites() {
    return [
      { source: '/hackie', destination: '/hackie/index.html' },
      { source: '/flamingo', destination: '/flamingo/index.html' },
    ]
  },
}

export default nextConfig
