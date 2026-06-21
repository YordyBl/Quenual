# Tasks: Quenual v2 Premium Refresh

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 700-1100 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 foundation → PR 2 Home/Servicios → PR 3 trust/contact/QA |
| Delivery strategy | chained-prs |
| Chain strategy | feature-branch-chain |

Decision needed before apply: Yes (resolved → feature-branch-chain)
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain (PR #1 foundation slice implemented, PR #2 core positioning implemented, PR #3 trust/contact/QA implemented)
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Notes |
|------|------|-----------|-------|
| 1 | Content model + shared shell primitives | PR 1 | Base slice; include `typecheck`/`build` |
| 2 | Rebuild Home and Servicios around the new thesis | PR 2 | Depends on PR 1 |
| 3 | Add ¿Quiénes somos?, Enfoque, Contacto polish, and QA | PR 3 | Depends on PR 1; chain after PR 2 if stacked |

## Phase 1: Foundation

- [x] 1.1 Expand `content/site.ts` to Spanish page models, five-link nav, metadata copy, CTA labels, process/proof content, and approved image mapping.
- [x] 1.2 Update `app/layout.tsx` and `app/globals.css` for `lang="es"`, premium token refinements, type utilities, image treatments, and motion-safe/reduced-motion behavior.
- [x] 1.3 Refactor `components/marketing/site-header.tsx`, `mobile-nav.tsx`, `site-footer.tsx`, and `cta-strip.tsx` to expose five-page Spanish navigation and persistent WhatsApp-primary/email-secondary CTAs.
- [x] 1.4 Create `components/marketing/page-intro.tsx` and `components/marketing/image-frame.tsx` for shared secondary-page intros and controlled curated-image rendering.

## Phase 2: Core positioning pages

- [x] 2.1 Rebuild `app/page.tsx` as the thesis-led Spanish Home with one hero image, proof rail, strategic service preview, trust bridge, and direct CTAs.
- [x] 2.2 Rework `components/marketing/service-group.tsx` to support situation → outcomes → inventory → CTA framing without changing service inventory membership.
- [x] 2.3 Rewrite `app/services/page.tsx` to use advisory grouping copy, restrained image usage, and contextual CTAs tied to each service group.

## Phase 3: Trust and conversion pages

- [x] 3.1 Create `app/about/page.tsx` with partner identity, audience fit, subtle queñual explanation, one corporate image, and persistent CTA flow.
- [x] 3.2 Create `app/approach/page.tsx` with the 3-step method, delivery principles, one impact image, and risk-reduction CTA framing.
- [x] 3.3 Refresh `app/contact/page.tsx` and `components/marketing/contact-card.tsx` to Spanish premium copy, cleaner hierarchy, and unchanged direct link behavior.

## Phase 4: Verification and polish

- [x] 4.1 Run `npm run typecheck` and `npm run build`; fix typing, metadata, route, and asset issues introduced by the five-page refresh.
- [x] 4.2 Manually review `/`, `/services`, `/about`, `/approach`, and `/contact` for Spanish nav continuity, CTA persistence, approved-image usage, and no dead ends.
- [x] 4.3 Perform responsive and reduced-motion QA to confirm motion is optional, Contacto stays image-free, and Home remains the strongest visual moment.

## Phase 5: Final refinement — verify warnings

- [x] 5.1 Fix `ImageFrame` non-motion fallback: remove `motion-safe:opacity-0` and change `image-reveal` keyframe to transform-only so images remain fully visible when animation does not run.
- [x] 5.2 Reduce generic premium cues: replace `tracking-widest uppercase` eyebrows/labels with `tracking-wide` normal-case across `page-intro.tsx`, `app/page.tsx`, `service-group.tsx`, and `contact-card.tsx`.
- [x] 5.3 Replace `border-l-2` accent blocks in `app/page.tsx` and `app/about/page.tsx` with restrained rounded card style (`rounded-lg border border-border bg-card/30`).
