"use client";

import { useState } from "react";

export default function SiteNav({ name }: { name?: string }) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#resume", label: "Resume" },
    { href: "#projects", label: "Projects" },
    { href: "#certifications", label: "Certifications" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg tracking-tight"
          onClick={() => setOpen(false)}
        >
          {name || "Portfolio"}
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-6 text-sm text-[var(--text-secondary)] sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
          >
            Contact
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-strong)] sm:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-6 py-4 sm:hidden">
          <div className="flex flex-col gap-3 text-sm text-[var(--text-secondary)]">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="transition hover:text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="rounded-md border border-[var(--border-strong)] px-3 py-2 text-center text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}