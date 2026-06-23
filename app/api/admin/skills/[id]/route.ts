import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json();
  const db = getDb();

  const fields = ["name", "category", "sort_order"];
  const setClauses: string[] = [];
  const values: unknown[] = [];

  for (const field of fields) {
    if (field in body) {
      setClauses.push(`${field} = ?`);
      values.push(body[field]);
    }
  }

  if (setClauses.length === 0) {
    return NextResponse.json({ error: "No fields to update" }, { status: 400 });
  }

  values.push(id);
  db.prepare(`UPDATE skills SET ${setClauses.join(", ")} WHERE id = ?`).run(...(values as []));

  return NextResponse.json({ success: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const db = getDb();
  db.prepare("DELETE FROM skills WHERE id = ?").run(id);
  return NextResponse.json({ success: true });
}
