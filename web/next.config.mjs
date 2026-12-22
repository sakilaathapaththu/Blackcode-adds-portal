/** @type {import('next').NextConfig} */
const nextConfig = {
  // the repo root has its own lockfile; keep Next scoped to this app
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
