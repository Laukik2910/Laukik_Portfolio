export default function CertSlide({
  image_url,
  title,
  issuer,
  issue_date,
  credential_url,
}: {
  image_url: string;
  title: string;
  issuer: string;
  issue_date: string;
  credential_url?: string;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--accent)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-2)]">
        {image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image_url} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[var(--text-tertiary)]">
            No image yet
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-base">{title}</h3>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {issuer} {issue_date ? `· ${issue_date}` : ""}
        </p>
        {credential_url ? (
          <a href={credential_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-[var(--accent-strong)] hover:underline">
            Verify &rarr;
          </a>
        ) : null}
      </div>
    </div>
  );
}
