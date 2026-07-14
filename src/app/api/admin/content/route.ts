import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { checkSessionError } from "@/lib/sessionDb";
import { getProjects, getUpdates, getConfig } from "@/lib/contentParser";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get("token");
    if (!token) {
      return NextResponse.json({ error: "Session token is missing" }, { status: 401 });
    }

    const errReason = checkSessionError(token);
    if (errReason !== null) {
      return NextResponse.json({ error: `Unauthorized: ${errReason}` }, { status: 401 });
    }

    const type = url.searchParams.get("type");
    const id = url.searchParams.get("id");
    const slug = url.searchParams.get("slug");
    const pageKey = url.searchParams.get("pageKey");

    if (type === "project" && id) {
      const filePath = path.join(process.cwd(), "content", "projects", `project-${id}.json`);
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        return NextResponse.json(JSON.parse(fileContent));
      }
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (type === "update" && slug) {
      const filePath = path.join(process.cwd(), "content", "updates", `${slug}.json`);
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        return NextResponse.json(JSON.parse(fileContent));
      }
      return NextResponse.json({ error: "Update not found" }, { status: 404 });
    }

    if (type === "page" && pageKey) {
      const filePath = path.join(process.cwd(), "content", "pages", `${pageKey}.json`);
      if (fs.existsSync(filePath)) {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        return NextResponse.json(JSON.parse(fileContent));
      }
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }

    // Default lists for dashboard
    const projects = getProjects();
    const updates = getUpdates();
    const config = getConfig();

    const pagesDir = path.join(process.cwd(), "content", "pages");
    const pagesArray: Array<{ key: string; [k: string]: any }> = [];
    if (fs.existsSync(pagesDir)) {
      const files = fs.readdirSync(pagesDir).filter(f => f.endsWith(".json"));
      for (const file of files) {
        const key = file.replace(".json", "");
        const data = JSON.parse(fs.readFileSync(path.join(pagesDir, file), "utf-8"));
        pagesArray.push({ key, ...data });
      }
    }

    return NextResponse.json({ projects, updates, pages: pagesArray, config });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to load content" }, { status: 500 });
  }
}
