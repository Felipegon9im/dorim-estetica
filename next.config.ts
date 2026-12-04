import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Há um package-lock.json vazio na pasta de cima; fixa a raiz neste projeto.
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
