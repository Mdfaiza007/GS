import type { NextConfig } from "next";

/**
 * Next.js Configuration – GST Invoice Calculator
 * Author : Md Faizan  |  mdfaizan35609@gmail.com
 * Deploy-ready for Vercel free plan
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Output: standalone for optimal Vercel deployment
  // (Vercel handles this automatically; uncomment only if self-hosting)
  // output: "standalone",

  // Ensure Turbopack (default in Next 16) is used for faster dev builds
  // No extra config needed – Vercel detects it automatically.

  // Allow cross-origin images if needed in future
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
