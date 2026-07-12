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
  status: "pending" | "approved" | "rejected";
  timestamp: string;
}

// Set up file storage paths (uses system temp folder in Serverless lambdas, and workspace in local dev)
const isVercel = process.env.VERCEL === "1";
const dbFolder = isVercel ? "/tmp" : path.join(process.cwd(), "src/data");
const dbPath = path.join(dbFolder, "donationsDb.json");

// Ensure database file exists with initial empty array
function ensureDbExists() {
  if (!isVercel && !fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify([], null, 2), "utf-8");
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
