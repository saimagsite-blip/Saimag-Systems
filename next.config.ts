import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow localtunnel and local network access
  allowedDevOrigins: [
    "*.loca.lt",
    "localhost",
    "192.168.*.*",
  ],
};

export default nextConfig;
