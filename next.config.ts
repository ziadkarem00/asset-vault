import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "th.wallhaven.cc",
      },
      {
        protocol: "https",
        hostname: "w.wallhaven.cc",
      },
    ],
  },
};

export default nextConfig;