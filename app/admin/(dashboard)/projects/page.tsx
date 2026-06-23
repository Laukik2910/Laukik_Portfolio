"use client";

import { useEffect, useState } from "react";
import FileUploadInput from "@/components/FileUploadInput";

interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  image_url: string;
  summary: string;
  problem: string;
  approach: string;
  artifacts: string;
  estimation: string;
  outcome: string;
  tech_tags: string;
  external_url: string;
  repo_url: string;
  featured: number;
  status: string;
}

const emptyForm = {
  title: "",
  subtitle: "",
  category: "",
  image_url: "",
  summary: "",
  problem: "",
  approach: "",
  artifacts: "",
  estimation: "",
  outcome: "",
  tech_tags: "",
  external_url: "",
  repo_url: "",
  featured: false,
  status: "draft",
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  async function load() {
    const res = await fetch("/api/admin/projects");
    const data = await res.json();
    setProjects(data.projects || []);
  }

  useEffect(() => {
    load();
  }, []);

  function startNew() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function startEdit(project: Project) {
    setEditingId(project.id);
    setForm({
      title: project.title,
      subtitle: project.subtitle,
      category: project.category,
      image_url: project.image_url,
      summary: project.summary,
      problem: project.problem,
      approach: project.approach,
      artifacts: project.artifacts,
      estimation: project.estimation,
      outcome: project.outcome,
      tech_tags: project.tech_tags,
      external_url: project.external_url,
      repo_url: project.repo_url,
      featured: !!project.featured,
      status: project.status,
    });
    setShowForm(true);
  }

  async function handleSave() {
    setSaving(true);
    if (editingId) {
      await fetch(`/api/admin/projects/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    setSaving(false);
    setShowForm(false);
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    load();
  }

  function field(key: keyof typeof emptyForm) {
    return form[key] as string;
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl">Projects & case studies</h1>
        <button
          onClick={startNew}
          className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)]"
        >
          + New project
        </button>
      </div>

      {showForm ? (
        <div className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-lg">{editingId ? "Edit project" : "New project"}</h2>
          <div className="mt-4">
            <FileUploadInput label="Project image" value={field("image_url")} onChange={(v) => setForm({ ...form, image_url: v })} accept="image/*" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Input label="Title" value={field("title")} onChange={(v) => setForm({ ...form, title: v })} />
            <Input label="Subtitle" value={field("subtitle")} onChange={(v) => setForm({ ...form, subtitle: v })} />
            <Input label="Category" value={field("category")} onChange={(v) => setForm({ ...form, category: v })} placeholder="e.g. Product research" />
            <Input label="Tech tags (comma separated)" value={field("tech_tags")} onChange={(v) => setForm({ ...form, tech_tags: v })} />
            <Input label="External URL (deck/doc)" value={field("external_url")} onChange={(v) => setForm({ ...form, external_url: v })} />
            <Input label="Repo URL" value={field("repo_url")} onChange={(v) => setForm({ ...form, repo_url: v })} />
          </div>
          <TextArea label="Summary (short, shown on cards)" value={field("summary")} onChange={(v) => setForm({ ...form, summary: v })} rows={2} />
          <TextArea label="Problem statement" value={field("problem")} onChange={(v) => setForm({ ...form, problem: v })} />
          <TextArea label="Approach" value={field("approach")} onChange={(v) => setForm({ ...form, approach: v })} />
          <TextArea label="Artifacts & decisions" value={field("artifacts")} onChange={(v) => setForm({ ...form, artifacts: v })} />
          <TextArea label="Estimation" value={field("estimation")} onChange={(v) => setForm({ ...form, estimation: v })} />
          <TextArea label="Outcome" value={field("outcome")} onChange={(v) => setForm({ ...form, outcome: v })} />

          <div className="mt-4 flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Feature on homepage
            </label>
            <label className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              Status
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-1"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </label>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving || !form.title}
              className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)] disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save project"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-md border border-[var(--border-strong)] px-4 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col gap-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div>
              <p className="font-medium">
                {project.title}{" "}
                <span className="ml-2 rounded-full border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--text-tertiary)]">
                  {project.status}
                </span>
                {project.featured ? (
                  <span className="ml-2 rounded-full border border-[var(--accent-strong)] px-2 py-0.5 text-xs text-[var(--accent-strong)]">
                    featured
                  </span>
                ) : null}
              </p>
              <p className="text-sm text-[var(--text-tertiary)]">{project.subtitle}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => startEdit(project)}
                className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm hover:border-[var(--accent)]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(project.id)}
                className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-sm text-red-400 hover:border-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {projects.length === 0 ? (
          <p className="text-sm text-[var(--text-tertiary)]">No projects yet. Click &quot;New project&quot; to add one.</p>
        ) : null}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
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

function TextArea({
  label,
  value,
  onChange,
  rows = 4,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div className="mt-4">
      <label className="mb-1 block text-sm text-[var(--text-secondary)]">{label}</label>
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
      />
    </div>
  );
}
