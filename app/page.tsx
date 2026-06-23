  import getDb from "@/lib/db";

  export const dynamic = "force-dynamic";

  import ContactForm from "@/components/ContactForm";
  import Slider from "@/components/Slider";
  import ProjectSlide from "@/components/ProjectSlide";
  import CertSlide from "@/components/CertSlide";
  import FloatingElements from "@/components/FloatingElements";

  interface Profile {
    name: string;
    tagline: string;
    bio: string;
    photo_url: string;
    resume_url: string;
    email: string;
    phone: string;
    linkedin_url: string;
    github_url: string;
    open_to_work: number;
    stat1_value: string;
    stat1_label: string;
    stat2_value: string;
    stat2_label: string;
    stat3_value: string;
    stat3_label: string;
  }

  interface ProjectRow {
    id: number;
    title: string;
    subtitle: string;
    category: string;
    summary: string;
    image_url: string;
    external_url: string;
    repo_url: string;
  }

  interface CertRow {
    id: number;
    title: string;
    issuer: string;
    issue_date: string;
    credential_url: string;
    image_url: string;
  }

  export default function Home() {
    const db = getDb();
    const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get() as unknown as Profile;
    const projects = db
      .prepare("SELECT * FROM projects WHERE status = 'published' ORDER BY sort_order ASC, id DESC")
      .all() as unknown as ProjectRow[];
    const certs = db
      .prepare("SELECT * FROM certifications ORDER BY sort_order ASC, id DESC")
      .all() as unknown as CertRow[];

    return (
      <main className="flex-1">
        {/* NAV */}
        <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a href="#top" className="font-display text-lg tracking-tight">
              {profile?.name || "Portfolio"}
            </a>
            <div className="flex items-center gap-6 text-sm text-[var(--text-secondary)]">
              <a href="#resume" className="transition hover:text-[var(--text-primary)]">Resume</a>
              <a href="#projects" className="transition hover:text-[var(--text-primary)]">Projects</a>
              <a href="#certifications" className="transition hover:text-[var(--text-primary)]">Certifications</a>
              <a href="#contact" className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-[var(--text-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)]">
                Contact
              </a>
            </div>
          </nav>
        </header>

        {/* HERO */}
        <section id="top" className="relative overflow-hidden px-6 pt-32 pb-24">
          <div className="glow glow-purple absolute -top-10 right-0 h-96 w-96" />
          <div className="glow glow-purple absolute bottom-0 left-0 h-72 w-72 opacity-60" />
          <FloatingElements />
          <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:text-left">
            <div className="h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-[var(--border-strong)] bg-[var(--surface)]">
              {profile?.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.photo_url} alt={profile?.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-[var(--text-tertiary)]">
                  Add photo
                </div>
              )}
            </div>
            <div>
              {profile?.open_to_work ? (
                <span className="mb-4 inline-block rounded-full border border-[var(--border-strong)] px-3 py-1 text-xs text-[var(--accent-strong)]">
                  Open to PM / BA internships
                </span>
              ) : null}
              <h1 className="font-display text-5xl leading-[1.1] tracking-tight sm:text-6xl">
                {profile?.name || "Your name"}
              </h1>
              <p className="mt-3 text-xl text-[var(--text-secondary)]">{profile?.tagline}</p>
              <p className="mt-5 max-w-xl whitespace-pre-line text-[15px] leading-relaxed text-[var(--text-secondary)]">
                {profile?.bio}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[#0a0a0c] transition hover:bg-[var(--accent-strong)]">
                  View projects
                </a>
                <a href="#contact" className="rounded-md border border-[var(--border-strong)] px-5 py-2.5 text-sm transition hover:border-[var(--accent)]">
                  Get in touch
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--border)] pt-6 text-center sm:text-left">
                <div>
                  <p className="font-display text-2xl">{profile?.stat1_value}</p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">{profile?.stat1_label}</p>
                </div>
                <div>
                  <p className="font-display text-2xl">{profile?.stat2_value}</p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">{profile?.stat2_label}</p>
                </div>
                <div>
                  <p className="font-display text-2xl">{profile?.stat3_value}</p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">{profile?.stat3_label}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RESUME */}
      <section id="resume" className="border-t border-[var(--border)] px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl">Resume</h2>
          <p className="mt-3 text-[var(--text-secondary)]">
            Full resume, always kept up to date from the admin dashboard.
          </p>
          {profile?.resume_url ? (
            <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              <iframe src={profile.resume_url} className="h-[320px] w-full" title="Resume" />
              <div className="border-t border-[var(--border)] p-3">
                <a
                  href={profile.resume_url}
                  download
                  className="inline-block rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#0a0a0c] transition hover:bg-[var(--accent-strong)]"
                >
                  Download PDF
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-xl border border-dashed border-[var(--border-strong)] p-10 text-sm text-[var(--text-tertiary)]">
              No resume uploaded yet. Add one from /admin &rarr; Profile.
            </div>
          )}
        </div>
      </section>


        {/* PROJECTS */}
        <section id="projects" className="border-t border-[var(--border)] px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="font-display text-3xl">Projects</h2>
              <p className="mt-3 text-[var(--text-secondary)]">
                Swipe, drag, or wait — it moves on its own too.
              </p>
            </div>

            <div className="mt-12">
              {projects.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-10 text-center text-sm text-[var(--text-tertiary)]">
                  No projects published yet. Add them from /admin &rarr; Projects.
                </div>
              ) : (
                <Slider>
                  {projects.map((p) => (
                    <ProjectSlide
                      key={p.id}
                      image_url={p.image_url}
                      title={p.title}
                      category={p.category}
                      summary={p.summary || p.subtitle}
                      external_url={p.external_url}
                      repo_url={p.repo_url}
                    />
                  ))}
                </Slider>
              )}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="border-t border-[var(--border)] px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <h2 className="font-display text-3xl">Certifications</h2>
              <p className="mt-3 text-[var(--text-secondary)]">Formal training behind the work above.</p>
            </div>

            <div className="mt-12">
              {certs.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-10 text-center text-sm text-[var(--text-tertiary)]">
                  No certifications added yet. Add them from /admin &rarr; Certifications.
                </div>
              ) : (
                <Slider>
                  {certs.map((c) => (
                    <CertSlide
                      key={c.id}
                      image_url={c.image_url}
                      title={c.title}
                      issuer={c.issuer}
                      issue_date={c.issue_date}
                      credential_url={c.credential_url}
                    />
                  ))}
                </Slider>
              )}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-[var(--border)] px-6 py-20">
          <div className="mx-auto grid max-w-3xl gap-12 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">Get in touch</h2>
              <p className="mt-3 text-[var(--text-secondary)]">
                Open to PM and business analyst internship conversations.
              </p>
              <div className="mt-8 flex flex-col gap-2 text-sm text-[var(--text-secondary)]">
                {profile?.email ? <p>{profile.email}</p> : null}
                {profile?.phone ? <p>{profile.phone}</p> : null}
                {profile?.linkedin_url ? (
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] hover:underline">
                    LinkedIn &rarr;
                  </a>
                ) : null}
                {profile?.github_url ? (
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-strong)] hover:underline">
                    GitHub &rarr;
                  </a>
                ) : null}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <footer className="border-t border-[var(--border)] py-10 text-center text-sm text-[var(--text-tertiary)]">
          <p>Built and maintained by {profile?.name || "me"}.</p>
        </footer>
      </main>
    );
  }
