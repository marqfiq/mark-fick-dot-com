const LINKEDIN = "https://linkedin.com/in/mark-fick";
const EMAIL = "mailto:markfick31415@gmail.com";
const GITHUB = "https://github.com/marqfiq";
const EXPERIENCE = "https://www.linkedin.com/in/mark-fick/details/experience/";

// One color per category: its label, its card titles, its segment of the
// stripe, and the bio links that point to it.
const C = { teams: "#8fb8e0", independent: "#9cc79a", games: "#e3b867", ideas: "#d28fab" };

type Work = { label: string; href: string; image: string; note: string };
// `empty` is shown in place of cards while a group has none.
// `hidden` keeps a group's cards off the page without deleting it; its color
// stays in the stripe across the top.
type Group = { key: string; label: string; color: string; items: Work[]; empty?: string; hidden?: boolean };

// What belongs in each group is defined in PRODUCT.md, "Homepage Categories".
const ALL_GROUPS: Group[] = [
  {
    key: "for-teams",
    label: "For engineering teams",
    color: C.teams,
    items: [
      { label: "Consulting", href: "/consulting", image: "/menu/consulting.webp", note: "Improve engineering workflows" },
      { label: "RetroFlow", href: "https://retroflow.io", image: "/menu/retroflow.webp", note: "Better engineering retrospectives. 1,600 monthly users." },
    ],
  },
  {
    key: "independent",
    label: "Independent projects",
    color: C.independent,
    items: [
      { label: "Ambry Journal", href: "https://ambryjournal.com", image: "/menu/ambry-journal.webp", note: "A private journaling space" },
      { label: "Patchwork", href: "https://patchwork-8c647.web.app", image: "/menu/patchwork.webp", note: "An experimental simulated world" },
    ],
  },
  {
    key: "games",
    label: "Games",
    color: C.games,
    items: [
      { label: "Mega Funopoly", href: "https://megafunopoly.web.app", image: "/menu/mega-funopoly.webp", note: "Customizable property trading" },
      { label: "Chugga Chugga Choo Choo Empire", href: "https://chugga-chugga-choo-choo-empire.web.app", image: "/menu/chugga-chugga.webp", note: "Railroad strategy" },
      { label: "Puddle Pond", href: "https://puddle-pond.web.app/new", image: "/menu/puddle-pond.webp", note: "Pick an axolotl friend" },
    ],
  },
  {
    key: "ideas",
    label: "Ideas",
    color: C.ideas,
    items: [],
    empty: "Nothing published yet.",
    // Hidden until the first piece of writing is published. To bring it
    // back, add the piece to `items` and delete this line.
    hidden: true,
  },
];

const WORK = ALL_GROUPS.filter((g) => !g.hidden);
const IDEAS_SHOWN = WORK.some((g) => g.key === "ideas");

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const linkClass =
  "underline decoration-1 underline-offset-[5px] transition-colors focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * An inline link inside the bio. A link into one of the categories below
 * takes that category's color; others stay neutral.
 */
function L({ href, c, children }: { href: string; c?: string; children: React.ReactNode }) {
  const color = c ?? "var(--text-head)";
  return (
    <a
      href={href}
      {...(/^https?:/.test(href) ? ext : {})}
      className={linkClass}
      style={{ color, textDecorationColor: c ? `color-mix(in srgb, ${c} 55%, transparent)` : "var(--muted-3)", outlineColor: color }}
    >
      {children}
    </a>
  );
}

const quietLink =
  "text-[0.9rem] text-text-mid underline decoration-muted-3 underline-offset-4 transition-colors hover:text-text-head focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <div className="work-stripe" aria-hidden="true">
        {ALL_GROUPS.map(({ color: c }) => (
          <span key={c} style={{ background: c }} />
        ))}
      </div>

      <main className="mx-auto w-full max-w-[1040px] flex-1 px-5 pb-16 pt-[clamp(36px,6vh,64px)]">
        <div className="max-w-[700px]">
          <h1 className="m-0 font-serif text-[clamp(2.1rem,5.5vw,2.8rem)] font-normal leading-none tracking-[-0.02em] text-text-head">
            Hi, I&rsquo;m <em className="text-accent-rose">Mark</em>.
          </h1>

          <div className="mt-7 flex flex-col gap-5 font-serif text-[1.08rem] leading-[1.7] text-text-body">
            <p>
              I&rsquo;m a software engineer, and over the past decade I&rsquo;ve built everything from enterprise
              data platforms to my own software products.
            </p>
            <p>
              These days, I&rsquo;m building <L href="https://retroflow.io" c={C.teams}>RetroFlow</L> and{" "}
              <L href="/consulting" c={C.teams}>helping engineering teams improve how they build software</L>.
            </p>
            <p>
              I also like making things just because I think they should exist, including{" "}
              <L href="https://ambryjournal.com" c={C.independent}>a journaling app</L> and{" "}
              <L href="#games" c={C.games}>a few online board games</L>. I occasionally{" "}
              {IDEAS_SHOWN ? (
                <L href="#ideas" c={C.ideas}>explore ideas</L>
              ) : (
                // Ideas is hidden, so there is nothing to jump to yet: keep the
                // color, drop the link. It becomes a link when Ideas is shown.
                <span style={{ color: C.ideas }}>explore ideas</span>
              )}{" "}
              I find interesting through writing, visualizations, and interactive experiments.
            </p>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 p-0 text-[0.9rem]" style={{ listStyle: "none" }}>
            <li><a href={LINKEDIN} {...ext} className={quietLink}>LinkedIn</a></li>
            <li><a href={GITHUB} {...ext} className={quietLink}>GitHub</a></li>
            <li><a href={EMAIL} className={quietLink}>Email</a></li>
            <li><a href={EXPERIENCE} {...ext} className={quietLink}>Professional experience</a></li>
          </ul>
        </div>

        <section aria-labelledby="work-title" className="mt-11">
          <h2 id="work-title" className="m-0 font-serif text-[1.35rem] font-normal tracking-[-0.01em] text-text-head">
            Things I&rsquo;ve made
          </h2>

          <div className="work-groups">
            {WORK.map((g) => (
              <div key={g.key} id={g.key} className="work-group" style={{ ["--c" as string]: g.color }}>
                <h3 className="work-group-label">{g.label}</h3>
                {g.empty && g.items.length === 0 && <p className="work-empty">{g.empty}</p>}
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
        </section>
      </main>

      <footer className="mx-auto w-full max-w-[1040px] px-5 pb-8 text-[0.8rem] text-muted-3">
        Mark Fick · Seattle, Washington
      </footer>
    </div>
  );
}
