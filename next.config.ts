import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services",
        destination: "/colorectal-surgery",
        permanent: true,
      },
      {
        source: "/insights",
        destination: "/",
        permanent: true,
      },
      {
        source: "/insights/:path*",
        destination: "/",
        permanent: true,
      },
      /**
       * SEO Step 3 — consolidate duplicate speciality URLs onto treatment hubs.
       * Query strings are preserved by Next.js redirect handling.
       */
      {
        source: "/specialities/laparoscopic-surgery",
        destination: "/laparoscopic-surgery",
        permanent: true,
      },
      {
        source: "/specialities/bariatric-surgery",
        destination: "/laparoscopic-surgery/bariatric-surgery",
        permanent: true,
      },
      {
        source: "/specialities/abdominal-wall-reconstruction",
        destination: "/hernia-surgery/abdominal-wall-reconstruction",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
