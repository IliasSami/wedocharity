import fs from "fs";
import path from "path";

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface AidNomination {
  id: string;
  applicantName: string;
  applicantRole: string;
  phone: string;
  email?: string;
  district: string;
  villageOrUnion: string;
  track: string;
  estimatedNeedBdt: number;
  householdSummary: string;
  status: "submitted" | "under_review" | "verified";
  createdAt: string;
}

const isVercel = process.env.VERCEL === "1";
const dataDir = isVercel ? "/tmp" : path.join(process.cwd(), "src/data");
const contactPath = path.join(dataDir, "inquiriesDb.json");
const applyPath = path.join(dataDir, "aidApplicationsDb.json");

function ensureFile(filePath: string) {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]", "utf-8");
  }
}

export function getInquiries(): ContactInquiry[] {
  try {
    ensureFile(contactPath);
    const parsed = JSON.parse(fs.readFileSync(contactPath, "utf-8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(inquiry: ContactInquiry): boolean {
  try {
    const current = getInquiries();
    current.unshift(inquiry);
    fs.writeFileSync(contactPath, JSON.stringify(current.slice(0, 500), null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}

export function getAidNominations(): AidNomination[] {
  try {
    ensureFile(applyPath);
    const parsed = JSON.parse(fs.readFileSync(applyPath, "utf-8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAidNomination(nomination: AidNomination): boolean {
  try {
    const current = getAidNominations();
    current.unshift(nomination);
    fs.writeFileSync(applyPath, JSON.stringify(current.slice(0, 500), null, 2), "utf-8");
    return true;
  } catch {
    return false;
  }
}
