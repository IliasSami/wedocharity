import fs from "fs";
import path from "path";

interface OtpRecord {
  email: string;
  code: string;
  expiresAt: number;
}

interface SessionRecord {
  token: string;
  email: string;
  expiresAt: number;
}

interface DbSchema {
  otps: OtpRecord[];
  sessions: SessionRecord[];
}

const isVercel = process.env.VERCEL === "1";
const dbFolder = isVercel ? "/tmp" : path.join(process.cwd(), "src/data");
const dbPath = path.join(dbFolder, "sessionsDb.json");

function ensureDbExists() {
  if (!isVercel && !fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ otps: [], sessions: [] }, null, 2), "utf-8");
  }
}

function readDb(): DbSchema {
  try {
    ensureDbExists();
    const data = fs.readFileSync(dbPath, "utf-8");
    const parsed = JSON.parse(data);
    return {
      otps: parsed.otps || [],
      sessions: parsed.sessions || []
    };
  } catch (err) {
    return { otps: [], sessions: [] };
  }
}

function writeDb(db: DbSchema) {
  try {
    ensureDbExists();
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed writing session database:", err);
  }
}

export function generateOTP(email: string): string {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 5 * 60 * 1000; // Expires in 5 minutes

  const db = readDb();
  db.otps = db.otps.filter(r => r.email !== email);
  db.otps.push({ email, code, expiresAt });
  writeDb(db);

  return code;
}

export function verifyOTP(email: string, code: string): boolean {
  const db = readDb();
  const record = db.otps.find(r => r.email === email && r.code === code);

  if (!record) return false;

  if (Date.now() > record.expiresAt) {
    return false;
  }

  // Single-use constraint: Remove code on use
  db.otps = db.otps.filter(r => !(r.email === email && r.code === code));
  writeDb(db);

  return true;
}

export function createSession(email: string): string {
  const token = "WDC_SES_" + Math.random().toString(36).substring(2, 18).toUpperCase();
  const expiresAt = Date.now() + 2 * 60 * 60 * 1000; // Expires in 2 hours

  const db = readDb();
  db.sessions.push({ token, email, expiresAt });
  writeDb(db);

  return token;
}

export function isValidSession(token: string): boolean {
  const db = readDb();
  const record = db.sessions.find(s => s.token === token);

  if (!record) return false;

  if (Date.now() > record.expiresAt) {
    // Cleanup expired session
    db.sessions = db.sessions.filter(s => s.token !== token);
    writeDb(db);
    return false;
  }

  return true;
}

export function destroySession(token: string) {
  const db = readDb();
  db.sessions = db.sessions.filter(s => s.token !== token);
  writeDb(db);
}
