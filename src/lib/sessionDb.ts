import crypto from "crypto";

const SECRET_KEY = "wdc_secure_hmac_sha256_cryptographic_private_salt_key_2026_9823748234_prod";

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
  return `${hash}|${expiresAt}|${email.toLowerCase()}`;
}

export function checkSessionError(token: string): string | null {
  try {
    const parts = token.split("|");
    if (parts.length !== 3) {
      return `Invalid token format (found ${parts.length} parts)`;
    }
    const [hash, expiresAtStr, email] = parts;
    const expiresAt = parseInt(expiresAtStr, 10);

    if (Date.now() > expiresAt) {
      return `Token expired at ${new Date(expiresAt).toISOString()} (current server time is ${new Date().toISOString()})`;
    }

    const payload = `${email}:${expiresAt}`;
    const expectedHash = crypto.createHmac("sha256", SECRET_KEY).update(payload).digest("hex");

    if (hash !== expectedHash) {
      return `Token hash verification mismatch`;
    }

    return null; // Valid!
  } catch (e: any) {
    return `Exception checking token: ${e.message}`;
  }
}

export function isValidSession(token: string): boolean {
  return checkSessionError(token) === null;
}
