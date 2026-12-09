import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Static export so the Vercel project can deploy the repo with a
     buildCommand + outputDirectory, matching the ivans-collision and
     color-matters-painting pattern. */
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
