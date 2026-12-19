import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ADMIN_AUTH_PATHS = new Set([
  "/api/admin/otp/send",
  "/api/admin/otp/verify",
  "/api/admin/passkey/login/options",
  "/api/admin/passkey/login/verify",
  "/api/admin/backup-key/verify",
  "/api/admin/logout",
]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Agentic Markdown Content Negotiation (Accept: text/markdown)
  // Triggered ONLY when the incoming request carries Accept: text/markdown (see matcher.has below),
  // so 100% of ordinary browser HTML pageviews hit static Edge CDN with zero function invocations.
  if (
    !pathname.startsWith("/api/") &&
    !pathname.startsWith("/admin") &&
    !pathname.startsWith("/.well-known/") &&
    !pathname.endsWith(".md")
  ) {
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/markdown") && !accept.includes("text/html")) {
      const url = request.nextUrl.clone();
      url.pathname = "/api/markdown";
      url.searchParams.set("originalPath", pathname);
      const res = NextResponse.rewrite(url);
      res.headers.set("Vary", "Accept");
      return res;
    }
  }

  // 2. Defense-in-depth header hygiene on /api/admin/*
  if (pathname.startsWith("/api/admin/")) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "no-store, max-age=0");
    res.headers.set("X-Robots-Tag", "noindex, nofollow");

    if (PUBLIC_ADMIN_AUTH_PATHS.has(pathname)) {
      return res;
    }

    // For GET requests on protected /api/admin/* routes, verify a credential carrier exists up front.
    // Route handlers perform full cryptographic HMAC verification across headers, cookies, query, and JSON body.
    if (request.method === "GET") {
      const hasToken =
        Boolean(request.headers.get("authorization")) ||
        Boolean(request.headers.get("x-admin-token")) ||
        Boolean(request.nextUrl.searchParams.get("token")) ||
        Boolean(request.cookies.get("wdc_admin_session")?.value);

      if (!hasToken) {
        return NextResponse.json(
          { error: "Authentication required" },
          {
            status: 401,
            headers: {
              "Cache-Control": "no-store, max-age=0",
              "X-Robots-Tag": "noindex, nofollow",
            },
          }
        );
      }
    }

    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Only invoke proxy for public pages when an AI agent explicitly requests Markdown
    {
      source:
        "/((?!api|_next/static|_next/image|admin|\\.well-known|favicon.ico|.*\\.(?:webp|jpg|jpeg|png|svg|ico|mp4|xml|txt|json|md)$).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
    // Protect admin API routes with no-store & preflight token checks
    "/api/admin/:path*",
  ],
};
