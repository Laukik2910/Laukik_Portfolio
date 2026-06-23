export default function ProjectSlide({
  image_url,
  title,
  category,
  summary,
  external_url,
  repo_url,
}: {
  image_url: string;
  title: string;
  category: string;
  summary: string;
  external_url?: string;
  repo_url?: string;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--accent)]">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-2)]">
        {image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image_url} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-[var(--text-tertiary)]">
            No image yet
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category ? (
          <p className="text-xs uppercase tracking-wide text-[var(--accent-strong)]">{category}</p>
        ) : null}
        <h3 className="mt-1 font-display text-lg">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-[var(--text-secondary)]">{summary}</p>
        {(external_url || repo_url) && (
          <div className="mt-4 flex gap-3 text-sm">
            {external_url ? (
              <a href={external_url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] hover:underline">
                View details &rarr;
              </a>
            ) : null}
            {repo_url ? (
              <a href={repo_url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] hover:underline">
                Repo &rarr;
              </a>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
