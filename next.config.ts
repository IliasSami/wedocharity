import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optimized for Vercel Hobby Free Tier:
  // 1. Pre-compressed .webp assets in public/ are served directly from Vercel Edge CDN
  //    with zero /_next/image transformation quota usage.
  // 2. Heavy .mp4 field videos stream directly from Cloudflare R2 CDN (zero Vercel FDT).
  // 3. Static generation (SSG) across all pages, projects, blogs, news, and pillars
  //    keeps runtime Serverless Function Invocations near zero.
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: [
      "@simplewebauthn/server",
      "lucide-react",
      "framer-motion",
      "three",
    ],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "wedocharity.com",
        port: "",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "pub-71a8f65ebded4b039b2330b002892a4b.r2.dev",
        port: "",
        pathname: "/projects/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="ai-catalog", </auth.md>; rel="service-doc", </.well-known/agent-skills/index.json>; rel="agent-skills", </llms.txt>; rel="llms-txt", </api/knowledge-graph>; rel="describedby"',
          },
          {
            key: "Vary",
            value: "Accept",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/projects/:all*(webp|jpg|jpeg|png|svg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/founders/:all*(webp|jpg|jpeg|png|svg)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/projects/:path*(.mp4)",
        destination:
          "https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/:path*.mp4",
      },
    ];
  },
  async redirects() {
    return [
      { source: "/projects/project-1", destination: "/projects/sirajganj-family-madrasa-eid-packages", permanent: true },
      { source: "/projects/project-10", destination: "/projects/project-ramadan-2025", permanent: true },
      { source: "/projects/project-11", destination: "/projects/tara-banu-house-repair-sanitary-toilet", permanent: true },
      { source: "/projects/project-12", destination: "/projects/project-mira", permanent: true },
      { source: "/projects/project-13", destination: "/projects/palestine-solidarity-fund", permanent: true },
      { source: "/projects/project-14", destination: "/projects/madrasa-led-lights-eid-ul-adha-children", permanent: true },
      { source: "/projects/project-15", destination: "/projects/madrasa-loudspeaker-for-hifz", permanent: true },
      { source: "/projects/project-16", destination: "/projects/project-winter-2025", permanent: true },
      { source: "/projects/project-17", destination: "/projects/rahela-chachi-house-construction", permanent: true },
      { source: "/projects/project-18", destination: "/projects/project-ramadan-2026", permanent: true },
      { source: "/projects/project-19", destination: "/projects/orphan-iftar-eid-gifts-ssc-2020-batch-collaboration", permanent: true },
      { source: "/projects/project-2", destination: "/projects/mr-benjamin-s-family-eye-surgery", permanent: true },
      { source: "/projects/project-3", destination: "/projects/dukhuni-aunty-annual-support", permanent: true },
      { source: "/projects/project-4", destination: "/projects/omar-faruk-university-enrollment", permanent: true },
      { source: "/projects/project-5", destination: "/projects/reshna-begum-backyard-renovation", permanent: true },
      { source: "/projects/project-6", destination: "/projects/madrasa-second-support-kushtia", permanent: true },
      { source: "/projects/project-7", destination: "/projects/project-winter-2024", permanent: true },
      { source: "/projects/project-8", destination: "/projects/sirajganj-madrasa-bookshelf-bedding-feast", permanent: true },
      { source: "/projects/project-9", destination: "/projects/mill-driver-family-annual-support", permanent: true },
    ];
  },
};

export default nextConfig;
