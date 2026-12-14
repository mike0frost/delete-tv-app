import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No upgrade reminders for AI tools written into AGENTS.md.
  experimental: { agentUpgrade: false },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
