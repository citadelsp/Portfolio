import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  reactStrictMode: true,
  // Allow dev access from LAN (e.g. phone / another machine). Add your host if HMR is blocked.
  allowedDevOrigins: ["10.5.179.151"],
};

export default nextConfig;
