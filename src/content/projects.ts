// All project content below is placeholder copy. Swap in real projects,
// tools, models and numbers before using this as an actual portfolio.

export type CustomToolType = "Skill" | "Agent" | "Plugin" | "MCP server" | "Rules" | "Eval suite" | "CI action";

export type Project = {
  slug: string;
  name: string;
  kind: "Web app" | "Website";
  year: string;
  role: string;
  tagline: string;
  summary: string;
  url: string;
  /** Placeholder links. Leave both out for a private project. */
  repo?: string;
  demo?: string;
  /** Set for private company work: hides demo and repo links and shows this note. */
  confidential?: { note: string };
  mock: "booking" | "dashboard" | "site";
  primaryTools: string[];
  stack: { name: string; why: string }[];
  aiTools: { tool: string; model: string; usedFor: string; why: string }[];
  /** `file` is the path of the tool inside the repository; it is linked from the project page. */
  custom: {
    type: CustomToolType;
    name: string;
    /** Path inside the project repository. Omit when the file cannot be shared. */
    file?: string;
    /** A generic version rebuilt in a personal public repository. */
    publicVersion?: string;
    what: string;
    why: string;
  }[];
  judgment: { title: string; body: string }[];
  results: { value: string; label: string }[];
  takeaway: string;
};

