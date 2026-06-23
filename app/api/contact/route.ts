import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";
import { encrypt } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      "INSERT INTO messages (name_enc, email_enc, message_enc) VALUES (?, ?, ?)"
    ).run(encrypt(String(name)), encrypt(String(email)), encrypt(String(message)));

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
