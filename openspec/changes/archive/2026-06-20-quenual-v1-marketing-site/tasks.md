# Tasks: Quenual V1 Marketing Site

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 260-380 |
| 400-line budget risk | Medium |
| Chained PRs recommended | No |
| Suggested split | PR 4 visual refinement slice |
| Delivery strategy | auto-chain |
| Chain strategy | feature-branch-chain |

Decision needed before apply: No
Chained PRs recommended: No
Chain strategy: feature-branch-chain
400-line budget risk: Medium

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Apply thesis-led visual refinement without reopening shipped setup work | PR 4 | Base = current feature/tracker branch; keep verification in same slice |

## Phase 1: Foundation

- [x] 1.1 Create `package.json`, `tsconfig.json`, `next.config.*`, `postcss.config.*`, `components.json`, and base scripts for `dev`, `build`, `lint`, and `typecheck`.
- [x] 1.2 Create `app/layout.tsx`, `app/globals.css`, `lib/utils.ts`, and `components/ui/*` primitives needed for layout and CTA styling.
- [x] 1.3 Create `content/site.ts` with typed nav, Build/Optimize/Validate groups, WhatsApp `+51916998856`, email `jordy_benites@hotmail.com`, and text-only branding copy.

## Phase 2: Shared Shell and Core Pages

- [x] 2.1 Create `components/marketing/site-header.tsx`, `site-footer.tsx`, `cta-strip.tsx`, and `section-shell.tsx` with persistent WhatsApp-primary and email-secondary actions.
- [x] 2.2 Create `app/page.tsx` plus page sections for hero, differentiation, audience fit, service previews, and conversion CTA blocks.
- [x] 2.3 Create `app/services/page.tsx` and `components/marketing/service-group.tsx` so every service appears once under Build, Optimize, or Validate with contextual CTAs.

## Phase 3: Contact and Brand Polish

- [x] 3.1 Create `app/contact/page.tsx` and `components/marketing/contact-card.tsx` with response framing and direct `wa.me` / `mailto:` links only.
- [x] 3.2 Add `public/*` minimal assets and metadata/favicons that keep v1 branding text-led and restrained.
- [x] 3.3 Verify nav, footer, and page CTAs keep SPA-like continuity across `/`, `/services`, and `/contact` with `next/link` flows.

## Phase 4: Containerized Startup and Verification

- [x] 4.1 Create `Dockerfile`, `docker-compose.yml`, and `.dockerignore` for a reproducible local startup without host Node tooling.
- [x] 4.2 Update `README.md` with the single Docker Compose startup path and reviewer verification steps for all three routes.
- [x] 4.3 Run and record verification for `npm run lint`, `npm run typecheck`, `npm run build`, and the documented compose startup flow.

## Phase 5: Visual Refinement Slice

- [x] 5.1 Modify `content/site.ts` and `app/layout.tsx` to add thesis/proof copy fields and load the new `next/font` display/body pairing.
- [x] 5.2 Modify `app/globals.css` and `public/favicon.svg` with the treeline contour motif, tighter type tokens, and restrained brand accents.
- [x] 5.3 Modify `components/marketing/site-header.tsx` and create `components/marketing/mobile-nav.tsx` for real small-screen nav plus WhatsApp CTA access.
- [x] 5.4 Rebuild `app/page.tsx` into an asymmetric thesis hero with a Build/Optimize/Validate proof rail; remove generic cues and repeated card sections.
- [x] 5.5 Modify `app/services/page.tsx` and `components/marketing/service-group.tsx` into a phase-led rail/list that drops emoji and reduces card repetition.
- [x] 5.6 Modify `app/contact/page.tsx` and `components/marketing/contact-card.tsx` to use text-led channel markers and stronger founder-facing response framing.

## Phase 6: Refinement Verification

- [x] 6.1 Verify the mobile nav exposes Home, Services, Contact, and WhatsApp on small screens without breaking desktop shell behavior.
- [x] 6.2 Run `npm run lint`, `npm run typecheck`, `npm run build`, and the documented Docker Compose smoke path after the visual refinement changes.
