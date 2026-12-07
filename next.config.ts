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
       * Consolidate duplicate speciality URLs onto treatment hubs.
       * Query strings are preserved by Next.js redirect handling.
       */
      {
        source: "/specialities/laparoscopic-surgery",
        destination: "/laparoscopic-surgery",
        permanent: true,
      },
      {
        source: "/specialities/laparoscopic-hernia-surgery",
        destination: "/hernia-surgery/laparoscopic-hernia-surgery",
        permanent: true,
      },
      {
        source: "/specialities/laparoscopic-colorectal-surgery",
        destination: "/colorectal-surgery",
        permanent: true,
      },
      {
        source: "/specialities/bariatric-surgery",
        destination: "/laparoscopic-surgery/bariatric-surgery",
        permanent: true,
      },
      {
        source: "/specialities/laparoscopic-hpb-surgery",
        destination: "/laparoscopic-surgery/hpb-surgery",
        permanent: true,
      },
      {
        source: "/specialities/abdominal-wall-reconstruction",
        destination: "/hernia-surgery/abdominal-wall-reconstruction",
        permanent: true,
      },
      {
        source: "/specialities/laparoscopic-hiatus-hernia-surgery",
        destination: "/specialities/gastrointestinal-surgery",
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
