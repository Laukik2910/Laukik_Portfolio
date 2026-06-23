import getDb from "@/lib/db";

export const dynamic = "force-dynamic";

export default function AdminOverview() {
  const db = getDb();
  const projectCount = (db.prepare("SELECT COUNT(*) as c FROM projects").get() as unknown as { c: number }).c;
  const publishedCount = (
    db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'published'").get() as unknown as { c: number }
  ).c;
  const certCount = (db.prepare("SELECT COUNT(*) as c FROM certifications").get() as unknown as { c: number }).c;
  const unreadMessages = (
    db.prepare("SELECT COUNT(*) as c FROM messages WHERE read = 0").get() as unknown as { c: number }
  ).c;

  const cards = [
    { label: "Total projects", value: projectCount },
    { label: "Published", value: publishedCount },
    { label: "Certifications", value: certCount },
    { label: "Unread messages", value: unreadMessages },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl">Overview</h1>
      <p className="mt-1 text-sm text-[var(--text-tertiary)]">
        Everything here updates the public site instantly — no deploys needed.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <p className="font-display text-3xl">{card.value}</p>
            <p className="mt-1 text-xs text-[var(--text-tertiary)]">{card.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
