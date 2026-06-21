# Design: Quenual v2 Premium Refresh

## Technical Approach

Evolve the current three-page English marketing site into a five-page Spanish-first system by extending `content/site.ts`, preserving the shared shell, and replacing generic v1 section patterns with a premium-but-restrained editorial rhythm. The bold moment is the Home hero; all other pages prioritize clarity, proof, and direct WhatsApp/email conversion.

## Architecture Decisions

| Decision | Choice | Alternatives considered | Rationale |
|---|---|---|---|
| Content source | Expand `content/site.ts` into page-level Spanish copy, CTA labels, proof items, process steps, and image references | Hardcoded copy per page | Keeps five routes consistent, reviewable, and easy to tune without backend/CMS scope creep |
| Image strategy | Use `next/image` with explicit curated assignments: hero images only on Home, services images on Servicios, corporate on ¿Quiénes somos?, one impact image on Enfoque, none on Contacto | Reusing images arbitrarily on every page | Protects premium restraint and enforces the approved-category rule |
| Component evolution | Refactor existing marketing components and add small composables (`page-intro`, `image-frame`) instead of replacing the shell | Rewrite page structure from scratch | Matches the “evolve v1” constraint and preserves the Next.js/Docker base |
| Motion policy | Keep motion CSS-only and motion-safe: header/menu transitions, hero image/parallax-free reveal, button/focus tactility | Section-wide stagger/reveal system | Meets the subtle/justified rule and avoids animation-dependent comprehension |

## Data Flow

`content/site.ts` page model → route component (`app/*/page.tsx`) → shared shell (`SiteHeader`, `SiteFooter`, `SectionShell`) → reusable content blocks → CTA buttons linking directly to WhatsApp/email.

Home/Servicios/¿Quiénes somos?/Enfoque/Contacto
        │
        └── reads localized page config + image mapping
                │
                └── renders sections + direct CTA links

## File Changes

| File | Action | Description |
|---|---|---|
| `content/site.ts` | Modify | Add Spanish nav, metadata, page copy, CTA text, process content, and image map |
| `app/layout.tsx` | Modify | Switch `lang` to `es`, update metadata, preserve font/base shell |
| `app/globals.css` | Modify | Tighten premium tokens, type scale utilities, image treatment, motion-safe transitions |
| `app/page.tsx` | Modify | Rebuild Home as thesis + proof + strategic service preview + trust CTA |
| `app/services/page.tsx` | Modify | Reframe groups around buyer situations, outcomes, and advisory entry points |
| `app/contact/page.tsx` | Modify | Keep frictionless conversion, simplify visuals, Spanish copy |
| `app/about/page.tsx` | Create | Identity/trust page with corporate imagery and restrained queñual explanation |
| `app/approach/page.tsx` | Create | Method page with sequencing, risk-reduction logic, and one impact image |
| `components/marketing/site-header.tsx` | Modify | Five-page nav, stronger CTA visibility, active-route treatment |
| `components/marketing/site-footer.tsx` | Modify | Five-page nav, concise trust copy, persistent dual-channel CTA |
| `components/marketing/cta-strip.tsx` | Modify | Spanish copy and lighter variants per page context |
| `components/marketing/service-group.tsx` | Modify | Add “when this fits / what moves” framing without changing inventory |
| `components/marketing/contact-card.tsx` | Modify | Premium restraint, clearer primary/secondary emphasis |
| `components/marketing/page-intro.tsx` | Create | Shared page title/lede block for secondary pages |
| `components/marketing/image-frame.tsx` | Create | Controlled real-image presentation with sober crop, caption, and ratio handling |

## Interfaces / Contracts

```ts
type PageImage = { src: string; alt: string; category: "hero" | "services" | "impact" | "corporate" };

type MarketingPage = {
  title: string;
  eyebrow?: string;
  intro: string;
  ctaLabel?: string;
  secondaryCtaLabel?: string;
  image?: PageImage;
};
```

- **Home**: thesis headline, 2 CTAs, one hero image, proof rail, service preview, trust bridge.
- **Servicios**: no hero spectacle; each group gets situation → outcomes → inventory → CTA.
- **¿Quiénes somos?**: who we are, who we serve, why Quenual, corporate image, CTA.
- **Enfoque**: 3-step method, delivery principles, one impact image, CTA.
- **Contacto**: no decorative image; only channels, response expectation, next-step clarity.

## Testing Strategy

| Layer | What to Test | Approach |
|---|---|---|
| Unit | New content typings and image-category assignments | `tsc --noEmit` |
| Integration | Five routes render Spanish nav/CTAs and direct links | Manual route review + `next build` |
| Visual QA | Image placement, no overflow, restrained motion, reduced-motion readability | Browser/manual responsive pass |

## Migration / Rollout

No migration required. Ship as a content/layout refresh on the same Next.js/Docker runtime.

## Open Questions

- [ ] None blocking; implementation should only confirm final Spanish copy tone while keeping the agreed IA and image limits.
