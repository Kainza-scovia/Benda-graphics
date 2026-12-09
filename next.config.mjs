/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co', // Allows ImgBB
      },
      {
        protocol: 'https',
        hostname: '**', // Allows all external images for now (easier for testing)
      },
    ],
  },
}

export default nextConfig