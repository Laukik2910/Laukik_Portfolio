"use client";

import { useEffect, useState } from "react";

interface Message {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  created_at: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);

  async function load() {
    const res = await fetch("/api/admin/messages");
    const data = await res.json();
    setMessages(data.messages || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleRead(id: number, read: boolean) {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this message?")) return;
    await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="font-display text-2xl">Messages</h1>
      <p className="mt-1 text-sm text-[var(--text-tertiary)]">
        Stored encrypted at rest, decrypted only here for you.
      </p>

      <div className="mt-6 flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-lg border p-4 ${msg.read ? "border-[var(--border)] bg-[var(--surface)]" : "border-[var(--accent)] bg-[var(--surface-2)]"}`}
          >
            <div className="flex items-center justify-between">
              <p className="font-medium">{msg.name} &middot; <span className="text-[var(--text-tertiary)]">{msg.email}</span></p>
              <p className="text-xs text-[var(--text-tertiary)]">{msg.created_at}</p>
            </div>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">{msg.message}</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => toggleRead(msg.id, !msg.read)}
                className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm hover:border-[var(--accent)]"
              >
                Mark as {msg.read ? "unread" : "read"}
              </button>
              <button
                onClick={() => handleDelete(msg.id)}
                className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm text-red-400 hover:border-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {messages.length === 0 ? <p className="text-sm text-[var(--text-tertiary)]">No messages yet.</p> : null}
      </div>
    </div>
  );
}
