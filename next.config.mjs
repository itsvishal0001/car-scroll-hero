/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath: "/car-scroll-hero",
  assetPrefix: "/car-scroll-hero/",
};

export default nextConfig;