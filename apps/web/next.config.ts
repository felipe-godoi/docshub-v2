import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@docshub/ui", "@docshub/domain"],
};

export default nextConfig;
