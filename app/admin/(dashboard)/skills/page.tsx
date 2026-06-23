"use client";

import { useEffect, useState } from "react";

interface Skill {
  id: number;
  name: string;
  category: string;
}

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  async function load() {
    const res = await fetch("/api/admin/skills");
    const data = await res.json();
    setSkills(data.skills || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd() {
    if (!name) return;
    await fetch("/api/admin/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category }),
    });
    setName("");
    setCategory("");
    load();
  }

  async function handleDelete(id: number) {
    await fetch(`/api/admin/skills/${id}`, { method: "DELETE" });
    load();
  }

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const key = skill.category || "General";
    acc[key] = acc[key] || [];
    acc[key].push(skill);
    return acc;
  }, {});

  return (
    <div>
      <h1 className="font-display text-2xl">Skills</h1>
      <div className="mt-6 flex gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Skill name"
          className="flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category (e.g. Product, Data, Tools)"
          className="flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]"
        />
        <button onClick={handleAdd} className="rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] hover:bg-[var(--accent-strong)]">
          Add
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-6">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category}>
            <p className="text-xs uppercase tracking-wide text-[var(--text-tertiary)]">{category}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {items.map((skill) => (
                <span key={skill.id} className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm">
                  {skill.name}
                  <button onClick={() => handleDelete(skill.id)} className="text-[var(--text-tertiary)] hover:text-red-400">
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>
        ))}
        {skills.length === 0 ? <p className="text-sm text-[var(--text-tertiary)]">No skills added yet.</p> : null}
      </div>
    </div>
  );
}
