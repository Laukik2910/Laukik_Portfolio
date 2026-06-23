import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM certifications ORDER BY sort_order ASC, id DESC").all();
  return NextResponse.json({ certifications: rows });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();

  if (!body.title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const result = db
    .prepare(
      `INSERT INTO certifications (title, issuer, issue_date, credential_url, image_url, description, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      body.title,
      body.issuer || "",
      body.issue_date || "",
      body.credential_url || "",
      body.image_url || "",
      body.description || "",
      body.sort_order || 0
    );

  return NextResponse.json({ id: Number(result.lastInsertRowid) });
}
