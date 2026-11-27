import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Banderas servidas por flagcdn.com
    remotePatterns: [{ protocol: "https", hostname: "flagcdn.com" }],
  },
  turbopack: {
    // Evita que Turbopack tome un package-lock.json de una carpeta superior
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
