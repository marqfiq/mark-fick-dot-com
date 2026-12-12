"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type MenuCard = {
  label: string;
  href: string;
  note?: string;
  /** Preview image (16:10). Without one, the card shows `glyph` on a tint. */
  image?: string;
  glyph?: string;
};
export type MenuGroup = {
  key: string;
  label: string;
  /** Category color: its stripe segment, open tab and card titles. */
  color: string;
  href?: string;
  items?: MenuCard[];
};

const newTab = (href: string) => /^https?:/.test(href);

/**
 * The category bar across the top of the homepage, after hankgreen.com: a
 * colored stripe with one segment per category, tabs, and a shelf of cards that
 * slides down under the bar. All shelves are in the HTML from the start (their
 * images load with the page), so opening one is instant. Any element with
 * `data-open-menu="<key>"` elsewhere on the page opens that category.
 */
export default function SiteMenu({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  const toggle = useCallback((key: string | null) => setOpen((cur) => (cur === key ? null : key)), []);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (ref.current?.contains(t) || t.closest?.("[data-open-menu]")) return;
      setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      const trigger = (e.target as Element).closest?.<HTMLElement>("[data-open-menu]");
      if (!trigger) return;
      e.preventDefault();
      setOpen(trigger.dataset.openMenu ?? null);
      ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header ref={ref} className="site-menu" data-open={open ?? undefined}>
      <div className="site-menu-stripe" aria-hidden="true">
        {groups.map((g) => (
          <span key={g.key} data-key={g.key} style={{ background: g.color }} data-active={open === g.key || undefined} />
        ))}
      </div>

      <div className="mx-auto max-w-[1040px] px-5 py-4">
        <nav aria-label="Things I've made" className="site-menu-tabs">
          {groups.map((g) =>
            g.items ? (
              <button
                key={g.key}
                type="button"
                className="site-menu-tab"
                style={{ ["--c" as string]: g.color }}
                aria-expanded={open === g.key}
                aria-controls={`shelf-${g.key}`}
                onClick={(e) => {
                  toggle(g.key);
                  // On phones the tab row scrolls sideways: bring a tab near the edge fully into view.
                  e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
                }}
              >
                {g.label}
                <svg viewBox="0 0 10 6" className="site-menu-caret" aria-hidden="true">
                  <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            ) : (
              <a key={g.key} href={g.href} className="site-menu-tab" style={{ ["--c" as string]: g.color }}>
                {g.label}
              </a>
            )
          )}
        </nav>
      </div>

      {groups
        .filter((g) => g.items)
        .map((g) => {
          const active = open === g.key;
          return (
            <div
              key={g.key}
              id={`shelf-${g.key}`}
              className="site-menu-shelf"
              data-active={active || undefined}
              inert={!active}
              style={{ ["--c" as string]: g.color }}
            >
              <div>
                <ul className="site-menu-cards mx-auto max-w-[1040px]" style={{ ["--n" as string]: g.items!.length }}>
                  {g.items!.map((it, i) => (
                    <li key={it.label} style={{ ["--i" as string]: i }}>
                      <a
                        href={it.href}
                        className="site-menu-card"
                        {...(newTab(it.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {it.image ? (
                          // Small static previews; next/image optimisation is off for static export.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={it.image} alt="" width={560} height={350} loading="eager" decoding="async" />
                        ) : (
                          <span className="site-menu-glyph" aria-hidden="true">
                            {it.glyph}
                          </span>
                        )}
                        <span className="site-menu-card-body">
                          <span className="site-menu-card-title">{it.label}</span>
                          {it.note && <span className="site-menu-card-note">{it.note}</span>}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
    </header>
  );
}
