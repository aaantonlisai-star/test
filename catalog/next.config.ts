import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  basePath: "/catalog",
  serverExternalPackages: ["puppeteer-core", "pg"],
};

export default nextConfig;
