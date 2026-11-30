import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering Handoff Sprint | Mark Fick",
  description:
    "Turn rough feature requests into implementation-ready work in minutes, using the tools and knowledge your team already has.",
};

const BOOKING_URL = "https://calendly.com/markfick31415/new-meeting";

// Flip to true once the walkthrough video is ready (and swap the placeholder
// frame in the "See it work" section for the real video).
const SHOW_WALKTHROUGH = false;

// Sections after the walkthrough swap background colors when it's hidden,
// so the light/dark alternation stays intact.
const bg = (alt: boolean) => (alt !== !SHOW_WALKTHROUGH ? "bg-bg-alt" : "bg-bg");

const focusRing =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose";

const h2 = "font-serif text-[clamp(1.6rem,4.5vw,2.4rem)] leading-[1.1] tracking-[-0.02em] text-text-head text-balance";

const Arrow = () => (
  <svg
    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={BOOKING_URL}
      className="group inline-flex items-center gap-2 rounded-full bg-text-head text-bg px-6 py-3 text-sm font-medium transition-[background-color,transform] duration-200 hover:bg-accent-rose active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose"
    >
      {children}
      <Arrow />
    </a>
  );
}

/* ---------- Before / after visual ---------- */

function RoughRequest() {
  return (
    <div className="rounded-[14px] border border-border bg-surface px-5 py-4 shadow-lg shadow-black/30 -rotate-[1.5deg]">
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full bg-accent-rose/30 flex items-center justify-center text-[0.6rem] font-medium text-accent-rose"
          aria-hidden="true"
        >
          PM
        </div>
        <span className="text-xs text-muted-2">#product · 9:42 AM</span>
      </div>
      <p className="text-sm text-text-mid leading-[1.55]">
        can we let people export a retro as a PDF? a couple customers asked again this week 🙏
      </p>
    </div>
  );
}

