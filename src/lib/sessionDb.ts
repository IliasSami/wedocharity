import crypto from "crypto";

const SECRET_KEY = process.env.ADMIN_PASSPHRASE || process.env.RESEND_API_KEY || "WDC_SECRET_SALT_2026";

export function generateOTP(email: string): { code: string; signature: string } {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes validity

  const payload = `${email.toLowerCase()}:${code}:${expiresAt}`;
  const hash = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");
  const signature = `${hash}.${expiresAt}`;

  return { code, signature };
}

export function verifyOTP(email: string, code: string, signature: string): boolean {
  try {
    const [hash, expiresAtStr] = signature.split(".");
    const expiresAt = parseInt(expiresAtStr, 10);

    if (Date.now() > expiresAt) {
      return false;
    }

    const payload = `${email.toLowerCase()}:${code}:${expiresAt}`;
    const expectedHash = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");

    return hash === expectedHash;
  } catch (e) {
    return false;
  }
}

export function createSession(email: string): string {
  const expiresAt = Date.now() + 2 * 60 * 60 * 1000; // 2 hours validity
  const payload = `${email.toLowerCase()}:${expiresAt}`;
  const hash = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");
  return `${hash}.${expiresAt}.${email.toLowerCase()}`;
}

export function isValidSession(token: string): boolean {
  try {
    const [hash, expiresAtStr, email] = token.split(".");
    const expiresAt = parseInt(expiresAtStr, 10);

    if (Date.now() > expiresAt) {
      return false;
    }

    const payload = `${email}:${expiresAt}`;
    const expectedHash = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");

    return hash === expectedHash;
  } catch (e) {
    return false;
  }
}
