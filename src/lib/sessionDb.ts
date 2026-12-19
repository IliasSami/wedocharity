import crypto from "crypto";
import type { NextResponse } from "next/server";

export const ADMIN_EMAIL = "ilias@wedocharity.com";
export const ADMIN_COOKIE_NAME = "wdc_admin_session";

// Never store a static secret in source control.
// In production, configure ADMIN_SESSION_SECRET (or SESSION_SECRET) in Vercel environment variables.
// When unset, generate a process-local random secret so unauthenticated callers can never forge tokens from public source.
const EPHEMERAL_RUNTIME_SECRET = crypto.randomBytes(32).toString("hex");

function getSecretKey(): string {
  const envSecret =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SESSION_SECRET ||
    (process.env.NODE_ENV !== "production"
      ? "wdc_local_dev_only_ephemeral_hmac_key_do_not_use_in_prod"
      : "");
  return envSecret || EPHEMERAL_RUNTIME_SECRET;
}

function safeHexEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
  } catch {
    return false;
  }
}

export function hashBackupKey(rawKey: string): string {
  return crypto
    .createHash("sha256")
    .update(`wdc-backup-v2:${rawKey.trim().toUpperCase()}`)
    .digest("hex");
}

export function generateOTP(email: string): { code: string; signature: string } {
  const code = crypto.randomInt(100000, 1000000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity

  const payload = `${email.toLowerCase()}:${code}:${expiresAt}`;
  const hash = crypto.createHmac("sha256", getSecretKey()).update(payload).digest("hex");
  const signature = `${hash}.${expiresAt}`;

  return { code, signature };
}

export function verifyOTP(email: string, code: string, signature: string): boolean {
  try {
    const [hash, expiresAtStr] = signature.split(".");
    const expiresAt = parseInt(expiresAtStr, 10);
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      return false;
    }

    const payload = `${email.toLowerCase()}:${code}:${expiresAt}`;
    const expectedHash = crypto
      .createHmac("sha256", getSecretKey())
      .update(payload)
      .digest("hex");

    return safeHexEqual(hash, expectedHash);
  } catch {
    return false;
  }
}

export function createSession(email: string): string {
  const normalized = email.trim().toLowerCase();
  const expiresAt = Date.now() + 2 * 60 * 60 * 1000; // 2 hours validity
  const payload = `${normalized}:${expiresAt}`;
  const hash = crypto.createHmac("sha256", getSecretKey()).update(payload).digest("hex");
  return `${hash}|${expiresAt}|${normalized}`;
}

export function checkSessionError(token: string): string | null {
  try {
    if (!token) return "Missing session token";
    const parts = token.split("|");
    if (parts.length !== 3) {
      return `Invalid token format`;
    }
    const [hash, expiresAtStr, email] = parts;
    const expiresAt = parseInt(expiresAtStr, 10);

    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      return `Session expired`;
    }

    if (email.toLowerCase() !== ADMIN_EMAIL) {
      return `Unauthorized principal`;
    }

    const payload = `${email.toLowerCase()}:${expiresAt}`;
    const expectedHash = crypto
      .createHmac("sha256", getSecretKey())
      .update(payload)
      .digest("hex");

    if (!safeHexEqual(hash, expectedHash)) {
      return `Session signature verification mismatch`;
    }

    return null;
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unknown error";
    return `Session validation error: ${msg}`;
  }
}

export function extractTokenFromRequest(req: Request, bodyToken?: string): string | null {
  const authHeader = req.headers.get("authorization") || "";
  if (authHeader.toLowerCase().startsWith("bearer ")) {
    const bearer = authHeader.slice(7).trim();
    if (bearer) return bearer;
  }

  const headerToken = req.headers.get("x-admin-token")?.trim();
  if (headerToken) return headerToken;

  try {
    const url = new URL(req.url);
    const queryToken = url.searchParams.get("token")?.trim();
    if (queryToken) return queryToken;
  } catch {
    // ignore URL parse error
  }

  const cookieHeader = req.headers.get("cookie") || "";
  if (cookieHeader) {
    for (const rawPart of cookieHeader.split(";")) {
      const [k, ...rest] = rawPart.trim().split("=");
      if (k === ADMIN_COOKIE_NAME && rest.length > 0) {
        const val = decodeURIComponent(rest.join("=")).trim();
        if (val) return val;
      }
    }
  }

  if (bodyToken && typeof bodyToken === "string" && bodyToken.trim()) {
    return bodyToken.trim();
  }

  return null;
}

export function requireAdminSession(
  req: Request,
  bodyToken?: string
): { ok: true; token: string } | { ok: false; error: string } {
  const token = extractTokenFromRequest(req, bodyToken);
  if (!token) {
    return { ok: false, error: "Authentication token is missing." };
  }
  const err = checkSessionError(token);
  if (err !== null) {
    return { ok: false, error: err };
  }
  return { ok: true, token };
}

export function attachSessionCookie(res: NextResponse, sessionToken: string): NextResponse {
  res.cookies.set(ADMIN_COOKIE_NAME, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 2 * 60 * 60,
  });
  return res;
}

export function clearSessionCookie(res: NextResponse): NextResponse {
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}

export function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
