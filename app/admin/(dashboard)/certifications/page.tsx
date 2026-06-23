"use client";

import { useEffect, useState } from "react";
import FileUploadInput from "@/components/FileUploadInput";

interface Cert {
  id: number;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url: string;
  image_url: string;
  description: string;
}

const emptyForm = { title: "", issuer: "", issue_date: "", credential_url: "", image_url: "", description: "" };

export default function AdminCertificationsPage() {
  const [certs, setCerts] = useState<Cert[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/certifications");
    const data = await res.json();
    setCerts(data.certifications || []);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function startEdit(cert: Cert) {
    setEditingId(cert.id);
    setForm({
      title: cert.title,
      issuer: cert.issuer,
      issue_date: cert.issue_date,
      credential_url: cert.credential_url,
      image_url: cert.image_url,
      description: cert.description,
    });
    setShowForm(true);
  }

  async function handleSave() {
    if (editingId) {
      await fetch(`/api/admin/certifications/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/certifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setShowForm(false);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this certification?")) return;
    await fetch(`/api/admin/certifications/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Certifications</h1>
        <button onClick={startNew} className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)]">
          + New certification
        </button>
      </div>

      {showForm ? (
        <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="mb-4">
            <FileUploadInput label="Certificate image" value={form.image_url} onChange={(v) => setForm({ ...form, image_url: v })} accept="image/*" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
            <Input label="Issuer" value={form.issuer} onChange={(v) => setForm({ ...form, issuer: v })} />
            <Input label="Issue date" value={form.issue_date} onChange={(v) => setForm({ ...form, issue_date: v })} placeholder="Jun 2026" />
            <Input label="Credential URL" value={form.credential_url} onChange={(v) => setForm({ ...form, credential_url: v })} />
          </div>
          <div className="mt-4">
            <label className="mb-1 block text-sm text-[var(--text-secondary)]">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div className="mt-6 flex gap-3">
            <button onClick={handleSave} disabled={!form.title} className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)] disabled:opacity-50">
              Save
            </button>
            <button onClick={() => setShowForm(false)} className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm">
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3">
        {certs.map((cert) => (
          <div key={cert.id} className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
            <div>
              <p className="font-medium">{cert.title}</p>
              <p className="text-sm text-[var(--text-tertiary)]">{cert.issuer} {cert.issue_date ? `· ${cert.issue_date}` : ""}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(cert)} className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm hover:border-[var(--accent)]">Edit</button>
              <button onClick={() => handleDelete(cert.id)} className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm text-red-400 hover:border-red-400">Delete</button>
            </div>
          </div>
        ))}
        {certs.length === 0 ? <p className="text-sm text-[var(--text-tertiary)]">No certifications yet.</p> : null}
      </div>
    </div>
  );
}

function Input({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
      />
    </div>
  );
}
