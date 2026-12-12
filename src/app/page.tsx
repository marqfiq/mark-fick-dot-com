import SiteMenu, { type MenuGroup } from "../components/SiteMenu";

const LINKEDIN = "https://linkedin.com/in/mark-fick";
const EMAIL = "mailto:markfick31415@gmail.com";
const GITHUB = "https://github.com/marqfiq";

const MENU: MenuGroup[] = [
  {
    label: "Products",
    items: [
      { label: "RetroFlow", href: "https://retroflow.io", note: "Async retrospectives for engineering teams" },
      { label: "Ambry Journal", href: "https://ambryjournal.com", note: "A simple journaling app" },
    ],
  },
  {
    label: "AI tools",
    items: [
      { label: "Agent Context Audit", href: "https://retroflow.io/ai-context-audit", note: "Turns repo knowledge into context for AI agents" },
      { label: "AI Project ROI", href: "https://retroflow.io/ai-project-roi", note: "Is this AI project worth building?" },
    ],
  },
  {
    label: "Games",
    items: [
      { label: "Mega Funopoly", href: "https://megafunopoly.web.app", note: "Property trading in any theme you can imagine" },
      { label: "Chugga Chugga Choo Choo Empire", href: "https://chugga-chugga-choo-choo-empire.web.app", note: "Build a railroad empire across 12 maps" },
    ],
  },
  { label: "Consulting", href: "/consulting" },
  {
    label: "Elsewhere",
    items: [
      { label: "LinkedIn", href: LINKEDIN },
      { label: "GitHub", href: GITHUB },
      { label: "Email", href: EMAIL },
    ],
  },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** An inline link inside the bio: the claim is the link to its proof. */
function L({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      {...(external ? ext : {})}
      className="text-text-head underline decoration-accent-rose/60 decoration-1 underline-offset-[5px] transition-colors hover:decoration-accent-rose focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose"
    >
      {children}
    </a>
  );
}

const Arrow = () => (
  <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <header className="border-b border-border">
        <div className="mx-auto max-w-[1040px] px-5 py-4">
          <SiteMenu groups={MENU} />
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-[1040px] flex-1 gap-12 px-5 pb-20 pt-[clamp(48px,9vh,104px)] md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
        <div className="max-w-[620px]">
          <h1 className="m-0 font-serif text-[clamp(2.4rem,7vw,3.6rem)] font-normal leading-none tracking-[-0.03em] text-text-head">
            Hi, I&rsquo;m <em className="text-accent-rose">Mark</em>.
          </h1>

          <div className="mt-9 flex flex-col gap-6 font-serif text-[1.12rem] leading-[1.75] text-text-body">
            <p>
              I&rsquo;m a software engineer who finds where teams lose time to friction and builds what removes
              it. I built <L href="https://retroflow.io">RetroFlow</L>, an async retrospective tool now used by
              1,600 people a month, and a couple of tools for teams adopting AI: one that{" "}
              <L href="https://retroflow.io/ai-context-audit">turns a codebase into context AI agents can use</L>, and
              one that{" "}
              <L href="https://retroflow.io/ai-project-roi">tells you whether an AI project is worth building</L>.
            </p>
            <p>
              I&rsquo;ve been engineering for about ten years, starting in finance data systems. I also made{" "}
              <L href="https://ambryjournal.com">a journaling app for my partner</L>, and a couple of online games to
              play with friends: <L href="https://megafunopoly.web.app">Mega Funopoly</L> and{" "}
              <L href="https://chugga-chugga-choo-choo-empire.web.app">Chugga Chugga Choo Choo Empire</L>.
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
            <a
              href={EMAIL}
              className="text-[0.9rem] text-text-mid underline decoration-muted-3 underline-offset-4 transition-colors hover:text-text-head focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose"
            >
              or send an email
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
      </main>

      <footer className="mx-auto w-full max-w-[1040px] px-5 pb-8 text-[0.8rem] text-muted-3">
        Mark Fick · Seattle, Washington
      </footer>
    </div>
  );
}
