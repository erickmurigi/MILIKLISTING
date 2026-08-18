/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
    // Serve AVIF first (50% smaller than WebP), fall back to WebP, then original
    formats: ["image/avif", "image/webp"],
    // Match actual breakpoints used in the UI
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [256, 384, 512, 640, 750],
    // Cache optimized images for 7 days at the CDN edge
    minimumCacheTTL: 604800,
  },
};

export default nextConfig;
