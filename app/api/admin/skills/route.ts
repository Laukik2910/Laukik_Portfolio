import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM skills ORDER BY sort_order ASC, id ASC").all();
  return NextResponse.json({ skills: rows });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const db = getDb();

  if (!body.name) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const result = db
    .prepare("INSERT INTO skills (name, category, sort_order) VALUES (?, ?, ?)")
    .run(body.name, body.category || "", body.sort_order || 0);

  return NextResponse.json({ id: Number(result.lastInsertRowid) });
}
