import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";
import { encrypt } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }

    // Try to store encrypted copy (works locally; on serverless hosts like Vercel
    // this may not persist between requests, so email below is the reliable channel).
    try {
      const db = getDb();
      db.prepare(
        "INSERT INTO messages (name_enc, email_enc, message_enc) VALUES (?, ?, ?)"
      ).run(encrypt(String(name)), encrypt(String(email)), encrypt(String(message)));
    } catch {
      // ignore storage failure, email is the primary delivery method
    }

    // Send email notification via Resend
    const apiKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.CONTACT_NOTIFY_EMAIL;

    if (apiKey && notifyEmail) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [notifyEmail],
            reply_to: String(email),
            subject: `New portfolio message from ${name}`,
            text: `From: ${name} <${email}>\n\n${message}`,
          }),
        });
      } catch {
        // email send failed, but we don't want to fail the user's submission for it
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}