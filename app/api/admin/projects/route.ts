import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM projects ORDER BY sort_order ASC, id DESC").all();
  return NextResponse.json({ projects: rows });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();

  const title = (body.title || "").trim();
  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  let slug = slugify(body.slug || title);
  const existing = db.prepare("SELECT id FROM projects WHERE slug = ?").get(slug);
  if (existing) slug = `${slug}-${Date.now()}`;

  const result = db
    .prepare(
      `INSERT INTO projects
        (slug, title, subtitle, category, cover_emoji, image_url, summary, problem, approach, artifacts, estimation, outcome, tech_tags, external_url, repo_url, featured, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      title,
      body.subtitle || "",
      body.category || "",
      body.cover_emoji || "",
      body.image_url || "",
      body.summary || "",
      body.problem || "",
      body.approach || "",
      body.artifacts || "",
      body.estimation || "",
      body.outcome || "",
      body.tech_tags || "",
      body.external_url || "",
      body.repo_url || "",
      body.featured ? 1 : 0,
      body.status || "draft",
      body.sort_order || 0
    );

  return NextResponse.json({ id: Number(result.lastInsertRowid), slug });
}
