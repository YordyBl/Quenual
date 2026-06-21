# Design: Quenual V1 Marketing Site

## Technical Approach

Refine the already-built three-route App Router site into a more distinctive founder-facing marketing system without expanding scope. Keep `/`, `/services`, `/contact`, direct WhatsApp/email CTAs, and Docker startup unchanged, but replace the generic landing patterns with: a thesis-led hero, a deliberate type system, a lightweight mobile nav, and one restrained signature motif derived from the queñual tree and Andean altitude lines.

## Architecture Decisions

| Decision | Choice | Alternatives considered | Rationale |
|---|---|---|---|
| Hero structure | Replace the centered stack with an asymmetric thesis layout: left = positioning claim, right = compact proof rail for Build / Optimize / Validate | Keep current centered hero; add imagery | The audit showed the current hero is generic. A split thesis makes the brand argument visible immediately without adding asset scope. |
| Type system | Add `next/font` typography with one characterful display face used sparingly for the thesis and one disciplined body/utility family for navigation, lists, and CTAs | Stay on default sans; use serif everywhere | Personality should come from contrast, not ornament. Sparse display usage keeps the page corporate and memorable. |
| Signature motif | Introduce a single reusable “treeline contour” device: a thin stepped line / divider inspired by high-altitude queñual growth and Andean contour mapping | Emoji/icon-heavy differentiation; generic gradients | Gives Quenual a subject-specific identity without becoming folkloric or decorative noise. |
| Section rhythm | Break the repeated rounded-card pattern with mixed structures: editorial two-column text blocks, phase rail rows, and rule-separated lists | Keep every section as centered text over cards | Structure should encode meaning. The service phases are a process, so they should read as a sequence/rail rather than unrelated cards. |
| Small-screen navigation | Add a compact mobile menu panel with nav links plus the WhatsApp primary CTA | Keep nav hidden on small screens | Current mobile discoverability is weak and fails the shared-shell intent. |
| Contact presentation | Replace emoji icons with textual markers, rules, and emphasis states while keeping link-only contact behavior | Keep emoji channel cards; introduce form | Preserves the spec while improving credibility for founder-facing positioning. |

## Data Flow

`content/site.ts` remains the source of truth for brand copy, nav, services, and contact links.

`app/layout.tsx` → loads fonts + shell → `SiteHeader` / route page / `SiteFooter`

`app/page.tsx` / `app/services/page.tsx` / `app/contact/page.tsx`
→ render structured sections
→ reuse shared CTA components
→ launch `wa.me` or `mailto:` directly

`Dockerfile` + `docker-compose.yml` stay unchanged; visual refinement must not alter the startup contract.

## File Changes

| File | Action | Description |
|---|---|---|
| `app/layout.tsx` | Modify | Load the new type pairing and keep metadata/shell intact. |
| `app/globals.css` | Modify | Add semantic tokens for typography, dividers, spacing rhythm, and the treeline contour motif. |
| `app/page.tsx` | Modify | Rebuild Home around the thesis hero, proof rail, differentiated section structures, and restrained signature usage. |
| `app/services/page.tsx` | Modify | Shift service presentation from repeated cards to a phase-led rail/list that reinforces Build → Optimize → Validate. |
| `app/contact/page.tsx` | Modify | Remove emoji language, strengthen response framing, and align visual treatment with the refined shell. |
| `components/marketing/site-header.tsx` | Modify | Add small-screen navigation replacement and stronger typographic branding. |
| `components/marketing/service-group.tsx` | Modify | Replace emoji icons with text/rule-based markers and support rail/list layouts. |
| `components/marketing/contact-card.tsx` | Modify | Use textual channel labels and restrained hierarchy instead of icon-led cards. |
| `components/marketing/mobile-nav.tsx` | Create | Lightweight mobile navigation panel using existing button primitives. |
| `content/site.ts` | Modify | Tighten thesis copy and optional short labels needed by the new hero/phase layouts. |
| `public/favicon.svg` | Modify | Replace the gradient mark with a restrained text/line treatment aligned to the new signature. |

## Interfaces / Contracts

Existing route and contact contracts stay intact. `content/site.ts` may add presentation-only fields such as `shortLabel`, `thesis`, or `proofPoints`, but `services`, `nav`, `whatsappHref`, and `emailHref` remain the canonical content contract.

## Testing Strategy

| Layer | What to Test | Approach |
|---|---|---|
| Quality gate | Build, lint, typecheck still pass after font/component changes | Keep `npm run lint`, `npm run typecheck`, `npm run build`. |
| Integration | Mobile nav exposes Home, Services, Contact, and WhatsApp CTA on small screens | Static/component verification plus rendered HTML checks. |
| Integration | WhatsApp primary and email secondary remain present across all routes | Re-run existing smoke assertions against `/`, `/services`, `/contact`. |
| Runtime | Docker startup behavior remains unchanged | Re-run documented container verification path. |

## Migration / Rollout

No migration required. This is a presentation-layer refinement over the existing routes and container baseline.

## Open Questions

- [ ] None blocking; the main remaining check is browser-level visual review after implementation.
