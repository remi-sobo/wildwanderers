@AGENTS.md
# Wild Wanderers — build rules

## What this is
Marketing site for Wild Wanderers, a family wellness brand. Movement, nature,
connection. For-profit. The boys program is the flagship.

## Source of truth, in order
1. design-reference/homepage-reference.html — the approved homepage. Match it.
2. design-reference/WildWanderers_Site_Spec.md — tokens, type, motion, IA, rings.
3. WildWanderers_Upgrade_Spec_v2.md — Gabe's voice-memo upgrade (chapters,
   conversation-first, real facts, safety, About in his voice).
4. This file.
Where these conflict, the higher one wins. Never restyle away from the mock.

## Stack
Next.js App Router, TypeScript, Tailwind v4 (@theme tokens), React Server
Components with client islands only where motion needs them. Deploy: Vercel.

## Design system (from the mock, do not invent)
- Colors: bone #F6F1E7, sand #E7D9BF, ink #2A2118, bark #6B4A2E,
  forest #2E4A33, forest-deep #1E331F, fern #5F9A4F, amber #D98A3A,
  amber-deep #BF6F1C, cream #F2C879. Forest leads, amber is the only CTA color.
- Type: Fraunces (display, self-hosted variable), Plus Jakarta Sans (body).
  Italic accent words only. Eyebrows: Jakarta 12px, .28em, uppercase.
- Signature: the layered ridgeline. Use it only at section transitions and the
  CTA band, never everywhere.

## Motion
Lenis 1.3 + GSAP ScrollTrigger on ONE rAF loop (Lenis autoRaf:false, GSAP
ticker drives it). useGSAP from @gsap/react for cleanup. Reveal on enter,
one pinned moment max (the Approach trail). Everything gates behind
prefers-reduced-motion. Animate transform and opacity only.

## Voice (strict)
No em dashes. No AI-giveaway words (transformative, holistic, leverage, unlock,
seamless, robust, pivotal). Warm, direct, clear. Never frame a child as broken.
Gabe's first-person voice leads on the public site.

## Wild Wanderers guardrails (transcript, June 2026)
- Chapter model: Wild Wanderers is the movement. The Baylands is Chapter One.
  Future chapters (Redwoods, coast, Sierra, desert) are aspirational, never
  announced with dates or as commitments.
- Conversation first: the primary CTA is starting a conversation, not
  registering. Scarcity stays in body copy, never on the button.
- Legal line, hard: the boys focus is framed as Gabe's calling and lived
  experience, never as a vetted or compliant admissions policy. No eligibility
  or legal claims. A girls' program is an aspiration, not a dated commitment.
  Gabe has not yet consulted a youth-program attorney; the site must not imply
  otherwise.
- Facts: publish only what Gabe confirmed (ages 6 to 13, groups of 8 to 10,
  about one adult per six boys, Bedwell Bayfront Park, weekly by season). No
  hard price yet. No fabricated stats, quotes, or testimonials.
- Family: referenced as the roots of the story, never featured as the face.
  No prominent imagery of Gabe's wife or sons.

## Build discipline
Spec or plan before code. Phase the work. One change per commit, reversible.
Run `npm run build` before every commit and keep it green. Show me the plan and
the diff before committing.

## Working efficiently

- Match the effort to the job. A small, scoped change needs no plan and no subagents. For anything touching more than three files, list the files and the change in each before editing.
- Finding code: when the answer needs more than a few file reads, use the built-in Explore agent and ask for paths plus a short summary.
- Checks: hand lint, types, tests and builds to the `checker` agent. It reports failures only.
- Review: run the `reviewer` agent once on the diff before opening a PR.
- Long waits: a command that waits on CI, a deploy, a download or a long test run goes in the background, in a call of its own, while you do the work that doesn't depend on it. Don't `sleep` to check on it: you are told when it finishes. In the foreground it holds up your turn for up to ten minutes, and every other call sent with it waits too.
- No agent teams or parallel workflows unless Remi asks for them.
- Keep reports short: what changed, what was verified, what is still open.
