# Exploration: quenual-v2-premium-refresh

### Current State
The implemented v1 already provides a working Next.js App Router marketing site with `/`, `/services`, and `/contact`, persistent WhatsApp-first / email-second CTAs, Docker startup, and a restrained dark visual system. The current experience is text-led and mostly English: `app/page.tsx`, `app/services/page.tsx`, `app/contact/page.tsx`, `content/site.ts`, and `app/layout.tsx` still frame Quenual as a three-page founder site without the new Spanish-first five-page IA. Real photography now exists under `public/images/{hero,services,impact,corporate}`, but v1 does not use those assets yet.

### Affected Areas
- `app/page.tsx` — Home must become the thesis page for the premium Spanish experience and absorb the strongest image moment.
- `app/services/page.tsx` — Services need to shift from grouped catalog language into strategic consultative framing while preserving the same service set.
- `app/contact/page.tsx` — Contact must remain conversion-simple while aligning with the new Spanish tone.
- `app/layout.tsx` — metadata, language, and shared shell will need Spanish-first updates for the five-page IA.
- `content/site.ts` — currently English and v1-shaped; will need new Spanish copy structure, nav labels, page content, and image assignments.
- `components/marketing/*` — header, footer, CTA strip, service group, and shared shells will need IA and tone adjustments without breaking the CTA contract.
- `public/images/**` — source library for hero, services, impact, and corporate photography; needs disciplined placement rules.
- `openspec/specs/*` — v1 source-of-truth specs currently describe a three-page site, so v2 will require delta specs for the expanded IA and premium presentation.

### Approaches
1. **Five-page premium evolution** — extend the current v1 shell into Home, Servicios, ¿Quiénes somos?, Enfoque, and Contacto while keeping the same service set, CTA channels, and foundation.
   - Pros: matches the confirmed scope, preserves the working codebase, gives brand elevation room without turning v2 into a rebuild, and lets images serve clear narrative roles.
   - Cons: requires tighter copy architecture so the extra pages feel strategic rather than padded.
   - Effort: Medium

2. **Image-heavy visual refresh on the current three pages** — keep v1 IA and mainly upgrade visuals, copy tone, and photography.
   - Pros: lower implementation cost and less content work.
   - Cons: does NOT satisfy the confirmed five-page scope and leaves brand explanation too compressed to feel premium.
   - Effort: Low

3. **Editorial brand rebuild** — treat v2 as a near-replacement with large-format storytelling, richer transitions, and more visual experimentation.
   - Pros: maximum wow factor.
   - Cons: high risk of breaking the sober brief, drifting from the proven conversion model, and reopening foundation work that should stay stable.
   - Effort: High

### Recommendation
Use **Five-page premium evolution**.

Recommended v2 IA and page roles:
- **Home** — thesis page. It should make the brand claim fast: Quenual is a strategic technology partner, not a generic software factory. Include the strongest hero image, a concise proof layer, service-entry previews, one impact/credibility moment, and repeated WhatsApp/email CTAs.
- **Servicios** — consultative offer page. Keep the same services, but reorganize them around buyer situations, outcomes, and engagement entry points instead of a flat inventory. The existing Build / Optimize / Validate structure can remain underneath, but the visible framing should sound advisory and business-aware.
- **¿Quiénes somos?** — identity and trust page. Explain who Quenual is, what kind of partner it is, and why the queñual reference matters without becoming literal. This is the best home for corporate photography and restrained brand narrative.
- **Enfoque** — method page. Explain how Quenual thinks, scopes, prioritizes, and executes. This page should reduce buyer uncertainty and justify the premium perception through clarity and discipline, not hype.
- **Contacto** — frictionless conversion page. Keep WhatsApp primary and email secondary, with minimal copy and no decorative complexity.

Image placement guidance:
- **Use hero photography on Home only** as the single bold visual spend.
- **Use service imagery on Servicios** to support strategic groupings or buyer situations; avoid one image per bullet/service.
- **Use corporate imagery on ¿Quiénes somos?** where trust, team posture, and partner credibility matter.
- **Use the impact image once** on Home or Enfoque as evidence of outcomes, not as decoration.
- **Avoid images on Contacto** beyond maybe a tiny restrained accent; conversion should stay direct.
- **Avoid turning Enfoque into a gallery**; process clarity matters more than visuals there.
- **Avoid textures, editorial filler, repeated stock mosaics, and decorative image backgrounds** across all pages.

Motion guidance:
- **Justified**: subtle page/section continuity, mobile-nav open/close, hover/focus polish on CTAs, gentle image reveal in the Home hero, and restrained scroll entrance only where it clarifies hierarchy.
- **Unnecessary**: looping ambient motion, parallax-heavy scenes, auto-rotating carousels, decorative counters, animated backgrounds, or transitions on every block.
- Rule: motion should support orientation, hierarchy, or tactility. If it only adds spectacle, it is wrong for this change.

Messaging and brand risks in the premium shift:
- Premium can easily become **vague**; if copy gets too abstract, Quenual will sound expensive but indistinct.
- Premium can become **generic luxury startup language**; that would erase the current clarity around Build / Optimize / Validate.
- Moving to Spanish is correct, but overly formal or corporate Spanish could weaken approachability for founders.
- The Andean/Peruvian cue can become too literal if the tree story dominates the business value proposition.
- Adding pages can dilute conversion if Home stops acting like a thesis and starts acting like a sitemap.

Tight MVP boundaries for v2:
- Keep the existing Next.js/Docker foundation, CTA channels, and underlying service inventory.
- Limit the change to the five agreed pages and their shared shell.
- Use only the existing curated images in `public/images`; do not open new asset sourcing.
- Keep motion subtle and selective; no animation system redesign.
- Do not add forms, CRM integrations, blog/case-study modules, team CMS, or new backend work.
- Do not expand the service set; only upgrade framing, hierarchy, and page-level storytelling.

### Risks
- The biggest product risk is confusing “premium” with “less clear,” which would hurt both brand and conversion.
- The biggest delivery risk is scope creep from image treatment, copywriting, and added pages if MVP boundaries are not enforced.

### Ready for Proposal
Yes — the change is ready for proposal. The orchestrator should tell the user that v2 should be framed as a five-page Spanish-first premium evolution of v1, with one bold hero-image moment, restrained motion, consultative service framing, and strict protection of the existing WhatsApp/email + Next.js/Docker foundation.
