import { NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function GET() {
  const db = getDb();
  const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get();
  const skills = db.prepare("SELECT * FROM skills ORDER BY sort_order ASC, id ASC").all();
  return NextResponse.json({ profile, skills });
}
