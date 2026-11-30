import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering Handoff Sprint | Mark Fick & Helen He",
  description:
    "Turn rough feature requests into implementation-ready work in minutes, using the tools and knowledge your team already has.",
};

const BOOKING_URL = "https://calendly.com/markfick31415/new-meeting";

// Flip to true once the walkthrough video is ready (and swap the placeholder
// frame in the "See it work" section for the real video).
const SHOW_WALKTHROUGH = false;

const focusRing =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose";

const h2 = "font-serif text-[clamp(1.6rem,4.5vw,2.4rem)] leading-[1.1] tracking-[-0.02em] text-text-head text-balance";

const CTA_LABEL = "Book a call";
const CALL_NOTE = "Free, 30 minutes, on Calendly";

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

const NewTabHint = () => <span className="sr-only"> (opens Calendly in a new tab)</span>;

function PrimaryButton() {
  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 rounded-full bg-text-head text-bg px-6 py-3 min-h-[44px] text-sm font-medium transition-[background-color,transform] duration-200 hover:bg-accent-rose active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose"
    >
      {CTA_LABEL}
      <NewTabHint />
      <Arrow />
    </a>
  );
}

function BookingAction({ align = "start" }: { align?: "start" | "center" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${align === "center" ? "justify-center" : ""}`}>
      <PrimaryButton />
      <span className="text-sm text-muted-2">{CALL_NOTE}</span>
    </div>
  );
}

/* ---------- Before / after visual ---------- */

function RoughRequest() {
  return (
    <div className="rounded-[14px] border border-border bg-surface px-5 py-4 shadow-lg shadow-black/30 -rotate-[1.5deg]">
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full bg-accent-rose/25 flex items-center justify-center text-[0.6rem] font-medium text-text-mid"
          aria-hidden="true"
        >
          PM
        </div>
        <span className="text-xs text-muted-2">#product · 9:42 AM</span>
      </div>
      <p className="text-sm text-text-mid leading-[1.55]">
        can admins download their invoices as PDFs? support got asked three times this week 🙏
      </p>
    </div>
  );
}

function ReadyTicket() {
  return (
    <div className="ticket-arrive rounded-[14px] border border-border bg-bg-alt shadow-2xl shadow-black/40 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-border-2">
        <span className="font-mono text-xs text-muted-2">PLAT-482</span>
        <span className="text-[0.7rem] font-medium text-accent border border-accent/40 rounded-full px-2.5 py-[2px]">
          Ready for review
        </span>
      </div>
      <div className="px-5 py-4 flex flex-col gap-3 text-xs leading-[1.5]">
        <div className="text-base text-text-head font-medium tracking-[-0.01em]">
          Download past invoices as PDF from billing settings
        </div>

        <TicketBlock title="User outcome">
          Account admins get their invoices themselves instead of asking support.
        </TicketBlock>

        <TicketBlock title="Context">
          <ul className="flex flex-col gap-[2px] text-muted-2">
            <li className="font-mono text-[0.72rem]">src/billing/InvoiceList.tsx</li>
            <li>
              <span className="font-mono text-[0.72rem]">services/invoices/renderInvoice.ts</span> (reuse the email
              template)
            </li>
            <li>Confluence: Billing data model</li>
          </ul>
        </TicketBlock>

        <TicketBlock title="Acceptance criteria">
          <ul className="flex flex-col gap-1">
            {[
              "Download action only shown to account admins",
              "PDF matches the emailed invoice, tax lines included",
              "Voided invoices are clearly marked as void",
            ].map((c) => (
              <li key={c} className="flex gap-2">
                <span className="mt-[3px] w-3 h-3 shrink-0 rounded-[3px] border border-muted-2" aria-hidden="true" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </TicketBlock>

        <TicketBlock title="Open question">Should invoices from closed sub-accounts be included?</TicketBlock>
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
      <figcaption className="mt-3 text-sm text-muted-2 leading-[1.55] max-w-[440px]">
        An example. Tickets are drafted from your existing code and docs, then reviewed by your people before they reach engineering.
      </figcaption>
    </figure>
  );
}

/* ---------- Page ---------- */

const sprintSteps = [
  {
    name: "Understand",
    when: "Days 1–3",
    body: "We find where your team loses time preparing, clarifying and handing off work.",
  },
  {
    name: "Implement",
    when: "Days 3–7",
    body: "We connect Claude to your Jira, Confluence and GitHub, and build a workflow around how you work.",
  },
  {
    name: "Validate",
    when: "Days 7–9",
    body: "We run it against real feature requests and refine it with your team's feedback.",
  },
  {
    name: "Enable",
    when: "Day 10",
    body: "We hand over the working process with its docs, and train your team on a handoff call.",
  },
];

const deliverables = [
  "A working process for turning requests into ready tickets",
  "Claude connected to your Jira and Confluence",
  "Written docs your team can maintain",
  "A handoff training call for your team",
];

const stack = [
  ["Agent", "Claude, Claude Code"],
  ["Tickets & docs", "Jira, Confluence"],
  ["Code", "GitHub"],
];

const fitSignals = [
  "Engineers regularly need clarification before starting work.",
  "Product managers spend hours a week preparing tickets.",
  "Important knowledge lives across Jira, Confluence, Slack and the codebase.",
  "Engineering overhead is growing alongside headcount.",
];

const people = [
  { name: "Mark Fick", role: "Software engineer, 10 years", photo: "/profile.jpg", initial: "M" },
  { name: "Helen He", role: "Technical project manager, 10 years", photo: "/helen.jpg", initial: "H" },
];

const faqs = [
  {
    q: "What happens on the call?",
    a: "It's free and takes 30 minutes. We walk through how work reaches your engineers today, sketch what we'd set up for your team, and if it's a fit, agree on next steps.",
  },
  {
    q: "What does it cost?",
    a: "Launch pricing is $5,000, flat, for the full two weeks.",
  },
  {
    q: "What access do you need?",
    a: "Accounts in your own Atlassian workspace and your own Claude organization. Claude connects through Atlassian's official connector, so it only sees what those accounts can see. Nothing is copied to our systems, and our access is removed at handover.",
  },
  {
    q: "How much of our team's time does it take?",
    a: "About 6–8 hours across your team over the two weeks, and no more than about 3 for any one person: a kickoff, a few short interviews, a PM testing it on real requests, and a training call. We do the rest.",
  },
  {
    q: "What happens after the two weeks?",
    a: "Two weeks of fixes by email if anything we built breaks, and a 30-minute check-in after 30 days to see how it's working. If you want more help after that, we'll quote it separately.",
  },
];

export default function ConsultingPage() {
  return (
    <main className="w-full [&_p]:text-pretty">
      {/* Header */}
      <header className="w-full">
        <div className="max-w-[1080px] mx-auto px-[20px] py-4 flex items-center justify-between">
          <span className="font-serif text-lg font-bold text-text-head tracking-[-0.02em]">
            Mark Fick &amp; Helen He
          </span>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-muted-3 text-sm text-text-head transition-colors duration-150 hover:border-accent-rose hover:text-accent-rose focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-rose"
          >
            {CTA_LABEL}
            <NewTabHint />
            <Arrow />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full">
        <div className="w-full max-w-[1080px] mx-auto px-[20px] pt-[48px] lg:pt-[40px] pb-[104px] grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-16 lg:items-start">
          <div className="lg:pt-[96px]">
            <h1 className="font-serif text-[clamp(2.1rem,6.5vw,3.4rem)] font-normal leading-[1.02] tracking-[-0.035em] text-text-head mb-7 text-balance">
              Your engineers should be <em className="italic text-accent-rose">building</em>, not chasing context.
            </h1>
            <p className="text-lg text-text-mid leading-[1.55] mb-10 max-w-[520px]">
              Turn rough feature requests into implementation-ready work in minutes, using the tools and
              knowledge your team already has.
            </p>
            <BookingAction />
            <a
              href="#how-it-works"
              className={`group mt-6 inline-flex items-center gap-2 min-h-[44px] text-sm text-text-mid font-medium hover:text-text-head transition-colors ${focusRing}`}
            >
              How the two weeks work
              <Arrow />
            </a>
          </div>

          <div>
            <BeforeAfter />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="w-full border-t border-border-2">
        <div className="max-w-[860px] mx-auto px-[20px] pt-[104px] pb-[88px]">
          <h2 className={`${h2} mb-10 max-w-[640px]`}>Good ideas shouldn&apos;t get stuck in bad handoffs.</h2>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.35fr] rounded-[16px] border border-border overflow-hidden">
            <div className="p-7 md:p-8 bg-bg-alt">
              <div className="mb-5 text-sm font-medium text-text-mid">When the team was small</div>
              <p className="font-serif text-xl text-text-mid leading-[1.4]">
                A quick conversation was enough to get work moving.
              </p>
            </div>
            <div className="p-7 md:p-8 bg-surface border-t md:border-t-0 md:border-l border-border">
              <div className="mb-5 text-sm font-medium text-accent-rose">As it grows</div>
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
          <div className="mt-10">
            <BookingAction />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="w-full">
        <div className="max-w-[860px] mx-auto px-[20px] pt-[40px] pb-[104px]">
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
          <p className="mt-10 text-base text-text-body leading-[1.65]">
            <span className="text-text-head">You&apos;ll need:</span> Jira and Confluence, a Claude organization, and
            GitHub.
          </p>
        </div>
      </section>

      {/* Demo */}
      {SHOW_WALKTHROUGH && (
        <section className="w-full">
          <div className="max-w-[860px] mx-auto px-[20px] py-[88px]">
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
                <span className="text-sm text-muted-2">3-minute walkthrough</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Your tools */}
      <section className="w-full">
        <div className="max-w-[860px] mx-auto px-[20px] pt-[40px] pb-[104px] grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-12 items-start">
          <div>
            <h2 className={`${h2} mb-6`}>Built around your team, not ours.</h2>
            <p className="text-base text-text-body leading-[1.65] mb-4">
              You don&apos;t need another platform to manage. We connect Claude to the tickets, docs and code you
              already have, then build a workflow around how your team actually works.
            </p>
            <p className="text-base text-text-head leading-[1.65]">
              Your people stay in control of what gets approved and built.
            </p>
          </div>
          <dl className="md:mt-3">
            {stack.map(([k, v]) => (
              <div
                key={k}
                className="grid grid-cols-[8.5rem_1fr] gap-4 py-4 border-b border-muted-3/50 first:border-t"
              >
                <dt className="text-sm text-muted-2">{k}</dt>
                <dd className="text-base text-text-head">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The Sprint: the page's one distinct surface */}
      <section id="how-it-works" className="w-full bg-surface border-y border-border scroll-mt-4">
        <div className="max-w-[1080px] mx-auto px-[20px] py-[112px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-x-16 gap-y-8 lg:items-end mb-16">
            <div>
              <h2 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] leading-[1.05] tracking-[-0.025em] text-text-head mb-5 text-balance">
                The Engineering Handoff <em className="italic text-accent-rose">Sprint</em>
              </h2>
              <p className="text-lg text-text-mid leading-[1.55] max-w-[620px]">
                A focused, two-week engagement to improve how work moves from idea to engineering.
              </p>
            </div>
            <div className="lg:text-right">
              <div className="font-serif text-[clamp(2rem,5vw,2.6rem)] leading-none tracking-[-0.02em] text-text-head tabular-nums">
                $5,000
              </div>
              <div className="mt-2 text-sm text-muted-2">Flat fee, launch pricing</div>
            </div>
          </div>

          {/* Timeline: a vertical rail on small screens, a horizontal one on large */}
          <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8 pl-8 lg:pl-0">
            <span
              className="absolute left-[5px] top-2 bottom-2 w-px bg-muted-3/60 lg:left-0 lg:right-0 lg:top-[5px] lg:bottom-auto lg:w-auto lg:h-px"
              aria-hidden="true"
            />
            {sprintSteps.map((s) => (
              <li key={s.name} className="relative lg:pt-10">
                <span
                  className="absolute -left-8 top-[5px] lg:left-0 lg:top-0 w-[11px] h-[11px] rounded-full border border-accent-rose bg-surface -translate-y-1/2 lg:translate-y-0"
                  aria-hidden="true"
                />
                <div className="text-sm text-muted-2 tabular-nums mb-2">{s.when}</div>
                <div className="text-lg text-text-head font-medium tracking-[-0.01em] mb-2">{s.name}</div>
                <p className="text-sm text-text-body leading-[1.6] max-w-[34ch]">{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-20 pt-12 border-t border-border grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:items-end">
            <div>
              <h3 className="text-base text-text-head font-medium mb-4">What your team keeps</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3">
                {deliverables.map((d) => (
                  <li key={d} className="flex gap-3 text-base text-text-body leading-[1.5]">
                    <svg className="w-4 h-4 shrink-0 mt-[0.2em] text-accent-rose" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <BookingAction />
          </div>
        </div>
      </section>

      {/* Who you'll work with */}
      <section className="w-full">
        <div className="max-w-[860px] mx-auto px-[20px] pt-[104px] pb-[56px]">
          <h2 className={`${h2} mb-4`}>Who you&apos;ll work with</h2>
          <p className="text-base text-text-body leading-[1.65] mb-10 max-w-[620px]">
            You work directly with the two of us, from the first call to the training session.
          </p>
          <ul className="flex flex-wrap gap-x-14 gap-y-8">
            {people.map((p) => (
              <li key={p.name} className="flex items-center gap-4">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.photo}
                    alt={p.name}
                    width={72}
                    height={72}
                    className="w-[72px] h-[72px] rounded-full object-cover border border-border"
                  />
                ) : (
                  <div
                    className="w-[72px] h-[72px] rounded-full border border-border bg-surface flex items-center justify-center font-serif text-2xl text-text-mid"
                    aria-hidden="true"
                  >
                    {p.initial}
                  </div>
                )}
                <div>
                  <div className="text-lg text-text-head font-medium tracking-[-0.01em]">{p.name}</div>
                  <div className="text-sm text-muted-2">{p.role}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions */}
      <section className="w-full">
        <div className="max-w-[860px] mx-auto px-[20px] pt-[56px] pb-[104px]">
          <h2 className={`${h2} mb-8`}>Questions before you book</h2>
          <dl className="flex flex-col">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="grid grid-cols-1 md:grid-cols-[15rem_1fr] gap-x-10 gap-y-2 py-6 border-b border-muted-3/50 first:border-t"
              >
                <dt className="text-base text-text-head font-medium">{f.q}</dt>
                <dd className="text-base text-text-body leading-[1.65]">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="w-full bg-bg-alt border-t border-border-2">
        <div className="max-w-[860px] mx-auto px-[20px] py-[120px] text-center flex flex-col items-center">
          <h2 className="font-serif text-[clamp(2rem,6vw,3.2rem)] leading-[1.05] tracking-[-0.03em] text-text-head mb-6 max-w-[680px] text-balance">
            Let&apos;s get your engineers back to <em className="italic text-accent-rose">building</em>.
          </h2>
          <p className="text-base text-text-body leading-[1.65] mb-10 max-w-[520px]">
            Tell us how work moves through your engineering team today. We&apos;ll show you where it can get better.
          </p>
          <BookingAction align="center" />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-bg-dark border-t border-border-2">
        <div className="max-w-[860px] mx-auto px-[20px] py-10 flex flex-wrap justify-center items-center gap-2">
          <Link href="/" className={`inline-flex items-center min-h-[44px] px-2 font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}>
            home
          </Link>
          <span className="font-mono text-sm text-muted-3" aria-hidden="true">|</span>
          <a
            href="https://linkedin.com/in/mark-fick"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center min-h-[44px] px-2 font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}
          >
            linkedin
          </a>
          <span className="font-mono text-sm text-muted-3" aria-hidden="true">|</span>
          <a
            href="mailto:markfick31415@gmail.com"
            className={`inline-flex items-center min-h-[44px] px-2 font-mono text-sm text-muted-2 transition-colors duration-150 hover:text-text-head ${focusRing}`}
          >
            email
          </a>
        </div>
      </footer>
    </main>
  );
}
