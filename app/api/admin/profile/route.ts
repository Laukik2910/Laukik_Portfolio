import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function GET() {
  const db = getDb();
  const row = db.prepare("SELECT * FROM profile WHERE id = 1").get();
  return NextResponse.json({ profile: row });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const db = getDb();

  const fields = [
    "name", "tagline", "bio", "location", "email", "phone",
    "linkedin_url", "github_url", "resume_url", "photo_url",
    "stat1_value", "stat1_label", "stat2_value", "stat2_label", "stat3_value", "stat3_label",
  ];

  const setClauses: string[] = [];
  const values: unknown[] = [];

  for (const field of fields) {
    if (field in body) {
      setClauses.push(`${field} = ?`);
      values.push(body[field]);
    }
  }

  if ("open_to_work" in body) {
    setClauses.push("open_to_work = ?");
    values.push(body.open_to_work ? 1 : 0);
  }

  if (setClauses.length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  setClauses.push("updated_at = CURRENT_TIMESTAMP");
  db.prepare(`UPDATE profile SET ${setClauses.join(", ")} WHERE id = 1`).run(...(values as []));

  return NextResponse.json({ success: true });
}
