/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/generative-audio-assets",
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
