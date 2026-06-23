"use client";

import { useState } from "react";

export default function FileUploadInput({
  label,
  value,
  onChange,
  accept = "image/*",
  isPdf = false,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  isPdf?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      onChange(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
      <div className="flex items-center gap-3">
        {value && !isPdf ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-14 w-14 rounded-md border border-[var(--border)] object-cover" />
        ) : null}
        {value && isPdf ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--accent-strong)] hover:underline">
            Current file &rarr;
          </a>
        ) : null}
        <label className="cursor-pointer rounded-md border border-[var(--border-strong)] px-3 py-2 text-sm hover:border-[var(--accent)]">
          {uploading ? "Uploading..." : value ? "Replace" : "Upload"}
          <input type="file" accept={accept} onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      </div>
      {error ? <p className="mt-1 text-xs text-red-400">{error}</p> : null}
    </div>
  );
}
