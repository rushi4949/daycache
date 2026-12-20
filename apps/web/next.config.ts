import type { NextConfig } from "next";

const apiInternalUrl = process.env.API_INTERNAL_URL || "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${apiInternalUrl}/api/:path*`, // Proxy to Backend
      },
      {
        source: "/internal/:path*",
        destination: `${apiInternalUrl}/internal/:path*`, // Proxy local storage endpoints
      },
    ];
  },
};

export default nextConfig;
