import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
  allowedDevOrigins: [
    "preview-chat-9ef05289-4f8d-40df-9a37-19948d62f60b.space-z.ai",
  ],
};

export default nextConfig;
