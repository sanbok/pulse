/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // basePath set to /pulse when deploying to GitHub Pages; empty for Vercel/custom domain
  basePath: process.env.GITHUB_PAGES === "true" ? "/pulse" : "",
  images: { unoptimized: true },
};

export default nextConfig;
