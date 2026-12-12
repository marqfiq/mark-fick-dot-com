"use client";

import { useEffect, useRef, useState } from "react";

export type MenuLink = { label: string; href: string; note?: string };
export type MenuGroup = { label: string; href?: string; items?: MenuLink[] };

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

/**
 * The category bar across the top of the homepage. Groups with items open a
 * small dropdown; a group with only an href is a plain link.
 */
export default function SiteMenu({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node))
        setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const tab =
    "inline-flex items-center gap-1 sm:gap-1.5 rounded-full border border-border px-2.5 sm:px-3.5 py-1.5 text-[0.66rem] sm:text-[0.72rem] font-medium uppercase tracking-[0.08em] sm:tracking-[0.12em] text-text-mid transition-colors hover:border-muted-3 hover:text-text-head focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-rose";

  return (
    <nav
      ref={barRef}
      aria-label="Things I've made"
      className="flex flex-wrap gap-1.5 sm:gap-2"
    >
      {groups.map((g) => {
        if (!g.items) {
          return (
            <a key={g.label} href={g.href} className={tab}>
              {g.label}
            </a>
          );
        }
        const isOpen = open === g.label;
        const id = `menu-${g.label.toLowerCase().replace(/\W+/g, "-")}`;
        return (
          <div key={g.label} className="relative">
            <button
              type="button"
              className={`${tab} ${isOpen ? "border-muted-3 text-text-head" : ""}`}
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : g.label)}
            >
              {g.label}
              <svg
                viewBox="0 0 10 6"
                className={`h-1.5 w-2.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path
                  d="M1 1l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>
            {/* Always in the HTML, so the links exist without JavaScript; hidden until opened. */}
            <ul
              id={id}
              hidden={!isOpen}
              className="absolute left-0 top-[calc(100%+8px)] z-20 min-w-[250px] rounded-xl border border-border bg-surface p-1.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.8)]"
            >
              {g.items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    {...(isExternal(it.href) && !it.href.startsWith("mailto:")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block rounded-lg px-3 py-2 transition-colors hover:bg-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-rose"
                    onClick={() => setOpen(null)}
                  >
                    <span className="block text-[0.85rem] text-text-head">
                      {it.label}
                    </span>
                    {it.note && (
                      <span className="block text-[0.75rem] leading-snug text-muted-2">
                        {it.note}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
