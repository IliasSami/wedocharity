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
  paymentMethod: "bkash" | "nagad" | "upay" | "bank";
  transactionId: string;
  screenshotFile?: string;
  status: "pending" | "approved" | "rejected";
  timestamp: string;
}

// Storage strategy: In local dev, we use the local filesystem. 
// On Vercel, the filesystem is ephemeral (/tmp). 
// TODO: Implement Vercel KV or Postgres database for production.
const isVercel = process.env.VERCEL === "1";
const dbFolder = path.join(process.cwd(), "src/data");
const dbPath = path.join(dbFolder, "donationsDb.json");
const dbScreenshotsFolder = path.join(dbFolder, "screenshots");

// Ensure database file exists with initial empty array
function ensureDbExists() {
  if (!isVercel && !fs.existsSync(dbFolder)) {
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
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading donations database:", err);
    return [];
  }
}

export function saveDonations(donations: Donation[]): boolean {
  if (isVercel) {
    console.error("FATAL: Cannot write to file system in Vercel Serverless environment. Database storage failed. TODO: Implement Vercel KV.");
    return false;
  }
  try {
    ensureDbExists();
    fs.writeFileSync(dbPath, JSON.stringify(donations, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("Error writing to donations database:", err);
    return false;
  }
}

export function getApprovedDonationsTotal(): number {
  const donations = getDonations();
  return donations
    .filter(d => d.status === "approved")
    .reduce((sum, d) => sum + d.amount, 0);
}

export function saveScreenshot(id: string, base64Data: string): string | null {
  if (isVercel) {
    console.error("FATAL: Cannot save screenshots to file system in Vercel Serverless environment. TODO: Implement Vercel Blob or AWS S3.");
    return null;
  }
  try {
    ensureDbExists();
    const fileName = `${id}.txt`;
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
    const filePath = path.join(dbScreenshotsFolder, fileName);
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
    const filePath = path.join(dbScreenshotsFolder, fileName);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
  } catch (err) {
    console.error("Error deleting screenshot:", err);
  }
  return false;
}
