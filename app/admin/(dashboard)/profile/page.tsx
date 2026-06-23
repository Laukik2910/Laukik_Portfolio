"use client";

import { useEffect, useState } from "react";
import FileUploadInput from "@/components/FileUploadInput";

interface ProfileForm {
  name: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  linkedin_url: string;
  github_url: string;
  resume_url: string;
  photo_url: string;
  open_to_work: boolean;
  stat1_value: string;
  stat1_label: string;
  stat2_value: string;
  stat2_label: string;
  stat3_value: string;
  stat3_label: string;
}

const empty: ProfileForm = {
  name: "", tagline: "", bio: "", location: "", email: "", phone: "",
  linkedin_url: "", github_url: "", resume_url: "", photo_url: "", open_to_work: true,
  stat1_value: "", stat1_label: "", stat2_value: "", stat2_label: "", stat3_value: "", stat3_label: "",
};

export default function AdminProfilePage() {
  const [form, setForm] = useState<ProfileForm>(empty);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/admin/profile")
      .then((r) => r.json())
      .then((data) => {
        if (data.profile) {
          setForm({ ...empty, ...data.profile, open_to_work: !!data.profile.open_to_work });
        }
      });
  }, []);

  function set<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSave() {
    await fetch("/api/admin/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl">Profile</h1>
      <p className="mt-1 text-sm text-[var(--text-tertiary)]">This powers the hero section and contact info.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <FileUploadInput label="Profile photo" value={form.photo_url} onChange={(v) => set("photo_url", v)} accept="image/*" />
        <FileUploadInput label="Resume (PDF)" value={form.resume_url} onChange={(v) => set("resume_url", v)} accept="application/pdf" isPdf />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Name" value={form.name} onChange={(v) => set("name", v)} />
        <Field label="Tagline" value={form.tagline} onChange={(v) => set("tagline", v)} />
      </div>
      <FieldArea label="Bio (6-7 lines, shown on hero)" value={form.bio} onChange={(v) => set("bio", v)} />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Location" value={form.location} onChange={(v) => set("location", v)} />
        <Field label="Email" value={form.email} onChange={(v) => set("email", v)} />
        <Field label="Phone" value={form.phone} onChange={(v) => set("phone", v)} />
        <Field label="Resume URL" value={form.resume_url} onChange={(v) => set("resume_url", v)} />
        <Field label="LinkedIn URL" value={form.linkedin_url} onChange={(v) => set("linkedin_url", v)} />
        <Field label="GitHub URL" value={form.github_url} onChange={(v) => set("github_url", v)} />
      </div>

      <label className="mt-4 flex items-center gap-2 text-sm text-[var(--text-secondary)]">
        <input type="checkbox" checked={form.open_to_work} onChange={(e) => set("open_to_work", e.target.checked)} />
        Show &quot;open to internships&quot; badge
      </label>

      <p className="mt-6 text-xs uppercase tracking-wide text-[var(--text-tertiary)]">Homepage stats</p>
      <div className="mt-2 grid grid-cols-3 gap-3">
        <Field label="Stat 1 value" value={form.stat1_value} onChange={(v) => set("stat1_value", v)} />
        <Field label="Stat 1 label" value={form.stat1_label} onChange={(v) => set("stat1_label", v)} />
        <div />
        <Field label="Stat 2 value" value={form.stat2_value} onChange={(v) => set("stat2_value", v)} />
        <Field label="Stat 2 label" value={form.stat2_label} onChange={(v) => set("stat2_label", v)} />
        <div />
        <Field label="Stat 3 value" value={form.stat3_value} onChange={(v) => set("stat3_value", v)} />
        <Field label="Stat 3 label" value={form.stat3_label} onChange={(v) => set("stat3_label", v)} />
      </div>

      <div className="mt-6 flex items-center gap-3">
        <button onClick={handleSave} className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)]">
          Save profile
        </button>
        {saved ? <span className="text-sm text-[var(--accent-strong)]">Saved</span> : null}
      </div>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
      />
    </div>
  );
}

function FieldArea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="mt-4">
      <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
      <textarea
        rows={4}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
      />
    </div>
  );
}
