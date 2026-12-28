import type { NextConfig } from "next";

// Static export for GitHub Pages (https://nathanfant.github.io)
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