function ReadyTicket() {
  return (
    <div className="ticket-arrive rounded-[14px] border border-border bg-bg-alt shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border-2">
        <span className="font-mono text-xs text-muted-2">RETRO-482</span>
        <span className="text-[0.7rem] font-medium text-accent border border-accent/40 rounded-full px-2.5 py-[2px]">
          Ready for review
        </span>
      </div>
      <div className="px-5 py-4 flex flex-col gap-3 text-xs leading-[1.5]">
        <div className="text-base text-text-head font-medium tracking-[-0.01em]">
          Export a completed retrospective to PDF
        </div>

        <TicketBlock title="User outcome">
          Facilitators can share a finished retro with stakeholders who don&apos;t use the app.
        </TicketBlock>

        <TicketBlock title="Context">
          <ul className="flex flex-col gap-[2px] text-muted-2">
            <li className="font-mono text-[0.7rem]">src/features/retro/ExportMenu.tsx</li>
            <li>
              <span className="font-mono text-[0.7rem]">functions/exports/csvExport.ts</span> (reuse the formatter)
            </li>
            <li>Confluence: Retro data model</li>
          </ul>
        </TicketBlock>

        <TicketBlock title="Acceptance criteria">
          <ul className="flex flex-col gap-1">
            {[
              "Export option only shown for closed retros",
              "Anonymous cards stay anonymous in the PDF",
              "Action items render with owner and due date",
            ].map((c) => (
              <li key={c} className="flex gap-2">
                <span className="mt-[3px] w-3 h-3 shrink-0 rounded-[3px] border border-muted-3" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </TicketBlock>

        <TicketBlock title="Open question">Should paid-plan branding be removed from exports?</TicketBlock>
      </div>
    </div>
  );
}

function TicketBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-muted-2 mb-1">{title}</div>
      <div className="text-text-body">{children}</div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <figure className="relative flex flex-col gap-2" aria-label="A rough Slack request turned into a ready ticket">
      <div className="max-w-[320px]">
        <div className="text-xs text-muted-2 mb-2">Before</div>
        <RoughRequest />
      </div>
      <div className="flex items-center gap-3 pl-6 text-muted-2" aria-hidden="true">
        <svg className="w-5 h-8" viewBox="0 0 20 40" fill="none" stroke="currentColor">
          <path d="M10 2 C 2 14, 18 22, 10 36" strokeWidth={1.2} strokeLinecap="round" />
          <path d="M5 31 L10 37 L15 31" strokeWidth={1.2} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-serif italic text-sm">a few minutes later</span>
      </div>
      <div>
        <div className="text-xs text-muted-2 mb-2">After</div>
        <ReadyTicket />
      </div>
    </figure>
  );
}

/* ---------- Page ---------- */

const ticketContents = [
  "Clear requirements and user outcomes",
  "Relevant documentation and code references",
  "Meaningful acceptance criteria",
  "Testing considerations",
  "Open questions that need answers",
];

const sprintSteps = [
  {
    name: "Understand",
    when: "Days 1–3",
    body: "We find where your team loses time preparing, clarifying and handing off work.",
  },
  {
    name: "Implement",
    when: "Days 3–7",
    body: "We connect your existing tools and build a workflow around your engineering practices.",
  },
  {
    name: "Validate",
    when: "Days 7–9",
    body: "We run it against real feature requests and refine it with your team's feedback.",
  },
  {
    name: "Enable",
    when: "Day 10",
    body: "We hand over a working solution and teach your team to use and maintain it.",
  },
];

const stack = [
  ["Coding agents", "Claude Code, Codex, Cursor"],
  ["Tickets", "Jira, Linear"],
  ["Documentation", "Confluence, Notion, Google Docs"],
  ["Code", "GitHub, GitLab"],
];

const fitSignals = [
  "Engineers regularly need clarification before starting work.",
  "Product managers spend hours a week preparing tickets.",
  "Important knowledge lives across Jira, Confluence, Slack and the codebase.",
  "Engineering overhead is growing alongside headcount.",
];

export default function ConsultingPage() {
  return (
    <main className="w-full">
      {/* Header */}
      <header className="w-full">
        <div className="max-w-[1080px] mx-auto px-[20px] py-6 flex items-center justify-between">
          <Link href="/" className={`font-serif text-lg font-bold text-text-head tracking-[-0.02em] ${focusRing}`}>
            Mark Fick
          </Link>
          <a
            href={BOOKING_URL}
            className={`group inline-flex items-center gap-1.5 text-xs text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}
          >
            book a call
            <Arrow />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full bg-bg">
        <div className="w-full max-w-[1080px] mx-auto px-[20px] pt-[40px] pb-[96px] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-16 lg:items-start">
          <div className="lg:min-h-[calc(100svh-220px)] flex flex-col justify-center">
            <h1 className="font-serif text-[clamp(2.1rem,6.5vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.035em] text-text-head mb-7">
              Your engineers should be <em className="italic text-accent-rose">building</em>, not chasing context.
            </h1>
            <p className="text-lg text-text-mid leading-[1.55] mb-10 max-w-[520px]">
              Turn rough feature requests into implementation-ready work in minutes, using the tools and
              knowledge your team already has.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <PrimaryButton>Book an introductory call</PrimaryButton>
              <a
                href="#how-it-works"
                className={`group inline-flex items-center gap-2 text-sm text-text-mid font-medium hover:text-text-head transition-colors ${focusRing}`}
              >
                See how it works
                <Arrow />
              </a>
            </div>
          </div>

          <div className="lg:self-center">
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="w-full bg-bg-alt">
        <div className="max-w-[860px] mx-auto px-[20px] py-[104px]">
          <h2 className={`${h2} mb-10 max-w-[640px]`}>Good ideas shouldn&apos;t get stuck in bad handoffs.</h2>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr] rounded-[16px] border border-border overflow-hidden">
            <div className="p-7 md:p-8 bg-bg/60">
              <div className="flex items-baseline justify-between mb-5 text-sm">
                <span className="font-medium text-text-mid">Then</span>
                <span className="text-muted-2 tabular-nums">about 5 engineers</span>
              </div>
              <p className="font-serif text-xl text-text-mid leading-[1.4]">
                A quick conversation was enough to get work moving.
              </p>
            </div>
            <div className="p-7 md:p-8 bg-surface border-t md:border-t-0 md:border-l border-border">
              <div className="flex items-baseline justify-between mb-5 text-sm">
                <span className="font-medium text-accent-rose">Now</span>
                <span className="text-muted-2 tabular-nums">30+ engineers</span>
              </div>
              <ul className="flex flex-col gap-3 text-base text-text-body leading-[1.5]">
                {[
                  "Tickets need far more detail.",
                  "Knowledge is scattered across tools.",
                  "Engineers search for context before they can start.",
                  "Requirements get clarified, missed and revisited.",
                ].map((s) => (
                  <li key={s} className="flex gap-3">
                    <span
                      className="mt-[0.55em] w-[6px] h-[6px] rounded-full bg-accent-rose/70 shrink-0"
                      aria-hidden="true"
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="font-serif italic text-[clamp(1.4rem,3.8vw,2rem)] text-text-mid leading-[1.25] mt-16 text-balance">
            The work before the work becomes a job of its own.{" "}
            <span className="not-italic text-text-head">We help you fix that.</span>
          </p>
        </div>
      </section>

      {/* The outcome */}
      <section className="w-full bg-bg">
        <div className="max-w-[860px] mx-auto px-[20px] py-[104px]">
          <h2 className={`${h2} mb-6 max-w-[680px]`}>
            Imagine starting every engineering task with the right context.
          </h2>
          <p className="text-base text-text-body leading-[1.65] mb-10 max-w-[620px]">
            Instead of manually assembling requirements, searching documentation and explaining the same systems
            over and over, your team starts with:
          </p>
          <ul className="flex flex-col">
            {ticketContents.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-4 py-4 border-b-[0.5px] border-border first:border-t-[0.5px]"
              >
                <svg className="w-4 h-4 shrink-0 translate-y-[2px] text-accent-rose" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-lg text-text-head tracking-[-0.01em]">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-base text-text-body leading-[1.65] max-w-[620px]">
            Generated from your team&apos;s existing knowledge, <span className="text-text-head">reviewed by your
            people</span>, and delivered straight into the workflow you already use.
          </p>
        </div>
      </section>

      {/* Demo */}
      {SHOW_WALKTHROUGH && (
        <section id="how-it-works" className="w-full bg-bg-alt scroll-mt-4">
          <div className="max-w-[860px] mx-auto px-[20px] py-[104px]">
            <h2 className={`${h2} mb-6`}>From idea to implementation-ready.</h2>
            <p className="text-base text-text-body leading-[1.65] mb-10 max-w-[620px]">
              Watch a simple feature request become a detailed engineering ticket, informed by existing code,
              documentation and previous work.
            </p>

            {/* Walkthrough video placeholder: replace with <video> or an embed */}
            <div className="relative aspect-video w-full rounded-[16px] border border-border bg-bg-dark overflow-hidden flex items-center justify-center">
              <div className="relative flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full border border-text-mid/50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-text-head ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <span className="text-sm text-muted-2">3-minute walkthrough, coming soon</span>
              </div>
            </div>

            <p className="mt-10 text-base text-text-body leading-[1.6] max-w-[620px]">
              No copy-pasting between tools, and no generic requirements disconnected from your product.
            </p>
          </div>
        </section>
      )}

      {/* Your tools */}
      <section className={`w-full ${bg(false)}`}>
        <div className="max-w-[860px] mx-auto px-[20px] py-[104px] grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-12 items-start">
          <div>
            <h2 className={`${h2} mb-6`}>Built around your team, not ours.</h2>
            <p className="text-base text-text-body leading-[1.65] mb-4">
              You don&apos;t need another platform to manage. We connect the coding agents your engineers already
              use to your tickets, docs and code, then build a workflow around how your team actually works.
            </p>
            <p className="text-base text-text-head leading-[1.65]">
              Your people stay in control of what gets approved and built.
            </p>
          </div>
          <dl className="md:mt-3">
            {stack.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[8.5rem_1fr] gap-4 py-4 border-b-[0.5px] border-border first:border-t-[0.5px]"
              >
                <dt className="text-sm text-muted-2">{k}</dt>
                <dd className="text-base text-text-head">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The Sprint */}
      <section id={SHOW_WALKTHROUGH ? undefined : "how-it-works"} className={`w-full ${bg(true)} scroll-mt-4`}>
        <div className="max-w-[1080px] mx-auto px-[20px] py-[104px]">
          <div>
            <h2 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] leading-[1.05] tracking-[-0.025em] text-text-head mb-5">
              The Engineering Handoff <em className="italic text-accent-rose">Sprint</em>
            </h2>
            <p className="text-lg text-text-mid leading-[1.55] mb-16 max-w-[620px]">
              A focused, two-week engagement to improve how work moves from idea to engineering.
            </p>
          </div>

          {/* Timeline: a vertical rail on small screens, a horizontal one on large */}
          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 pl-8 lg:pl-0">
            <span
              className="absolute left-[5px] top-2 bottom-2 w-px bg-border lg:left-0 lg:right-0 lg:top-[5px] lg:bottom-auto lg:w-auto lg:h-px"
              aria-hidden="true"
            />
            {sprintSteps.map((s) => (
              <li key={s.name} className="relative lg:pt-10">
                <span
                  className="absolute -left-8 top-[5px] lg:left-0 lg:top-0 w-[11px] h-[11px] rounded-full border border-accent-rose bg-bg-alt -translate-y-1/2 lg:translate-y-0"
                  aria-hidden="true"
                />
                <div className="text-sm text-muted-2 tabular-nums mb-2">{s.when}</div>
                <div className="text-lg text-text-head font-medium tracking-[-0.01em] mb-2">{s.name}</div>
                <p className="text-sm text-text-body leading-[1.6] max-w-[34ch]">{s.body}</p>
              </li>
            ))}
          </ol>

          <p className="mt-16 text-base text-text-body leading-[1.65]">
            Two weeks from kickoff to a workflow{" "}
            <span className="text-text-head">your team runs and maintains on its own.</span>
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className={`w-full ${bg(false)}`}>
        <div className="max-w-[860px] mx-auto px-[20px] py-[104px]">
          <h2 className={`${h2} mb-4`}>Built for growing software teams.</h2>
          <p className="text-base text-text-body leading-[1.65] mb-10">
            Typically 15–60 engineers, especially where:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {fitSignals.map((s) => (
              <li key={s} className="flex gap-4 text-base text-text-mid leading-[1.55]">
                <span className="mt-[0.6em] w-[6px] h-[6px] rounded-full bg-accent-rose shrink-0" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className={`w-full ${bg(true)}`}>
        <div className="max-w-[860px] mx-auto px-[20px] py-[120px] text-center flex flex-col items-center">
          <h2 className="font-serif text-[clamp(2rem,6vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-text-head mb-6 max-w-[680px] text-balance">
            Let&apos;s get your engineers back to <em className="italic text-accent-rose">building</em>.
          </h2>
          <p className="text-base text-text-body leading-[1.65] mb-10 max-w-[520px]">
            Tell us how work moves through your engineering team today. We&apos;ll show you where it can get better.
          </p>
          <PrimaryButton>Book a free introductory call</PrimaryButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-bg-dark border-t border-border-2">
        <div className="max-w-[860px] mx-auto px-[20px] py-12 flex flex-col items-center gap-5">
          <div className="flex flex-wrap justify-center items-center gap-4">
            <Link href="/" className={`font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}>
              home
            </Link>
            <span className="font-mono text-sm text-muted-3" aria-hidden="true">|</span>
            <a
              href="https://linkedin.com/in/mark-fick"
              className={`font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}
            >
              linkedin
            </a>
            <span className="font-mono text-sm text-muted-3" aria-hidden="true">|</span>
            <a
              href="mailto:markfick31415@gmail.com"
              className={`font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}
            >
              email
            </a>
          </div>
          <span className="font-mono text-sm text-text-body font-medium tracking-[0.02em]">Mark Fick</span>
        </div>
      </footer>
    </main>
  );
}
