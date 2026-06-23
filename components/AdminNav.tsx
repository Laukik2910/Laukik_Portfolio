"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/certifications", label: "Certifications" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/profile", label: "Profile" },
  { href: "/admin/messages", label: "Messages" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-56 shrink-0 border-r border-[var(--border)] p-5">
      <p className="font-display text-lg">Dashboard</p>
      <nav className="mt-6 flex flex-col gap-1 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-md px-3 py-2 transition ${
              pathname === link.href
                ? "bg-[var(--surface-2)] text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:bg-[var(--surface)]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-8 w-full rounded-md border border-[var(--border-strong)] px-3 py-2 text-left text-sm text-[var(--text-secondary)] transition hover:border-[var(--accent)]"
      >
        Sign out
      </button>
      <Link
        href="/"
        className="mt-2 block rounded-md px-3 py-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
      >
        &larr; View site
      </Link>
    </aside>
  );
}
