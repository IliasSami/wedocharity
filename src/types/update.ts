export interface Update {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  category: "Announcements" | "Field Report" | "Financials" | "Milestone";
  excerpt: string;
  content: string; // Markdown or raw text
  images?: string[];
  tags?: string[];
  projectId?: string; // Optional link to a specific project
}
