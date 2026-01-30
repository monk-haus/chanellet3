import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 'export' forces Next.js to build a static HTML folder ('out') 
    which your hosting provider is looking for.
  */
  output: "export",

  reactCompiler: true,

  images: {
    /* Required for static export. 
      Disables the default Next.js server-side image processing.
    */
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
};

export default nextConfig;