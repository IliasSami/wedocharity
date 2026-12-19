import type { NextConfig } from "next";

const CSP_DIRECTIVES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'inline-speculation-rules' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev https://i.ytimg.com https://*.ggpht.com https://maps.gstatic.com https://maps.googleapis.com",
  "media-src 'self' blob: https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev",
  "frame-src 'self' https://www.youtube-nocookie.com https://www.google.com https://maps.google.com",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev",
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  // Prevent Next.js from unshifting its internal 308 `/:path+/` redirect ahead of our 301s
  skipTrailingSlashRedirect: true,
  experimental: {
    globalNotFound: true,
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
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: CSP_DIRECTIVES,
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
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog", </.well-known/ai-catalog.json>; rel="ai-catalog", </.well-known/agent-card.json>; rel="agent-card", </auth.md>; rel="service-doc", </.well-known/agent-skills/index.json>; rel="agent-skills", </llms.txt>; rel="llms-txt", </api/knowledge-graph>; rel="describedby"',
          },
          {
            key: "Vary",
            value:
              "Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch",
          },
        ],
      },
      {
        source: "/projects/:path+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/founders/:path+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/brand/:path+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        // 410 Gone pruning for retired WordPress system, REST, feed & upload surfaces
        { source: "/wp-admin", destination: "/api/gone" },
        { source: "/wp-admin/:path*", destination: "/api/gone" },
        { source: "/wp-login.php", destination: "/api/gone" },
        { source: "/wp-cron.php", destination: "/api/gone" },
        { source: "/wp-signup.php", destination: "/api/gone" },
        { source: "/wp-trackback.php", destination: "/api/gone" },
        { source: "/xmlrpc.php", destination: "/api/gone" },
        { source: "/wp-content/:path*", destination: "/api/gone" },
        { source: "/wp-includes/:path*", destination: "/api/gone" },
        { source: "/wp-json", destination: "/api/gone" },
        { source: "/wp-json/:path*", destination: "/api/gone" },
        { source: "/comments/feed", destination: "/api/gone" },
        { source: "/comments/feed/:path*", destination: "/api/gone" },
        { source: "/feed", destination: "/api/gone" },
        { source: "/feed/:path*", destination: "/api/gone" },
        { source: "/:slug+/feed", destination: "/api/gone" },
      ],
      afterFiles: [
        // Direct .md sibling URLs for every root, nested, and localized page
        // (afterFiles runs AFTER static app routes like /auth.md and /okf/index.md)
        { source: "/index.md", destination: "/api/markdown?originalPath=/" },
        {
          source: "/:locale(bn|ar|es|fr|zh|hi|pt)/index.md",
          destination: "/api/markdown?originalPath=/:locale",
        },
        {
          source: "/:seg1.md",
          destination: "/api/markdown?originalPath=/:seg1",
        },
        {
          source: "/:seg1/:seg2.md",
          destination: "/api/markdown?originalPath=/:seg1/:seg2",
        },
        {
          source: "/:seg1/:seg2/:seg3.md",
          destination: "/api/markdown?originalPath=/:seg1/:seg2/:seg3",
        },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // Zero-cost Cloudflare R2 direct redirect for any relative .mp4 request (0 bytes Vercel Fast Data Transfer!)
      {
        source: "/projects/:project/:file.mp4",
        destination: "https://pub-71a8f65ebded4b039b2330b002892a4b.r2.dev/projects/:project/:file.mp4",
        statusCode: 301,
      },

      // 1. Exact Legacy WordPress & Intuitive Alias Slugs (from GSC Pages.csv & navigation aliases)
      { source: "/sample-page", destination: "/", statusCode: 301 },
      { source: "/sample-page/", destination: "/", statusCode: 301 },
      { source: "/team", destination: "/about/team", statusCode: 301 },
      { source: "/team/", destination: "/about/team", statusCode: 301 },
      { source: "/about/impact", destination: "/impact", statusCode: 301 },
      { source: "/about/impact/", destination: "/impact", statusCode: 301 },
      { source: "/impact/housing-wash-infrastructure", destination: "/impact/climate-resilience-housing", statusCode: 301 },
      { source: "/impact/housing-wash-infrastructure/", destination: "/impact/climate-resilience-housing", statusCode: 301 },
      { source: "/apply/emergency-aid", destination: "/apply", statusCode: 301 },
      { source: "/apply/emergency-aid/", destination: "/apply", statusCode: 301 },
      { source: "/apply/education-grants", destination: "/apply/micro-grants", statusCode: 301 },
      { source: "/apply/education-grants/", destination: "/apply/micro-grants", statusCode: 301 },
      { source: "/apply/daily-grants", destination: "/apply/micro-grants", statusCode: 301 },
      { source: "/grants", destination: "/apply/micro-grants", statusCode: 301 },
      { source: "/glossary", destination: "/faq", statusCode: 301 },
      { source: "/glossary/", destination: "/faq", statusCode: 301 },
      { source: "/author/:slug*", destination: "/about/team", statusCode: 301 },
      { source: "/category/:cat(winter.*)", destination: "/impact/climate-resilience-housing", statusCode: 301 },
      { source: "/category/:cat(winter.*)/:rest*", destination: "/impact/climate-resilience-housing", statusCode: 301 },
      { source: "/category/:cat(education.*)", destination: "/impact/education-access-opportunity", statusCode: 301 },
      { source: "/category/:cat(education.*)/:rest*", destination: "/impact/education-access-opportunity", statusCode: 301 },
      { source: "/category/:cat(ramadan.*)", destination: "/zakat", statusCode: 301 },
      { source: "/category/:cat(ramadan.*)/:rest*", destination: "/zakat", statusCode: 301 },
      { source: "/category/:slug*", destination: "/blog", statusCode: 301 },
      { source: "/tag/:slug*", destination: "/blog", statusCode: 301 },

      { source: "/project-1-eid-joy-for-madrasa-students-and-teachers-in-sirajganj", destination: "/projects/sirajganj-family-madrasa-eid-packages", statusCode: 301 },
      { source: "/project-2-supporting-al-madrasatul-arabiyatu-kushtia", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/project-3-supporting-dukhuni-and-her-family", destination: "/projects/dukhuni-aunty-annual-support", statusCode: 301 },
      { source: "/project-4-supporting-omar-faruks-university-enrollment", destination: "/projects/omar-faruk-university-enrollment", statusCode: 301 },
      { source: "/project-5-reshna-begum-porch-roof-repair", destination: "/projects/reshna-begum-backyard-renovation", statusCode: 301 },
      { source: "/project-6-winter-packages", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/project-7-kadamhata-school", destination: "/impact/education-access-opportunity", statusCode: 301 },
      { source: "/project-8-madrasa-bookshelf-rack", destination: "/projects/sirajganj-madrasa-bookshelf-bedding-feast", statusCode: 301 },
      { source: "/project-9-standing-with-the-helpless", destination: "/projects/mill-driver-family-annual-support", statusCode: 301 },
      { source: "/project-10-ramadan-eid-charity-initiatives", destination: "/projects/project-ramadan-2025", statusCode: 301 },
      { source: "/project-11-tara-banu-home-repair-sanitary-facilities", destination: "/projects/tara-banu-house-repair-sanitary-toilet", statusCode: 301 },
      { source: "/project-12-project-mira", destination: "/projects/project-mira", statusCode: 301 },
      { source: "/project-13-support-for-palestinian-families-completed", destination: "/projects/palestine-solidarity-fund", statusCode: 301 },
      { source: "/project-14-light-for-learning", destination: "/projects/madrasa-led-lights-eid-ul-adha-children", statusCode: 301 },
      { source: "/project-15-winter-relief-project-2025", destination: "/projects/project-winter-2025", statusCode: 301 },

      // 2. Wildcard Legacy WordPress `/project-N-*` Prefix Fallbacks (both slashless and trailing-slash)
      { source: "/:legacy(project-1-.*)/", destination: "/projects/sirajganj-family-madrasa-eid-packages", statusCode: 301 },
      { source: "/:legacy(project-1-.*)", destination: "/projects/sirajganj-family-madrasa-eid-packages", statusCode: 301 },
      { source: "/:legacy(project-2-mr-benjamin.*)/", destination: "/projects/mr-benjamin-s-family-eye-surgery", statusCode: 301 },
      { source: "/:legacy(project-2-mr-benjamin.*)", destination: "/projects/mr-benjamin-s-family-eye-surgery", statusCode: 301 },
      { source: "/:legacy(project-2-.*)/", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/:legacy(project-2-.*)", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/:legacy(project-3-.*)/", destination: "/projects/dukhuni-aunty-annual-support", statusCode: 301 },
      { source: "/:legacy(project-3-.*)", destination: "/projects/dukhuni-aunty-annual-support", statusCode: 301 },
      { source: "/:legacy(project-4-.*)/", destination: "/projects/omar-faruk-university-enrollment", statusCode: 301 },
      { source: "/:legacy(project-4-.*)", destination: "/projects/omar-faruk-university-enrollment", statusCode: 301 },
      { source: "/:legacy(project-5-.*)/", destination: "/projects/reshna-begum-backyard-renovation", statusCode: 301 },
      { source: "/:legacy(project-5-.*)", destination: "/projects/reshna-begum-backyard-renovation", statusCode: 301 },
      { source: "/:legacy(project-6-kushtia.*)/", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/:legacy(project-6-kushtia.*)", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/:legacy(project-6-.*)/", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/:legacy(project-6-.*)", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/:legacy(project-7-winter.*)/", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/:legacy(project-7-winter.*)", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/:legacy(project-7-.*)/", destination: "/impact/education-access-opportunity", statusCode: 301 },
      { source: "/:legacy(project-7-.*)", destination: "/impact/education-access-opportunity", statusCode: 301 },
      { source: "/:legacy(project-8-.*)/", destination: "/projects/sirajganj-madrasa-bookshelf-bedding-feast", statusCode: 301 },
      { source: "/:legacy(project-8-.*)", destination: "/projects/sirajganj-madrasa-bookshelf-bedding-feast", statusCode: 301 },
      { source: "/:legacy(project-9-.*)/", destination: "/projects/mill-driver-family-annual-support", statusCode: 301 },
      { source: "/:legacy(project-9-.*)", destination: "/projects/mill-driver-family-annual-support", statusCode: 301 },
      { source: "/:legacy(project-10-.*)/", destination: "/projects/project-ramadan-2025", statusCode: 301 },
      { source: "/:legacy(project-10-.*)", destination: "/projects/project-ramadan-2025", statusCode: 301 },
      { source: "/:legacy(project-11-.*)/", destination: "/projects/tara-banu-house-repair-sanitary-toilet", statusCode: 301 },
      { source: "/:legacy(project-11-.*)", destination: "/projects/tara-banu-house-repair-sanitary-toilet", statusCode: 301 },
      { source: "/:legacy(project-12-.*)/", destination: "/projects/project-mira", statusCode: 301 },
      { source: "/:legacy(project-12-.*)", destination: "/projects/project-mira", statusCode: 301 },
      { source: "/:legacy(project-13-.*)/", destination: "/projects/palestine-solidarity-fund", statusCode: 301 },
      { source: "/:legacy(project-13-.*)", destination: "/projects/palestine-solidarity-fund", statusCode: 301 },
      { source: "/:legacy(project-14-.*)/", destination: "/projects/madrasa-led-lights-eid-ul-adha-children", statusCode: 301 },
      { source: "/:legacy(project-14-.*)", destination: "/projects/madrasa-led-lights-eid-ul-adha-children", statusCode: 301 },
      { source: "/:legacy(project-15-loudspeaker.*)/", destination: "/projects/madrasa-loudspeaker-for-hifz", statusCode: 301 },
      { source: "/:legacy(project-15-loudspeaker.*)", destination: "/projects/madrasa-loudspeaker-for-hifz", statusCode: 301 },
      { source: "/:legacy(project-15-.*)/", destination: "/projects/project-winter-2025", statusCode: 301 },
      { source: "/:legacy(project-15-.*)", destination: "/projects/project-winter-2025", statusCode: 301 },
      { source: "/:legacy(project-16-.*)/", destination: "/projects/project-winter-2025", statusCode: 301 },
      { source: "/:legacy(project-16-.*)", destination: "/projects/project-winter-2025", statusCode: 301 },
      { source: "/:legacy(project-17-.*)/", destination: "/projects/rahela-chachi-house-construction", statusCode: 301 },
      { source: "/:legacy(project-17-.*)", destination: "/projects/rahela-chachi-house-construction", statusCode: 301 },
      { source: "/:legacy(project-18-.*)/", destination: "/projects/project-ramadan-2026", statusCode: 301 },
      { source: "/:legacy(project-18-.*)", destination: "/projects/project-ramadan-2026", statusCode: 301 },
      { source: "/:legacy(project-19-.*)/", destination: "/projects/orphan-iftar-eid-gifts-ssc-2020-batch-collaboration", statusCode: 301 },
      { source: "/:legacy(project-19-.*)", destination: "/projects/orphan-iftar-eid-gifts-ssc-2020-batch-collaboration", statusCode: 301 },

      // 3. Early Next.js `/projects/project-1..20` Slugs
      { source: "/projects/project-1", destination: "/projects/sirajganj-family-madrasa-eid-packages", statusCode: 301 },
      { source: "/projects/project-2", destination: "/projects/mr-benjamin-s-family-eye-surgery", statusCode: 301 },
      { source: "/projects/project-3", destination: "/projects/dukhuni-aunty-annual-support", statusCode: 301 },
      { source: "/projects/project-4", destination: "/projects/omar-faruk-university-enrollment", statusCode: 301 },
      { source: "/projects/project-5", destination: "/projects/reshna-begum-backyard-renovation", statusCode: 301 },
      { source: "/projects/project-6", destination: "/projects/madrasa-second-support-kushtia", statusCode: 301 },
      { source: "/projects/project-7", destination: "/projects/project-winter-2024", statusCode: 301 },
      { source: "/projects/project-8", destination: "/projects/sirajganj-madrasa-bookshelf-bedding-feast", statusCode: 301 },
      { source: "/projects/project-9", destination: "/projects/mill-driver-family-annual-support", statusCode: 301 },
      { source: "/projects/project-10", destination: "/projects/project-ramadan-2025", statusCode: 301 },
      { source: "/projects/project-11", destination: "/projects/tara-banu-house-repair-sanitary-toilet", statusCode: 301 },
      { source: "/projects/project-12", destination: "/projects/project-mira", statusCode: 301 },
      { source: "/projects/project-13", destination: "/projects/palestine-solidarity-fund", statusCode: 301 },
      { source: "/projects/project-14", destination: "/projects/madrasa-led-lights-eid-ul-adha-children", statusCode: 301 },
      { source: "/projects/project-15", destination: "/projects/madrasa-loudspeaker-for-hifz", statusCode: 301 },
      { source: "/projects/project-16", destination: "/projects/project-winter-2025", statusCode: 301 },
      { source: "/projects/project-17", destination: "/projects/rahela-chachi-house-construction", statusCode: 301 },
      { source: "/projects/project-18", destination: "/projects/project-ramadan-2026", statusCode: 301 },
      { source: "/projects/project-19", destination: "/projects/orphan-iftar-eid-gifts-ssc-2020-batch-collaboration", statusCode: 301 },
      { source: "/projects/project-20", destination: "/impact/education-access-opportunity", statusCode: 301 },

      // 4. Single-Hop Trailing-Slash Canonicalizer (runs AFTER all legacy rules)
      { source: "/:path+/", destination: "/:path+", statusCode: 301 },
    ];
  },
};

export default nextConfig;
