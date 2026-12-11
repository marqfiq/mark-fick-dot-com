import { Archivo, Spectral } from "next/font/google";
import TopoSheet from "../components/topo/TopoSheet";
import { WIDE, TALL } from "../components/topo/terrain";
import "./home.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-label", display: "swap" });
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-text",
  display: "swap",
});

const LINKEDIN = "https://linkedin.com/in/mark-fick";
const EMAIL = "mailto:markfick31415@gmail.com";
const GITHUB = "https://github.com/marqfiq";

// Stamped at build time, so every deploy carries its own revision date.
const REVISED = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

const route = [
  {
    place: "RetroFlow",
    years: "2025 – now",
    roles: [
      {
        role: "Founding Engineer, Full Stack",
        body: "Built and shipped a production SaaS platform end to end with React, Firebase, Stripe and LLM APIs, growing organically to 1,600 monthly active users. Owned data modeling, authentication, subscription billing and real-time collaboration.",
      },
    ],
  },
  {
    place: "Bowhead",
    years: "2022 – 2025",
    roles: [
      {
        role: "Senior Software Engineer, Data Platforms",
        body: "Owned data integrity across major system migrations, built automated ingestion pipelines and reconciliation reporting, and shipped internal operations tools as the company scaled toward IPO.",
      },
    ],
  },
  {
    place: "Lettuce Innovate",
    years: "2020 – 2022",
    roles: [
      {
        role: "Software Engineering Consultant",
        body: "Led technical engagements from discovery to handoff, building custom data and software solutions and automating manual financial and reporting processes.",
      },
    ],
  },
  {
    place: "Nationwide",
    years: "2016 – 2020",
    roles: [
      {
        role: "Software Engineer, Analytics · 2018 – 2020",
        body: "Automated finance business processes with data engineering and BI, and developed validation algorithms for general ledger entries to catch risks and anomalies.",
      },
      {
        role: "Software Engineer, Finance Data Governance · 2016 – 2018",
        body: "Ran risk and control analysis on financial data streams, built forecasting models for revenue and expenses, and standardized financial data pipelines.",
      },
    ],
  },
];

const toolkit: [string, string][] = [
  ["Stack", "TypeScript, Python, React, Node.js"],
  ["Data", "SQL, ETL/ELT, data modeling, analytics pipelines"],
  ["Infra", "Firebase, Postgres, AWS, Azure"],
  ["Systems", "Real-time apps, event-driven architecture"],
  ["Product", "Analytics instrumentation, funnel design, experimentation"],
  ["AI", "LLM APIs, agent workflows"],
];

function Arrow() {
  return (
    <svg className="topo-arrow" viewBox="0 0 20 12" aria-hidden="true">
      <path d="M1 6h16M12 1.5 17.5 6 12 10.5" />
    </svg>
  );
}

function Summit() {
  return (
    <svg className="topo-glyph" viewBox="0 0 24 20" aria-hidden="true">
      <path d="M12 2 22 18H2Z" />
      <circle cx="12" cy="13" r="1.6" />
    </svg>
  );
}