export const projects: Project[] = [
  {
    slug: "mesa",
    name: "Mesa",
    kind: "Web app",
    year: "2026",
    role: "Solo developer",
    tagline: "Table booking for small restaurants that can't afford a booking platform.",
    summary:
      "A full-stack booking app: guests reserve a table, owners manage floor plans and opening hours, and nobody gets double-booked.",
    url: "mesa.example.com",
    repo: "https://github.com/your-handle/mesa",
    demo: "https://mesa.example.com",
    mock: "booking",
    primaryTools: ["Claude Code", "Claude Sonnet 5.5", "Claude Opus 5.5"],
    stack: [
      {
        name: "Next.js (App Router)",
        why: "Server components keep the booking form fast on a phone, and server actions removed the need for a separate API layer.",
      },
      {
        name: "TypeScript",
        why: "Strict types give the AI a contract to write against, and the compiler catches its mistakes before I do.",
      },
      {
        name: "PostgreSQL + Prisma",
        why: "Bookings need real transactions and constraints. A relational database enforces 'one table, one slot' for me.",
      },
      {
        name: "Playwright",
        why: "End-to-end tests are how I verify AI-written flows actually work in a browser, not just in theory.",
      },
      {
        name: "Vercel",
        why: "Preview deployments on every pull request let me review each change as a running app.",
      },
    ],
    aiTools: [
      {
        tool: "Claude Code",
        model: "Claude Sonnet 5.5",
        usedFor: "Day-to-day implementation: components, server actions, tests.",
        why: "Fast enough to stay in a loop of small, reviewable changes instead of one giant generated diff.",
      },
      {
        tool: "Claude Code (plan mode)",
        model: "Claude Opus 5.5",
        usedFor: "Designing the data model and reviewing the booking concurrency logic.",
        why: "The hardest decisions are worth the slower, more capable model. I only ship a plan I can explain myself.",
      },
      {
        tool: "Claude API (in the product)",
        model: "Claude Haiku 5.5",
        usedFor: "Sorting incoming booking-request emails into new, change and cancel.",
        why: "A small, cheap model is the right size for a classification task that runs on every email.",
      },
    ],
    custom: [
      {
        type: "Skill",
        name: "booking-component",
        file: ".claude/skills/booking-component/SKILL.md",
        what: "Generates a component that follows this project's conventions: file layout, styling approach, ARIA patterns and a matching test file.",
        why: "I was re-explaining the same conventions in every session. Writing them down once made the output consistent.",
      },
      {
        type: "Agent",
        name: "a11y-reviewer",
        file: ".claude/agents/a11y-reviewer.md",
        what: "A read-only subagent that reviews each diff against a WCAG checklist and reports problems without changing code.",
        why: "I kept missing focus states and labels. A reviewer with one job catches what a general prompt skims over.",
      },
      {
        type: "MCP server",
        name: "mesa-db-readonly",
        file: "mcp/mesa-db-readonly/server.ts",
        what: "Gives the model read-only access to the development database schema and sample rows.",
        why: "The model stopped guessing column names. Read-only access means it cannot damage data while exploring.",
      },
      {
        type: "Plugin",
        name: "mesa-dev-kit",
        file: "plugins/mesa-dev-kit/.claude-plugin/plugin.json",
        what: "Bundles the skill, the agent and a pre-commit hook that runs type-check and tests.",
        why: "Anyone cloning the repo gets the same AI setup I use, which is how a team would need it to work.",
      },
    ],
    judgment: [
      {
        title: "The double-booking bug the AI wrote",
        body: "The first generated version checked availability and then inserted the booking as two separate steps. Two guests clicking at the same moment could both succeed. I wrote a failing test that proved it, then moved the logic into a database transaction with a unique constraint.",
      },
      {
        title: "A dependency I turned down",
        body: "The model suggested adding a date library for timezone handling. I read the docs and used the built-in Intl and Temporal APIs instead, which meant one less dependency to maintain.",
      },
    ],
    results: [
      { value: "42", label: "End-to-end tests covering every booking path" },
      { value: "98", label: "Lighthouse performance score on mobile" },
      { value: "0", label: "Double bookings across 500 simulated concurrent requests" },
    ],
    takeaway:
      "I designed the booking logic and used AI to build it faster. When its first version allowed double bookings, I wrote the test that caught it and fixed the design.",
  },
  {
    // Example of a private company project: anonymised, no demo or repository.
    slug: "invoicing-dashboard",
    name: "Invoicing Dashboard",
    kind: "Web app",
    year: "2026",
    role: "Front-end developer in a team of four",
    tagline: "An internal invoicing tool for the finance team of a mid-sized logistics company.",
    summary:
      "Finance staff create invoices, track what is paid and overdue, and see income by client and by month, with tax totals that always add up. About 40 people use it every day.",
    url: "internal tool · private",
    confidential: {
      note: "This is a private company project. The company, product name and figures are anonymised, the screen is a redrawn mock-up with sample data, and the details here are shared with permission.",
    },
    mock: "dashboard",
    primaryTools: ["Cursor", "GPT-5", "Claude Sonnet 5.5"],
    stack: [
      {
        name: "React + Vite",
        why: "An internal dashboard with no SEO needs. Vite's instant reloads keep the feedback loop short.",
      },
      {
        name: "TypeScript",
        why: "Money has its own branded type, so the compiler rejects any code that mixes cents with plain numbers.",
      },
      {
        name: "Hono on Node.js",
        why: "The team's existing API framework. I worked within it instead of introducing something new.",
      },
      {
        name: "PostgreSQL + Drizzle",
        why: "The company standard. Schema definitions are TypeScript, so the model can read them directly.",
      },
      {
        name: "Vitest",
        why: "Fast unit tests are what make the test-first workflow below practical.",
      },
    ],
    aiTools: [
      {
        tool: "Cursor (agent mode)",
        model: "GPT-5",
        usedFor: "Scaffolding features and multi-file refactors from written tickets.",
        why: "One of the tools approved by the company. Strong at following a plan across many files.",
      },
      {
        tool: "Cursor Tab",
        model: "Cursor's completion model",
        usedFor: "Inline completions while writing code by hand.",
        why: "For small edits I already understand, autocomplete is faster than describing the change in a prompt.",
      },
      {
        tool: "Cursor (review)",
        model: "Claude Sonnet 5.5",
        usedFor: "A second-opinion review before I asked a teammate to review.",
        why: "A different model from the one that wrote the code notices different problems, and it saved my reviewers time.",
      },
    ],
    custom: [
      {
        type: "Agent",
        name: "/test-first",
        publicVersion: "https://github.com/your-handle/ai-workflow-kit/blob/main/commands/test-first.md",
        what: "A custom command that turns one acceptance criterion into a failing Vitest spec and stops before any implementation.",
        why: "It forces agreement on what 'correct' means before the model writes the code that claims to be correct.",
      },
      {
        type: "Eval suite",
        name: "invoice-math-evals",
        publicVersion: "https://github.com/your-handle/ai-workflow-kit/tree/main/evals/rounding",
        what: "Sixty tax and rounding cases with known answers, run against every AI-generated change to the calculation code.",
        why: "It turns 'this looks right' into a pass or fail. The public version uses invented cases; the real ones encode company tax rules.",
      },
      {
        type: "Rules",
        name: "money rules",
        what: "Project rules for the AI: amounts are integer cents, never floats; rounding happens in one function; every calculation has a test.",
        why: "Financial bugs come from small inconsistencies. Rules apply to every prompt, so nobody on the team has to remember to say it.",
      },
      {
        type: "MCP server",
        name: "invoice fixtures",
        what: "Serves realistic, fully synthetic invoice data to the model on request, so no real customer data reaches an AI tool.",
        why: "Generated test data was too tidy, and real data was off limits. Synthetic data with real shapes surfaces the edge cases.",
      },
    ],
    judgment: [
      {
        title: "Floating-point money",
        body: "An early generated total was off by one cent on a three-line invoice. I traced it to floating-point arithmetic, converted everything to integer cents, and added the case to the eval suite so it cannot come back.",
      },
      {
        title: "Staying inside the company's AI policy",
        body: "Company rules limited which tools could see the code and banned customer data in prompts. I used only the approved tools and built the synthetic fixtures server so the model never needed real records.",
      },
      {
        title: "A chart nobody could read with a screen reader",
        body: "The generated income chart looked good and had no text alternative. I added a data table view, tested it with a screen reader, and raised it in code review so the pattern was reused.",
      },
    ],
    results: [
      { value: "60", label: "Eval cases every calculation change must pass" },
      { value: "2", label: "Regressions caught by evals before merge" },
      { value: "~½", label: "Reduction in month-end invoicing time, by the finance team's estimate" },
    ],
    takeaway:
      "I do not trust output because it looks right. I built a way to measure whether it is right, and the team now runs it on every change.",
  },
  {
    slug: "trailhead",
    name: "Trailhead",
    kind: "Website",
    year: "2025",
    role: "Developer, with a volunteer content editor",
    tagline: "A new website and CMS for a hiking club with 140 pages of legacy content.",
    summary:
      "A marketing site the club can update without a developer: trail guides, events and membership sign-up, migrated from a ten-year-old hand-coded site.",
    url: "trailhead.example.org",
    repo: "https://github.com/your-handle/trailhead",
    demo: "https://trailhead.example.org",
    mock: "site",
    primaryTools: ["GitHub Copilot", "v0", "Gemini 2.5 Pro"],
    stack: [
      {
        name: "Next.js (static export)",
        why: "The content changes weekly, not every second. Static pages are fast, cheap to host and hard to break.",
      },
      {
        name: "Sanity CMS",
        why: "Structured content with a friendly editor, so volunteers can publish a trail guide without touching code.",
      },
      {
        name: "Tailwind CSS",
        why: "Design tokens live in one config file, which keeps both my code and AI-generated code on the same scale.",
      },
      {
        name: "GitHub Actions",
        why: "Every pull request gets an automatic quality check, so nothing reaches the live site unreviewed.",
      },
      {
        name: "Plausible Analytics",
        why: "Privacy-friendly analytics with no cookie banner, which matters for a community organisation.",
      },
    ],
    aiTools: [
      {
        tool: "v0",
        model: "v0's built-in model",
        usedFor: "Exploring three layout directions from wireframes in an afternoon.",
        why: "Fast for showing the client options. I treated the output as a sketch and rewrote the markup by hand.",
      },
      {
        tool: "GitHub Copilot (agent mode)",
        model: "Selected per task in VS Code",
        usedFor: "Implementing pages and components from the agreed design.",
        why: "The club already used GitHub, so issues, pull requests and the AI assistant live in one place.",
      },
      {
        tool: "Copilot code review",
        model: "GitHub-managed",
        usedFor: "A first-pass review on every pull request.",
        why: "It catches small mistakes early, so my own review time goes to structure and content.",
      },
      {
        tool: "Gemini API",
        model: "Gemini 2.5 Pro",
        usedFor: "Converting 140 legacy HTML pages into structured CMS content.",
        why: "A very large context window let it read whole sections of the old site at once and keep cross-links consistent.",
      },
    ],
    custom: [
      {
        type: "Rules",
        name: "copilot-instructions.md",
        file: ".github/copilot-instructions.md",
        what: "Repository instructions covering semantic HTML, the Tailwind token scale and the club's tone of voice.",
        why: "Without it, every suggestion needed the same corrections. With it, the first draft is usually close.",
      },
      {
        type: "Agent",
        name: "content-migrator",
        file: ".github/agents/content-migrator.agent.md",
        what: "Converts one legacy page into the CMS schema and writes a validation report listing anything it was unsure about.",
        why: "Migrating 140 pages by hand would take weeks. The report tells me exactly which pages need a human look.",
      },
      {
        type: "Skill",
        name: "seo-check",
        file: ".github/skills/seo-check/SKILL.md",
        what: "Checks a new page for a title, description, heading order, image alt text and internal links.",
        why: "Volunteers will add pages for years. A repeatable check keeps quality steady after I hand the site over.",
      },
      {
        type: "CI action",
        name: "pr-preview-audit",
        file: ".github/workflows/pr-preview-audit.yml",
        what: "Runs Lighthouse and a broken-link checker on each preview deployment and posts the results on the pull request.",
        why: "It makes performance and broken links visible at review time instead of after launch.",
      },
    ],
    judgment: [
      {
        title: "Throwing away the generated layout code",
        body: "The v0 prototypes looked right and were built from nested divs with no landmarks or heading structure. I kept the visual direction and rewrote the markup semantically.",
      },
      {
        title: "Not trusting a migration I could not read in full",
        body: "I could not review 140 pages line by line, so the agent had to flag its own uncertainty. The reports surfaced 12 pages with broken links or missing images, and I spot-checked a further 20 by hand.",
      },
    ],
    results: [
      { value: "140", label: "Legacy pages migrated in four days" },
      { value: "12", label: "Problem pages flagged by validation before launch" },
      { value: "100", label: "Lighthouse accessibility score" },
    ],
    takeaway:
      "The right tool changed with the task: one for sketching, one for building, one for bulk content. Knowing which to pick is the skill.",
  },
];

const accents = ["accent-green", "accent-salmon", "accent-pink"];

/** Accent colour classes for the project at this position in the list. */
export function accentClass(index: number) {
  return `accent ${accents[index % accents.length]}`;
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
