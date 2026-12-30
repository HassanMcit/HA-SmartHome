import type { NextConfig } from "next";
import withPWAInit from "@ducanh2912/next-pwa";
import path from "path";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
  register: true,
  skipWaiting: true,
} as any);

const BACKEND_URL =
  process.env.BACKEND_URL ||
  (process.env.NODE_ENV === 'production' ? 'https://home-mgmt-api.onrender.com' : 'http://localhost:5000');

const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  productionBrowserSourceMaps: false,
  outputFileTracingRoot: path.join(__dirname),
  turbopack: {},
  async rewrites() {
    return [
      {
        // Browser calls go through Vercel so users whose network can't reach Render still work
        source: '/backend/:path*',
        destination: `${BACKEND_URL}/api/:path*`,
      },
      {
        // Proxy all /api/* to backend EXCEPT /api/auth/* which belongs to Auth.js
        source: '/api/:path((?!auth/).*)',
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default withPWA(nextConfig);