function Ticks() {
  // Graticule ticks along a neat line, used as section rules.
  return <div className="topo-rule" aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className={`topo ${archivo.variable} ${spectral.variable}`}>
      <a className="topo-skip" href="#main">
        Skip to content
      </a>

      <header className="topo-margin topo-margin--top">
        <a className="topo-wordmark" href="#top" aria-label="Mark Fick, back to top">
          Mark Fick
        </a>
        <nav aria-label="Sections">
          <ul className="topo-nav">
            <li><a href="#projects">Projects</a></li>
            <li><a href="#route">Experience</a></li>
            <li><a href="/consulting">Consulting</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="topo-hero" aria-labelledby="hero-name">
          <div className="topo-frame">
            <div className="topo-ticks" aria-hidden="true" />
            <span className="topo-coord topo-coord--tl" aria-hidden="true">47°37′30″</span>
            <span className="topo-coord topo-coord--tr" aria-hidden="true">122°20′</span>
            <span className="topo-coord topo-coord--bl" aria-hidden="true">122°22′30″</span>
            <span className="topo-coord topo-coord--br" aria-hidden="true">47°35′</span>

            <TopoSheet layout={WIDE} className="topo-only-wide" />
            <TopoSheet layout={TALL} className="topo-only-tall" />

            <div className="topo-titleblock">
              <h1 id="hero-name" className="topo-name">Mark Fick</h1>
              <p className="topo-role">Technical founder and builder · Seattle, Washington</p>
              <p className="topo-lede">
                I find where software teams lose time to friction, then build the products and systems that
                remove it. Ten years of engineering, from finance data systems to building RetroFlow.
              </p>
              <div className="topo-actions">
                <a className="topo-button" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                  <Arrow />
                </a>
                <a className="topo-link" href={EMAIL}>
                  or send an email
                </a>
              </div>
              <p className="topo-colophon">
                <span className="topo-revised">Revised {REVISED}</span>
                <span>Contour interval 100 feet</span>
              </p>
            </div>

            <aside className="topo-legend" aria-label="Map legend">
              <h2 className="topo-legend-title">Legend</h2>
              <ul>
                <li>
                  <svg viewBox="0 0 36 10" aria-hidden="true"><path className="lg-route" d="M1 5h34" /></svg>
                  Career route, 2016 to now
                </li>
                <li>
                  <svg viewBox="0 0 36 10" aria-hidden="true"><circle className="lg-waypoint" cx="18" cy="5" r="4" /></svg>
                  Waypoint: where I worked
                </li>
                <li>
                  <svg viewBox="0 0 36 14" aria-hidden="true"><path className="lg-bm" d="M18 1l7 12H11Z" /></svg>
                  Benchmark: me, today
                </li>
                <li>
                  <svg viewBox="0 0 36 10" aria-hidden="true"><path className="lg-index" d="M1 6c8-5 12 3 20-1s10-2 14 0" /></svg>
                  Index contour, every 500 ft
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="projects" className="topo-section" aria-labelledby="projects-title">
          <Ticks />
          <h2 id="projects-title" className="topo-h2">Built along the way</h2>
          <p className="topo-intro">
            Products I&rsquo;ve shipped, and what each one is for.
          </p>

          <article className="topo-summit">
            <div className="topo-summit-head">
              <Summit />
              <div>
                <h3 className="topo-h3">RetroFlow</h3>
                <p className="topo-summit-note">Current summit · 2025 to now</p>
              </div>
            </div>
            <div className="topo-summit-body">
              <p>
                A platform that helps engineering teams surface and resolve the friction in how they actually
                work. As AI speeds up how much code gets written, the bottleneck moves to review, coordination
                and decisions. RetroFlow is where I work on that in practice: async-first retrospectives built
                around the feedback loops that change how a team operates.
              </p>
              <p>
                I built it end to end, from data model to billing. It has grown organically to 1,600 monthly
                active users.
              </p>
              <a className="topo-link topo-link--strong" href="https://retroflow.io" target="_blank" rel="noopener noreferrer">
                retroflow.io <Arrow />
              </a>
            </div>
          </article>

          <div className="topo-gazetteer">
            <article className="topo-entry topo-entry--split">
              <div>
                <h3 className="topo-h3">Ambry Journal</h3>
                <a className="topo-url" href="https://ambryjournal.com" target="_blank" rel="noopener noreferrer">ambryjournal.com</a>
              </div>
              <p>
                A simple journaling app I built for my partner. It started as a personal project and became a
                product I&rsquo;m proud of.
              </p>
            </article>

            <article className="topo-entry topo-entry--figure">
              <div>
                <h3 className="topo-h3">Agent Context Audit</h3>
                <a className="topo-url" href="https://retroflow.io/ai-context-audit" target="_blank" rel="noopener noreferrer">retroflow.io/ai-context-audit</a>
                <p>
                  A focused audit that turns scattered repo knowledge into reusable context for AI coding agents:
                  architecture, workflows, conventions, known pitfalls and risk areas, so agents start with what
                  they need instead of rediscovering the codebase.
                </p>
              </div>
              <a className="topo-figure" href="https://retroflow.io/ai-context-audit" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <img src="/agent-context-audit.png" alt="" loading="lazy" width={1024} height={576} />
              </a>
            </article>

            <article className="topo-entry topo-entry--figure topo-entry--flip">
              <div>
                <h3 className="topo-h3">AI Project ROI</h3>
                <a className="topo-url" href="https://retroflow.io/ai-project-roi" target="_blank" rel="noopener noreferrer">retroflow.io/ai-project-roi</a>
                <p>
                  A feasibility and ROI calculator for deciding whether an AI project is worth building. It scores
                  readiness across data quality, stakeholders and complexity, and lays out implementation paths
                  with estimated hours and value saved.
                </p>
              </div>
              <a className="topo-figure" href="https://retroflow.io/ai-project-roi" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
                <img src="/ai-project-roi.png" alt="" loading="lazy" width={1024} height={678} />
              </a>
            </article>
          </div>
        </section>

        <section id="route" className="topo-section" aria-labelledby="route-title">
          <Ticks />
          <h2 id="route-title" className="topo-h2">The route so far</h2>
          <p className="topo-intro">
            Ten years across finance data, consulting, and building a product from the ground up.
          </p>
          <ol className="topo-route-log">
            {route.map((r) => (
              <li key={r.place}>
                <h3 className="topo-place">
                  {r.place} <span className="topo-place-years">{r.years}</span>
                </h3>
                {r.roles.map((x) => (
                  <div key={x.role} className="topo-stop">
                    <p className="topo-stop-role">{x.role}</p>
                    <p>{x.body}</p>
                  </div>
                ))}
              </li>
            ))}
          </ol>
        </section>

        <section id="toolkit" className="topo-section topo-section--split" aria-labelledby="toolkit-title">
          <Ticks />
          <div>
            <h2 id="toolkit-title" className="topo-h2">Toolkit</h2>
            <p className="topo-intro">What I reach for when I build.</p>
          </div>
          <div className="topo-toolbox">
            <dl className="topo-toolkit">
              {toolkit.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="topo-section" aria-labelledby="inset-title">
          <div className="topo-inset">
            <h2 id="inset-title" className="topo-inset-title">Separately: the Engineering Handoff Sprint</h2>
            <p>
              With Helen He, I run a fixed two-week engagement that connects the coding agents a team already uses
              to its Jira, Confluence and code, so rough feature requests become implementation-ready tickets.
            </p>
            <a className="topo-link topo-link--strong" href="/consulting">
              See how the Sprint works <Arrow />
            </a>
          </div>
        </section>

        <section id="contact" className="topo-close" aria-labelledby="contact-title">
          <Ticks />
          <h2 id="contact-title" className="topo-close-title">Say hello.</h2>
          <p className="topo-close-body">
            Whether you&rsquo;d like to work with me or find out more about what I&rsquo;m building, I&rsquo;d love to
            hear from you. Outside of work I&rsquo;m usually tinkering with a side project, traveling, or finding a good
            cup of coffee.
          </p>
          <div className="topo-actions">
            <a className="topo-button" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn
              <Arrow />
            </a>
            <a className="topo-link" href={EMAIL}>Email</a>
            <a className="topo-link" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </section>
      </main>

      <footer className="topo-margin topo-margin--bottom">
        <span>Mark Fick · Seattle, Washington</span>
        <span>47°36′N 122°20′W</span>
        <span className="topo-revised">Revised {REVISED}</span>
        <span>Terrain generated, not surveyed</span>
      </footer>
    </div>
  );
}
