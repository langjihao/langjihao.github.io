/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  assetPrefix: '/langjihao-portfolio',
  basePath: '/langjihao-portfolio'
}

module.exports = nextConfig
