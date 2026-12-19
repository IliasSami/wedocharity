import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { requireAdminSession } from "@/lib/sessionDb";
import {
  getProjects,
  getUpdates,
  getBlogs,
  getNews,
  getConfig,
} from "@/lib/contentParser";
import { getInquiries, getAidNominations } from "@/lib/submissionsDb";

export async function GET(req: Request) {
  try {
    const auth = requireAdminSession(req);
    if (!auth.ok) {
      return NextResponse.json({ error: `Unauthorized: ${auth.error}` }, { status: 401 });
    }

    const url = new URL(req.url);
    const type = url.searchParams.get("type");
    const id = path.basename(url.searchParams.get("id") || "");
    const slug = path.basename(url.searchParams.get("slug") || "");
    const pageKey = path.basename(url.searchParams.get("pageKey") || "");

    if (type === "project" && id) {
      const filePath = path.join(process.cwd(), "content", "projects", `project-${id}.json`);
      if (fs.existsSync(filePath)) {
        return NextResponse.json(JSON.parse(fs.readFileSync(filePath, "utf-8")));
      }
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    if (type === "update" && slug) {
      const filePath = path.join(process.cwd(), "content", "updates", `${slug}.json`);
      if (fs.existsSync(filePath)) {
        return NextResponse.json(JSON.parse(fs.readFileSync(filePath, "utf-8")));
      }
      return NextResponse.json({ error: "Update not found" }, { status: 404 });
    }

    if (type === "blog" && slug) {
      const filePath = path.join(process.cwd(), "content", "blogs", `${slug}.json`);
      if (fs.existsSync(filePath)) {
        return NextResponse.json(JSON.parse(fs.readFileSync(filePath, "utf-8")));
      }
      return NextResponse.json({ error: "Blog article not found" }, { status: 404 });
    }

    if (type === "news" && slug) {
      const filePath = path.join(process.cwd(), "content", "news", `${slug}.json`);
      if (fs.existsSync(filePath)) {
        return NextResponse.json(JSON.parse(fs.readFileSync(filePath, "utf-8")));
      }
      return NextResponse.json({ error: "News item not found" }, { status: 404 });
    }

    if (type === "page" && pageKey) {
      const filePath = path.join(process.cwd(), "content", "pages", `${pageKey}.json`);
      if (fs.existsSync(filePath)) {
        return NextResponse.json(JSON.parse(fs.readFileSync(filePath, "utf-8")));
      }
      return NextResponse.json({ error: "Page not found" }, { status: 404 });
    }

    const projects = getProjects();
    const updates = getUpdates();
    const blogs = getBlogs();
    const news = getNews();
    const config = getConfig();
    const inquiries = getInquiries();
    const aidNominations = getAidNominations();

    const pagesDir = path.join(process.cwd(), "content", "pages");
    const pagesArray: Array<{ key: string; [k: string]: any }> = [];
    if (fs.existsSync(pagesDir)) {
      const files = fs.readdirSync(pagesDir).filter((f) => f.endsWith(".json"));
      for (const file of files) {
        const key = file.replace(".json", "");
        const data = JSON.parse(fs.readFileSync(path.join(pagesDir, file), "utf-8"));
        pagesArray.push({ key, ...data });
      }
    }

    return NextResponse.json({
      projects,
      updates,
      blogs: blogs.map((b) => ({
        id: b.id,
        slug: b.slug,
        title: b.title,
        clusterLabel: b.clusterLabel,
        publishedAt: b.publishedAt,
        readingTimeMinutes: b.readingTimeMinutes,
      })),
      news: news.map((n) => ({
        id: n.id,
        slug: n.slug,
        title: n.title,
        category: n.category,
        publishedAt: n.publishedAt,
      })),
      pages: pagesArray,
      config,
      inquiries,
      aidNominations,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to load content" },
      { status: 500 }
    );
  }
}
