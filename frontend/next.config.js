/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone mode for Docker deployment on EC2
  output: 'standalone',

  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
