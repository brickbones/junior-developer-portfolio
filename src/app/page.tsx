import Link from "next/link";
import BrowserMock from "@/components/BrowserMock";
import { accentClass, projects } from "@/content/projects";
import { site } from "@/content/site";

const approach = [
  {
    title: "I can explain every line I ship",
    body: "If the AI wrote it, I have read it, run it and can say what breaks when you change it. Nothing merges that I could not have debugged myself.",
  },
  {
    title: "I verify instead of trusting",
    body: "Tests, evals and review agents turn 'looks right' into pass or fail. Each project shows where that caught a real mistake.",
  },
  {
    title: "I build my own tooling",
    body: "Skills, agents, plugins and MCP servers that encode a project's conventions, so the tenth feature is as consistent as the first.",
  },
  {
    title: "I pick the tool for the task",
    body: "Different tools and models for sketching, building, reviewing and bulk work. Each project page explains the choice.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{site.role}</span>
            <h1 className="display-hero">
              I write code, and I can show you how I work with AI to ship it.
            </h1>
            <p className="dek-lg">
              Three projects. Each one lists what it was built with, which AI tools and models
              I used, the custom tooling I built, and why.
            </p>
            <div className="hero-actions">
              <Link href="/#work" className="cta">
                <span className="cta-icon" aria-hidden="true">
                  {"</>"}
                </span>
                See the work
              </Link>
              <Link href="/about" className="btn-secondary">
                About me
              </Link>
            </div>
          </div>
          <div className={accentClass(0)}>
            <BrowserMock variant={projects[0].mock} url={projects[0].url} lifted />
          </div>
        </div>
      </section>

      <section className="section inverse" id="work">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Selected work</span>
            <h2 className="display-lg">Three projects, and how each one was built</h2>
          </div>
          <div className="grid-3">
            {projects.map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className={`project-card ${accentClass(i)}`}>
                <BrowserMock variant={p.mock} url={p.url} />
                <div className="card-body">
                  <span className="eyebrow-loose muted">
                    {p.kind} · {p.year}
                    {p.confidential && " · Private"}
                  </span>
                  <h3 className="display-md">{p.name}</h3>
                  <p className="dek-md">{p.tagline}</p>
                  <ul className="chips" aria-label="Main AI tools">
                    {p.primaryTools.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="approach">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Approach</span>
            <h2 className="display-lg">How I work with AI</h2>
          </div>
          <div className="grid-2">
            {approach.map((a) => (
              <article key={a.title} className="card">
                <h3 className="display-md">{a.title}</h3>
                <p>{a.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
