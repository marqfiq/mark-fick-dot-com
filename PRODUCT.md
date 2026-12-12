# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Consulting buyers (primary for `/consulting`):** engineering and product leaders at software teams where engineers lose time chasing context before they can start work: thin tickets, knowledge scattered across Jira, Confluence, Slack and the codebase, and product managers spending hours a week preparing tickets. Their job on the site is to decide whether the Engineering Handoff Sprint fits their team, and then book a call.
- **Hiring managers:** people evaluating Mark as a potential hire. They use the homepage to understand who he is, what he builds and how he thinks.
- markfick.com (`/`) is Mark's overall personal page and serves both audiences. `/consulting` is a dedicated page for consulting buyers only.

## Product Purpose

markfick.com is Mark Fick's personal site: a technical founder and builder based in Seattle. It introduces him and what he is working on, and it hosts his consulting offer.

Success:
- On `/consulting`, a qualified buyer books a call (Calendly).
- On `/`, a visitor (a buyer or a hiring manager) comes away understanding who Mark is and knows how to reach him or where to go next.

## Positioning

The Engineering Handoff Sprint turns rough feature requests into implementation-ready engineering work in minutes. It uses the tools and knowledge the team already has, and adds no new platform to manage. Over a fixed two-week engagement, Mark connects the coding agents the team already uses to its tickets, docs and code, builds a workflow around how the team actually works, and hands it over. The team's own people keep reviewing and approving what gets built.

## Operating Context

- Consulting engagement: two weeks, in four phases: Understand (days 1–3), Implement (days 3–7), Validate (days 7–9), Enable (day 10).
- Tools the offer integrates with (narrowed by the owner, 2026-11-30): Claude / Claude Code, Jira and Confluence (Atlassian), and GitHub. Other stacks (Linear, Notion, Cursor, GitLab, etc.) are not offered.
- Output of the workflow: tickets with clear requirements and user outcomes, relevant documentation and code references, acceptance criteria, testing considerations, and open questions.
- Conversion path: a Calendly booking link to a free 30-minute call.
- Team: two partners, Mark Fick (software engineer, 10 years) and Helen He (technical project manager, 10 years).
- Pricing: $5,000 flat, presented as launch pricing.
- Access model: the team works inside the client's own Atlassian workspace and Claude organization, connected through Atlassian's official connector; nothing is copied to the partners' systems; access is removed at handover.
- Deliverables: a working process, Claude connected to Jira and Confluence, written docs, and a handoff training call.
- Client time commitment (owner-approved, 2026-11-30): about 6–8 hours across the client team over the two weeks, no more than about 3 per person (kickoff, short interviews, a PM testing on real requests, training call), plus one named point of contact.
- After the Sprint (owner-approved, 2026-11-30): two weeks of fixes by email after handover and a 30-minute check-in at 30 days, included; further help quoted separately. The 30-day check-in is the natural moment to ask permission for a first case study or testimonial.

## Capabilities and Constraints

- Existing Next.js 16 + React 19 + Tailwind CSS v4 + TypeScript codebase, hosted on Firebase Hosting (PR preview channels; deploys to production on merge to `main`). Firebase Analytics is wired in.
- Routes: `/` (personal homepage) and `/consulting`. A writing/blog route exists but is disabled (`src/app/_writing`).
- RetroFlow (Mark's product, a platform that helps teams surface and resolve friction in their development process) and the consulting practice are **separate ventures**. Mention each on its own; do not present one as feeding or proving the other.
- Open: which roles hiring managers would be hiring Mark for has not been specified.
- Open: whether and when the writing section launches.

## Brand Commitments

- Name: Mark Fick. Offer name: "Engineering Handoff Sprint".
- Contact paths in use: LinkedIn (linkedin.com/in/mark-fick) and the Calendly booking link.
- Personal photo: `public/profile.jpg`.

## Evidence on Hand

- Planned: a walkthrough demo video showing a rough feature request becoming a detailed engineering ticket. Not made yet; the `/consulting` page hides its slot behind a `SHOW_WALKTHROUGH` flag.
- Illustrative images in `public/` (`agent-context-audit.png`, `ai-project-roi.png`).
- **None:** no client case studies, results, metrics, testimonials, logos or named past clients. Future work must not invent any of these. The offer has to persuade through how clearly it is explained and, once it exists, the demo.

## Product Principles

1. Show, don't claim: without social proof, a concrete demonstration of the before-and-after (a rough request becoming a ready ticket) carries the argument.
2. Respect the buyer's time: one clear next step (book a call), with no detours.
3. Fit into the team's existing tools and people; never position it as another platform to adopt.
4. Keep the personal site personal: `/` introduces Mark as a person and builder to buyers and hiring managers alike, and the sales argument lives on `/consulting`.
5. Keep ventures distinct: RetroFlow and the consulting practice stay separate.

## Homepage Categories

The "Things I've made" section on `/` sorts Mark's work into four categories, defined by the owner (2026-12-12). Use these definitions to decide where a new item goes:

- **Engineering:** things I build to help people work better, including my commercial and consulting work. (Now: Consulting, RetroFlow.)
- **Side Projects:** things I build because I want them to exist. (Now: Ambry Journal, Patchwork.)
- **Games:** things I build for people to play. (Now: Mega Funopoly, Chugga Chugga Choo Choo Empire, Puddle Pond.)
- **Ideas:** things I'm thinking about, investigating or trying to explain. (Nothing published yet; the group is in `src/app/page.tsx` with `hidden: true` until there is.)

The groups, their colors and their items live in `ALL_GROUPS` in `src/app/page.tsx`.
