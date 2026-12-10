// Placeholder contribution graph. The counts are generated from a fixed seed
// so the graph looks the same on every render. To show real activity, replace
// `buildWeeks` with data from the GitHub GraphQL API (contributionsCollection).

const WEEKS = 53;
const MONTHS: [label: string, week: number][] = [
  ["Aug", 0],
  ["Sep", 2],
  ["Oct", 6],
  ["Nov", 11],
  ["Dec", 15],
  ["Jan", 19],
  ["Feb", 24],
  ["Mar", 28],
  ["Apr", 32],
  ["May", 36],
  ["Jun", 41],
  ["Jul", 45],
  ["Aug", 50],
];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
const TIME_OFF = new Set([6, 43]); // weeks with no activity

function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildWeeks() {
  const random = seededRandom(2026);
  return Array.from({ length: WEEKS }, (_, week) =>
    Array.from({ length: 7 }, (_, day) => {
      const roll = random();
      const size = random();
      const weekend = day === 0 || day === 6;
      if (weekend || TIME_OFF.has(week) || roll < 0.05) return 0;
      if (roll < 0.45) return 1 + Math.floor(size * 3);
      if (roll < 0.75) return 4 + Math.floor(size * 3);
      if (roll < 0.92) return 7 + Math.floor(size * 3);
      return 10 + Math.floor(size * 5);
    }),
  );
}

function level(count: number) {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

export default function GitHubContributions({ profileUrl }: { profileUrl: string }) {
  const weeks = buildWeeks();
  const days = weeks.flat();
  const total = days.reduce((sum, count) => sum + count, 0);
  const activeDays = days.filter((count) => count > 0).length;
  const busiest = Math.max(...days);

  return (
    <div className="contrib">
      <p className="dek-lg">
        <strong className="contrib-total">{total.toLocaleString("en-US")}</strong> contributions
        in the last year
      </p>

      <div className="contrib-scroll">
        <div
          className="contrib-graph"
          role="img"
          aria-label={`Contribution graph: ${total} contributions on ${activeDays} days in the last year, mostly on weekdays.`}
        >
          <div className="contrib-months eyebrow-loose" aria-hidden="true">
            {MONTHS.map(([label, week], i) => (
              <span key={i} style={{ gridColumn: week + 1 }}>
                {label}
              </span>
            ))}
          </div>
          <div className="contrib-days eyebrow-loose" aria-hidden="true">
            {DAY_LABELS.map((label, i) => (
              <span key={i}>{label}</span>
            ))}
          </div>
          <div className="contrib-cells" aria-hidden="true">
            {weeks.map((week, w) =>
              week.map((count, d) => <span key={`${w}-${d}`} className={`contrib-cell l${level(count)}`} />),
            )}
          </div>
        </div>
      </div>

      <div className="contrib-foot">
        <a href={profileUrl} className="btn-secondary">
          View my GitHub profile
        </a>
        <div className="contrib-legend label-sm muted" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className={`contrib-cell l${l}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="grid-3">
        <div className="stat">
          <span className="display-hero">{activeDays}</span>
          <span className="dek-md">Days with at least one contribution</span>
        </div>
        <div className="stat">
          <span className="display-hero">{busiest}</span>
          <span className="dek-md">Contributions on the busiest day</span>
        </div>
        <div className="stat">
          <span className="display-hero">0</span>
          <span className="dek-md">Weekend commits. I rest, then I ship</span>
        </div>
      </div>
    </div>
  );
}
