import { NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function GET() {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM projects WHERE status = 'published' ORDER BY sort_order ASC, id DESC")
    .all();
  return NextResponse.json({ projects: rows });
}
