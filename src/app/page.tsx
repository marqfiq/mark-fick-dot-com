const LINKEDIN = "https://linkedin.com/in/mark-fick";
const EMAIL = "mailto:markfick31415@gmail.com";
const GITHUB = "https://github.com/marqfiq";

type Work = { label: string; href: string; image: string; note: string };
type Group = { key: string; label: string; color: string; items: Work[] };

// Each category has a color: its label, its card titles, and its segment of
// the stripe across the top of the page.
const WORK: Group[] = [
  {
    key: "products",
    label: "Products",
    color: "#8fb8e0",
    items: [
      { label: "RetroFlow", href: "https://retroflow.io", image: "/menu/retroflow.webp", note: "Async retrospectives for engineering teams. 1,600 monthly users." },
      { label: "Ambry Journal", href: "https://ambryjournal.com", image: "/menu/ambry-journal.webp", note: "A simple, private journaling space" },
    ],
  },
  {
    key: "ai-tools",
    label: "AI tools",
    color: "#9cc79a",
    items: [
      { label: "Agent Context Audit", href: "https://retroflow.io/ai-context-audit", image: "/menu/agent-context-audit.webp", note: "Turns repo knowledge into context for AI agents" },
      { label: "AI Project ROI", href: "https://retroflow.io/ai-project-roi", image: "/menu/ai-project-roi.webp", note: "Is this AI project worth building?" },
    ],
  },
  {
    key: "games",
    label: "Games",
    color: "#e3b867",
    items: [
      { label: "Mega Funopoly", href: "https://megafunopoly.web.app", image: "/menu/mega-funopoly.webp", note: "Property trading in any theme you can imagine" },
      { label: "Chugga Chugga Choo Choo Empire", href: "https://chugga-chugga-choo-choo-empire.web.app", image: "/menu/chugga-chugga.webp", note: "Build a railroad empire across 12 maps" },
    ],
  },
  {
    key: "consulting",
    label: "Consulting",
    color: "#d28fab",
    items: [
      { label: "Engineering Handoff Sprint", href: "/consulting", image: "/menu/consulting.webp", note: "Two weeks to turn rough feature requests into implementation-ready work" },
    ],
  },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const linkClass =
  "text-text-head underline decoration-accent-rose/60 decoration-1 underline-offset-[5px] transition-colors hover:decoration-accent-rose focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose";

/** An inline link inside the bio: the claim is the link to its proof. */
function L({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} {...(/^https?:/.test(href) ? ext : {})} className={linkClass}>
      {children}
    </a>
  );
}

const Arrow = () => (
  <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const quietLink =
  "text-[0.9rem] text-text-mid underline decoration-muted-3 underline-offset-4 transition-colors hover:text-text-head focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <div className="work-stripe" aria-hidden="true">
        {WORK.map(({ color: c }) => (
          <span key={c} style={{ background: c }} />
        ))}
      </div>

      <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pb-20 pt-[clamp(40px,7vh,72px)]">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
          <div className="max-w-[620px]">
            <h1 className="m-0 font-serif text-[clamp(2.4rem,7vw,3.6rem)] font-normal leading-none tracking-[-0.03em] text-text-head">
              Hi, I&rsquo;m <em className="text-accent-rose">Mark</em>.
            </h1>

            <div className="mt-9 flex flex-col gap-6 font-serif text-[1.12rem] leading-[1.75] text-text-body">
              <p>
                I&rsquo;m a software engineer who finds friction and removes it. I built{" "}
                <L href="https://retroflow.io">RetroFlow</L>, and a couple of{" "}
                <L href="#ai-tools">tools for teams adopting AI</L>.
              </p>
              <p>
                I&rsquo;ve been an engineer for about ten years, from financial data systems to full-stack apps. I
                also build side projects, like <L href="https://ambryjournal.com">a journaling app</L> and{" "}
                <L href="#games">online board games</L>.
              </p>
              <p>
                If your team is losing time to thin tickets and scattered context, I run{" "}
                <L href="/consulting">a two-week consulting sprint</L> that fixes the handoff.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={LINKEDIN}
                {...ext}
                className="group inline-flex items-center gap-2 rounded-full bg-text-head px-5 py-2.5 text-[0.9rem] font-medium text-bg transition-colors hover:bg-muted-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose"
              >
                Connect on LinkedIn <Arrow />
              </a>
              <a href={EMAIL} className={quietLink}>
                or send an email
              </a>
              <a href={GITHUB} {...ext} className={quietLink}>
                GitHub
              </a>
            </div>
          </div>

          <aside aria-labelledby="now-title" className="self-start rounded-2xl border border-border bg-bg-alt p-6 md:mt-3">
            <h2 id="now-title" className="m-0 text-[0.7rem] font-medium uppercase tracking-[0.16em] text-accent-rose">
              Now
            </h2>
            <ul className="mt-4 flex flex-col divide-y divide-border">
              <li className="pb-5">
                <p className="m-0 text-[0.95rem] font-medium text-text-head">Building RetroFlow</p>
                <p className="mt-1.5 font-serif text-[0.95rem] leading-relaxed text-muted-2">
                  Async-first retrospectives for engineering teams, as AI moves the bottleneck to review and decisions.
                </p>
                <a href="https://retroflow.io" {...ext} className="group mt-3 inline-flex items-center gap-1.5 text-[0.85rem] text-text-mid hover:text-text-head">
                  retroflow.io <Arrow />
                </a>
              </li>
              <li className="pt-5">
                <p className="m-0 text-[0.95rem] font-medium text-text-head">Booking the Engineering Handoff Sprint</p>
                <p className="mt-1.5 font-serif text-[0.95rem] leading-relaxed text-muted-2">
                  Two weeks to turn rough feature requests into implementation-ready engineering work.
                </p>
                <a href="/consulting" className="group mt-3 inline-flex items-center gap-1.5 text-[0.85rem] text-text-mid hover:text-text-head">
                  How it works <Arrow />
                </a>
              </li>
            </ul>
          </aside>
        </div>

        <section aria-labelledby="work-title" className="mt-[clamp(56px,7vh,72px)]">
          <h2 id="work-title" className="m-0 font-serif text-[1.6rem] font-normal tracking-[-0.01em] text-text-head">
            Things I&rsquo;ve made
          </h2>

          <div className="work-groups">
            {WORK.map((g) => (
              <div key={g.key} id={g.key} className="work-group" style={{ ["--c" as string]: g.color }}>
                <h3 className="work-group-label">{g.label}</h3>
                <ul className="work-cards">
                  {g.items.map((it) => (
                    <li key={it.label}>
                      <a href={it.href} {...(/^https?:/.test(it.href) ? ext : {})} className="work-card">
                        {/* Small static previews; next/image optimisation is off for static export. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={it.image} alt="" width={560} height={350} loading="lazy" decoding="async" />
                        <span className="work-card-body">
                          <span className="work-card-title">{it.label}</span>
                          <span className="work-card-note">{it.note}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="work-elsewhere">
            <span className="work-elsewhere-label">Elsewhere</span>
            <a href={LINKEDIN} {...ext}>LinkedIn</a>
            <a href={GITHUB} {...ext}>GitHub</a>
            <a href={EMAIL}>Email</a>
          </p>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-[1040px] px-5 pb-8 text-[0.8rem] text-muted-3">
        Mark Fick · Seattle, Washington
      </footer>
    </div>
  );
}
