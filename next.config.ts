import type { NextConfig } from "next";

const mediaCacheControl = 'public, max-age=86400, stale-while-revalidate=86400';

const nextConfig: NextConfig = {
  images: {
    // Fill the gaps hit by the collage, Arena panels and full-width About image.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1536, 1920, 2048, 3840],
  },
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return ['/images/:path*', '/videos/:path*'].map(source => ({
      source,
      headers: [{ key: 'Cache-Control', value: mediaCacheControl }],
    }));
  },
};

export default nextConfig;
