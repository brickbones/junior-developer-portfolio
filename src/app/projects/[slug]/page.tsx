import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrowserMock from "@/components/BrowserMock";
import { accentClass, getProject, projects } from "@/content/projects";

// All three project pages are prerendered below, so the route is allowed to
// read `params` without a Suspense fallback.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.name, description: project.tagline } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className={accentClass(index)}>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              {project.kind} · {project.year}
              {project.confidential && " · Private project"}
            </span>
            <h1 className="display-hero">{project.name}</h1>
            <p className="dek-lg">{project.tagline}</p>
            <p>{project.summary}</p>
            {project.confidential && <p className="note">{project.confidential.note}</p>}
            <div className="hero-actions">
              {project.demo && (
                <a href={project.demo} className="cta" target="_blank" rel="noreferrer">
                  <span className="cta-icon" aria-hidden="true">
                    ↗
                  </span>
                  Live demo
                </a>
              )}
              {project.repo && (
                <a href={project.repo} className="btn-secondary" target="_blank" rel="noreferrer">
                  View repository
                </a>
              )}
              {project.confidential && (
                <Link href="/contact" className="btn-secondary">
                  Ask me about this project
                </Link>
              )}
            </div>
            <div className="meta-row label-sm">
              <span>Role: {project.role}</span>
            </div>
          </div>
          <BrowserMock variant={project.mock} url={project.url} lifted />
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">01 · Built with</span>
            <h2 className="display-lg">The stack, and why each piece is there</h2>
          </div>
          <div className="rows">
            {project.stack.map((s) => (
              <div key={s.name} className="row">
                <h3 className="display-md">{s.name}</h3>
                <p className="dek-md">{s.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">02 · AI tools and models</span>
            <h2 className="display-lg">Which AI did what</h2>
          </div>
          <div className="rows">
            <div className="row row-4 row-head eyebrow-loose" aria-hidden="true">
              <span>Tool</span>
              <span>Model</span>
              <span>Used for</span>
              <span>Why this one</span>
            </div>
            {project.aiTools.map((t) => (
              <div key={t.tool} className="row row-4">
                <h3 className="body-strong">{t.tool}</h3>
                <p>
                  <span className="chip">{t.model}</span>
                </p>
                <p>{t.usedFor}</p>
                <p className="muted">{t.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">03 · Custom tooling</span>
            <h2 className="display-lg">What I built to make the AI better at this project</h2>
          </div>
          <div className="grid-2">
            {project.custom.map((c) => (
              <article key={c.name} className="card">
                <span className="eyebrow-loose muted">{c.type}</span>
                <h3 className="code-name">{c.name}</h3>
                <p>{c.what}</p>
                {project.repo && c.file ? (
                  <a
                    href={`${project.repo}/blob/main/${c.file}`}
                    className="file-link"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>View file ↗</span>
                    <span className="muted">{c.file}</span>
                  </a>
                ) : c.publicVersion ? (
                  <a href={c.publicVersion} className="file-link" target="_blank" rel="noreferrer">
                    <span>View public version ↗</span>
                    <span className="muted">Rebuilt without company code</span>
                  </a>
                ) : (
                  <span className="file-link file-link-private muted">Internal · not shareable</span>
                )}
                <p className="why">
                  <strong>Why I built it: </strong>
                  {c.why}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="band-inner">
            <span className="eyebrow-loose">What I took from it</span>
            <p className="display-lg">{project.takeaway}</p>          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">04 · Judgment</span>
            <h2 className="display-lg">Where I overrode the AI</h2>
          </div>
          <div className="grid-2">
            {project.judgment.map((j) => (
              <article key={j.title} className="card">
                <h3 className="display-md">{j.title}</h3>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">05 · Results</span>
            <h2 className="display-lg">What it added up to</h2>
          </div>
          <div className="grid-3">
            {project.results.map((r) => (
              <div key={r.label} className="stat">
                <span className="display-hero">{r.value}</span>
                <span className="dek-md">{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Link href={`/projects/${next.slug}`} className="next-link">
            <span className="eyebrow-loose muted">Next project</span>
            <span className="display-lg">{next.name} →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
