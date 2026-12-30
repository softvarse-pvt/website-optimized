import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "**.run.app",
    "ais-dev-aqhy3inefsjv7sainzfeee-296696577923.asia-southeast1.run.app",
    "ais-pre-aqhy3inefsjv7sainzfeee-296696577923.asia-southeast1.run.app",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Enable compression
  compress: true,
  // Power the X-Powered-By header off for security
  poweredByHeader: false,
};

export default nextConfig;
