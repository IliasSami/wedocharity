import fs from "fs";
import path from "path";

export interface Donation {
  id: string;
  name: string;
  email: string;
  phone: string;
  amount: number;
  projectId: string;
  projectName: string;
  paymentMethod: "bkash" | "nagad" | "upay" | "bank" | "piprapay";
  transactionId: string;
  screenshotFile?: string;
  status: "pending" | "approved" | "rejected";
  timestamp: string;
}

const isVercel = process.env.VERCEL === "1";
const dbFolder = isVercel ? "/tmp" : path.join(process.cwd(), "src/data");
const dbPath = isVercel ? "/tmp/donationsDb.json" : path.join(dbFolder, "donationsDb.json");
const dbScreenshotsFolder = isVercel ? "/tmp/screenshots" : path.join(dbFolder, "screenshots");

function ensureDbExists() {
  if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2), "utf-8");
  }
  if (!fs.existsSync(dbScreenshotsFolder)) {
    fs.mkdirSync(dbScreenshotsFolder, { recursive: true });
  }
}

export function getDonations(): Donation[] {
  try {
    ensureDbExists();
    const data = fs.readFileSync(dbPath, "utf-8");
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Error reading donations database:", err);
    return [];
  }
}

export function saveDonations(donations: Donation[]): boolean {
  try {
    ensureDbExists();
    fs.writeFileSync(dbPath, JSON.stringify(donations, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing to donations database:", err);
    return false;
  }
}

function sanitizeId(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, "");
}

export function saveScreenshot(id: string, base64Data: string): string | null {
  try {
    ensureDbExists();
    const safeId = sanitizeId(id);
    if (!safeId) return null;
    const fileName = `${safeId}.txt`;
    const filePath = path.join(dbScreenshotsFolder, fileName);
    fs.writeFileSync(filePath, base64Data, "utf-8");
    return fileName;
  } catch (err) {
    console.error("Error saving screenshot:", err);
    return null;
  }
}

export function getScreenshot(fileName: string): string | null {
  try {
    const safeName = path.basename(fileName);
    const filePath = path.join(dbScreenshotsFolder, safeName);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, "utf-8");
    }
  } catch (err) {
    console.error("Error reading screenshot:", err);
  }
  return null;
}

export function deleteScreenshot(fileName: string): boolean {
  try {
    const safeName = path.basename(fileName);
    const filePath = path.join(dbScreenshotsFolder, safeName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
  } catch (err) {
    console.error("Error deleting screenshot:", err);
  }
  return false;
}
