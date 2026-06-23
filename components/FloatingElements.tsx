const leftItems = [
  { label: "User Research", icon: "user" },
  { label: "Agile", icon: "cycle" },
  { label: "Stakeholder Mgmt", icon: "stakeholder" },
  { label: "A/B Testing", icon: "abtest" },
  { label: "Scrum", icon: "scrum" },
];

const rightItems = [
  { label: "Roadmap", icon: "path" },
  { label: "Wireframe", icon: "wireframe" },
  { label: "Cross-functional", icon: "crossfunc" },
  { label: "Event Planning", icon: "event" },
  { label: "Public Relations", icon: "pr" },
];

function Icon({ type }: { type: string }) {
  if (type === "user") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" stroke="var(--accent-strong)" strokeWidth="1.8" />
        <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" stroke="var(--accent-strong)" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "cycle") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 12a8 8 0 0 1 13.6-5.7M20 12a8 8 0 0 1-13.6 5.7" stroke="var(--accent-strong)" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17.6 3.5v3.2h-3.2M6.4 20.5v-3.2h3.2" stroke="var(--accent-strong)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "stakeholder") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="7" r="3" stroke="var(--accent-strong)" strokeWidth="1.7" />
        <circle cx="17" cy="9" r="2.2" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <path d="M2 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" stroke="var(--accent-strong)" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M17 13.5c1.8.4 3.5 1.7 3.5 3.8" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "abtest") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <text x="2" y="16" fontSize="9" fontWeight="700" fill="var(--accent-strong)" fontFamily="monospace">A</text>
        <text x="13" y="16" fontSize="9" fontWeight="700" fill="var(--accent-strong)" fontFamily="monospace">B</text>
        <path d="M10 12h4" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M12 10v4" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="1.5" y="5" width="8" height="13" rx="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
        <rect x="14.5" y="5" width="8" height="13" rx="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "scrum") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="5" height="6" rx="1.2" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <rect x="10" y="3" width="5" height="6" rx="1.2" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <rect x="17" y="3" width="4" height="6" rx="1.2" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <path d="M3 15h18M3 19h12" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "path") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="4" cy="19" r="2" fill="var(--accent-strong)" />
        <circle cx="12" cy="11" r="2" fill="var(--accent-strong)" />
        <circle cx="20" cy="5" r="2" fill="var(--accent-strong)" />
        <path d="M4 19 12 11 20 5" stroke="var(--accent-strong)" strokeWidth="1.5" strokeDasharray="2 3" />
      </svg>
    );
  }
  if (type === "wireframe") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="14" rx="1.5" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <path d="M3 8h18M9 18v3M15 18v3" stroke="var(--accent-strong)" strokeWidth="1.6" />
      </svg>
    );
  }
  if (type === "crossfunc") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <circle cx="4" cy="6" r="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
        <circle cx="20" cy="6" r="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
        <circle cx="4" cy="18" r="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
        <circle cx="20" cy="18" r="2" stroke="var(--accent-strong)" strokeWidth="1.5" />
        <path d="M6 7l4 4M18 7l-4 4M6 17l4-4M18 17l-4-4" stroke="var(--accent-strong)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "event") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="2" stroke="var(--accent-strong)" strokeWidth="1.6" />
        <path d="M3 10h18M8 3v4M16 3v4" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="8" cy="15" r="1.2" fill="var(--accent-strong)" />
        <circle cx="12" cy="15" r="1.2" fill="var(--accent-strong)" />
        <circle cx="16" cy="15" r="1.2" fill="var(--accent-strong)" />
      </svg>
    );
  }
  if (type === "pr") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="var(--accent-strong)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8 10h8M8 13h5" stroke="var(--accent-strong)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return null;
}

function Chip({ label, icon, delay }: { label: string; icon: string; delay: string }) {
  return (
    <div
      className="float-card flex items-center gap-2 rounded-full border border-[var(--accent-dim)] bg-[var(--surface)] px-4 py-2 shadow-md shadow-black/30"
      style={{ animationDelay: delay }}
    >
      <Icon type={icon} />
      <span className="text-sm font-medium text-[var(--text-primary)]">{label}</span>
    </div>
  );
}

export default function FloatingElements() {
  return (
    <>
      <div className="pointer-events-none absolute left-6 top-[42%] hidden flex-col gap-5 xl:flex">
        {leftItems.map((item, i) => (
          <Chip key={item.label} label={item.label} icon={item.icon} delay={`${i * 0.6}s`} />
        ))}
      </div>
      <div className="pointer-events-none absolute right-6 top-[42%] hidden flex-col gap-5 xl:flex">
        {rightItems.map((item, i) => (
          <Chip key={item.label} label={item.label} icon={item.icon} delay={`${i * 0.6 + 0.3}s`} />
        ))}
      </div>
    </>
  );
}