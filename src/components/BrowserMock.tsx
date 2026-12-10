import type { Project } from "@/content/projects";

// Stand-in for a real browser screenshot. Replace with next/image
// once real captures exist.
export default function BrowserMock({
  variant,
  url,
  lifted = false,
}: {
  variant: Project["mock"];
  url: string;
  lifted?: boolean;
}) {
  return (
    <div className={`mock${lifted ? " lifted" : ""}`} role="img" aria-label={`Placeholder screenshot of ${url}`}>
      <div className="mock-bar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-url">{url}</span>
      </div>
      {variant === "booking" && (
        <div className="mock-body mock-booking">
          <div className="side">
            <span className="mock-block dark" style={{ height: 22, width: "70%" }} />
            <span className="mock-block line" />
            <span className="mock-block line" style={{ width: "80%" }} />
            <span className="mock-block" style={{ flex: 1 }} />
            <span className="mock-block dark" style={{ height: 26 }} />
          </div>
          <div className="cal">
            {Array.from({ length: 28 }, (_, i) => (
              <span key={i} className={`mock-block${[9, 10, 17].includes(i) ? " dark" : ""}`} />
            ))}
          </div>
        </div>
      )}
      {variant === "dashboard" && (
        <div className="mock-body mock-dashboard">
          <div className="stats">
            <span className="mock-block dark" />
            <span className="mock-block" />
            <span className="mock-block" />
          </div>
          <div className="bars">
            {[35, 55, 42, 70, 60, 88, 76, 95].map((h, i) => (
              <span key={i} className={`mock-block${i === 7 ? " dark" : ""}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}
      {variant === "site" && (
        <div className="mock-body mock-site">
          <div className="banner">
            <span className="mock-block" style={{ height: 16, width: "55%" }} />
            <span className="mock-block line" style={{ width: "38%", opacity: 0.6 }} />
          </div>
          <div className="tiles">
            <span className="mock-block" />
            <span className="mock-block" />
            <span className="mock-block" />
          </div>
        </div>
      )}
    </div>
  );
}
