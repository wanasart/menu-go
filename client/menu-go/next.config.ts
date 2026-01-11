import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/api/menu-go/:path*",
        destination: "https://wanasart-backend-service-production.up.railway.app/api/menu-go/:path*",
      },
    ];
  },
};

export default nextConfig;