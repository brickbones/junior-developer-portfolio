import type { Metadata } from "next";
import Link from "next/link";
import GitHubContributions from "@/components/GitHubContributions";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About me",
  description: "Experience, skills, programming languages and the AI tools and models I work with.",
};

// Everything on this page is placeholder content. Replace it with your own.

const facts = [
  ["Based in", site.location],
  ["Experience", "1.5 years, including internship and freelance"],
  ["Looking for", "A junior front-end or full-stack role"],
  ["Availability", "Immediately, remote or hybrid"],
];

const experience = [
  {
    period: "2026 – now",
    title: "Freelance Web Developer",
    place: "Self-employed",
    body: "Built and shipped three client and personal projects end to end, from requirements to deployment. Set up an AI-assisted workflow with custom skills, agents and review steps for each one.",
  },
  {
    period: "2025 – 2026",
    title: "Front-End Developer Intern",
    place: "Placeholder Studio",
    body: "Worked in a team of five on a React component library. Wrote tests for 30 components, fixed accessibility issues and took part in code review from the second week.",
  },
  {
    period: "2024 – 2025",
    title: "Web Development Bootcamp",
    place: "Placeholder Academy",
    body: "A 12-month full-stack programme covering HTML, CSS, JavaScript, React, Node.js and databases. Graduated with a capstone project built in a team of four.",
  },
  {
    period: "2021 – 2024",
    title: "Customer Support Specialist",
    place: "Placeholder Company",
    body: "Three years of explaining technical problems to non-technical people. It is where I learned to ask what someone needs before deciding what to build.",
  },
];

const skills = [
  {
    title: "Programming languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS / SCSS", "SQL", "Python (basic)"],
  },
  {
    title: "Frameworks and libraries",
    items: ["React", "Next.js", "Node.js", "Hono", "Tailwind CSS", "Prisma", "Drizzle"],
  },
  {
    title: "Testing and quality",
    items: ["Playwright", "Vitest", "ESLint", "Lighthouse", "WCAG 2.2", "Code review"],
  },
  {
    title: "Tools and platforms",
    items: ["Git and GitHub", "GitHub Actions", "Vercel", "PostgreSQL", "SQLite", "Sanity CMS", "Figma"],
  },
];

const aiTools = [
  {
    tool: "Claude Code",
    models: ["Claude Sonnet 5.5", "Claude Opus 5.5"],
    usedFor: "My main coding agent: planning, implementation, tests and refactors.",
    level: "Daily. I write my own skills, subagents, plugins and MCP servers for it.",
  },
  {
    tool: "Cursor",
    models: ["GPT-5", "Claude Sonnet 5.5"],
    usedFor: "Editor-based agent work and inline completions.",
    level: "Regular. I maintain project rules and custom commands.",
  },
  {
    tool: "GitHub Copilot",
    models: ["Selected per task"],
    usedFor: "Agent mode in VS Code and first-pass pull request review.",
    level: "Regular. I write repository instructions and prompt files.",
  },
  {
    tool: "v0",
    models: ["Built-in model"],
    usedFor: "Quick layout exploration from wireframes.",
    level: "Occasional. For sketches only; I rewrite the markup.",
  },
  {
    tool: "Claude API and Gemini API",
    models: ["Claude Haiku 5.5", "Gemini 2.5 Pro"],
    usedFor: "AI features inside products, and bulk content work.",
    level: "Project-based. Classification, extraction and migration tasks.",
  },
];

const aiPractices = [
  {
    title: "Custom tooling",
    body: "Skills, agents, plugins and MCP servers that teach the AI a project's conventions, so output stays consistent across sessions.",
  },
  {
    title: "Evals and tests",
    body: "Test-first prompts and small eval suites that turn 'this looks right' into a pass or fail before anything merges.",
  },
  {
    title: "Model selection",
    body: "A fast model for small edits, a stronger one for design decisions, and a different one again to review the result.",
  },
];

const education = [
  ["2025", "Full-Stack Web Development Certificate", "Placeholder Academy"],
  ["2025", "Web Accessibility Fundamentals", "Placeholder Online Course"],
  ["2021", "Bachelor's degree in a non-technical field", "Placeholder University"],
];

export default function AboutPage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">About me</span>
            <h1 className="display-hero">
              Hi, I&apos;m {site.name}. I build for the web, with AI as part of the team.
            </h1>
            <p className="dek-lg">
              I am a junior web developer who came to code from customer support. I like
              small, well-tested products and being able to explain every decision in them.
            </p>
            <p>
              Away from the keyboard you will find me hiking, cooking for too many people, or
              slowly learning a third language. This paragraph is a placeholder for your own
              short, human introduction.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="cta">
                <span className="cta-icon" aria-hidden="true">
                  @
                </span>
                Get in touch
              </Link>
              <Link href="/#work" className="btn-secondary">
                See my work
              </Link>
            </div>
          </div>
          <dl className="facts">
            {facts.map(([term, value]) => (
              <div key={term} className="fact">
                <dt className="eyebrow-loose muted">{term}</dt>
                <dd className="dek-md">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Experience</span>
            <h2 className="display-lg">Where I have worked and learned</h2>
          </div>
          <div className="rows">
            {experience.map((e) => (
              <div key={e.title} className="row">
                <div>
                  <p className="eyebrow-loose muted">{e.period}</p>
                  <h3 className="display-md">{e.title}</h3>
                  <p className="muted">{e.place}</p>
                </div>
                <p className="dek-md">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Skills</span>
            <h2 className="display-lg">Languages, frameworks and tools</h2>
          </div>
          <div className="grid-2">
            {skills.map((s) => (
              <article key={s.title} className="card">
                <h3 className="display-md">{s.title}</h3>
                <ul className="chips">
                  {s.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">GitHub contributions</span>
            <h2 className="display-lg">I show up and ship, week after week</h2>
          </div>
          <GitHubContributions profileUrl={site.github} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">AI tools and models</span>
            <h2 className="display-lg">What I use, and how well I know it</h2>
          </div>
          <div className="rows">
            <div className="row row-4 row-head eyebrow-loose" aria-hidden="true">
              <span>Tool</span>
              <span>Models</span>
              <span>Used for</span>
              <span>How I use it</span>
            </div>
            {aiTools.map((t) => (
              <div key={t.tool} className="row row-4">
                <h3 className="body-strong">{t.tool}</h3>
                <ul className="chips">
                  {t.models.map((m) => (
                    <li key={m} className="chip">
                      {m}
                    </li>
                  ))}
                </ul>
                <p>{t.usedFor}</p>
                <p className="muted">{t.level}</p>
              </div>
            ))}
          </div>
          <div className="grid-3" style={{ marginTop: "var(--s-xxl)" }}>
            {aiPractices.map((p) => (
              <article key={p.title} className="card">
                <h3 className="display-md">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section inverse">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Education</span>
            <h2 className="display-lg">Courses and certificates</h2>
          </div>
          <div className="rows">
            {education.map(([year, title, place]) => (
              <div key={title} className="row">
                <p className="eyebrow-loose muted">{year}</p>
                <div>
                  <h3 className="display-md">{title}</h3>
                  <p className="muted">{place}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
