import { NextResponse } from "next/server";
import getDb from "@/lib/db";
import { decrypt } from "@/lib/crypto";

interface MessageRow {
  id: number;
  name_enc: string;
  email_enc: string;
  message_enc: string;
  read: number;
  created_at: string;
}

export async function GET() {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM messages ORDER BY id DESC").all() as unknown as MessageRow[];

  const messages = rows.map((row) => ({
    id: row.id,
    name: decrypt(row.name_enc),
    email: decrypt(row.email_enc),
    message: decrypt(row.message_enc),
    read: !!row.read,
    created_at: row.created_at,
  }));

  return NextResponse.json({ messages });
}
