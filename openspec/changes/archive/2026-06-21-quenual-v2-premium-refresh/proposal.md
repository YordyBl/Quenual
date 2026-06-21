# Proposal: Quenual v2 Premium Refresh

## Intent

Evolve the working v1 site into a Spanish-first five-page experience that raises Quenual’s perceived strategic value without weakening the current WhatsApp/email conversion path or the stable Next.js/Docker base.

## Scope

### In Scope
- Expand IA to Home, Servicios, ¿Quiénes somos?, Enfoque, and Contacto.
- Reframe existing services with more consultative Spanish copy and clearer buyer-oriented hierarchy.
- Introduce disciplined use of curated real images and restrained premium visual polish.

### Out of Scope
- New services, forms, CRM/backend work, CMS, blog, or case-study modules.
- New image sourcing, decorative textures, or animation-heavy redesign work.

## Capabilities

### New Capabilities
- `brand-trust-pages`: Defines the purpose, content boundaries, and CTA behavior for ¿Quiénes somos? and Enfoque.

### Modified Capabilities
- `marketing-page-shell`: Upgrade from a three-page shell to a five-page Spanish-first shell with restrained premium presentation.
- `service-positioning-pages`: Change Home into a thesis page and Servicios into a consultative framing of the same service inventory.
- `lead-contact-conversion`: Preserve WhatsApp-primary/email-secondary conversion across the expanded IA.

## Approach

Use the v1 implementation as the base and change information architecture, copy hierarchy, and image placement before touching motion. Spend visual boldness once in the Home hero, keep the rest sober, use only approved image categories, and treat Contacto as a minimal conversion surface.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `app/page.tsx` | Modified | Rebuild Home as the thesis and strongest image moment |
| `app/services/page.tsx` | Modified | Shift services from catalog to advisory framing |
| `app/contact/page.tsx` | Modified | Align tone while keeping direct CTA flow |
| `app/about/page.tsx`, `app/approach/page.tsx` | New | Add trust and method pages |
| `app/layout.tsx`, `components/marketing/*`, `content/site.ts` | Modified | Update nav, metadata, shell, Spanish content, CTA repetition |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Home becomes a vague premium index | Med | Make Home the thesis page with one clear claim, proof, and CTA path |
| Added pages dilute conversion | Med | Repeat CTA logic intentionally and keep Contacto frictionless |
| Scope drift in copy, images, motion | High | Lock image sources/categories, defer motion polish, no new modules |
| Andean identity becomes literal | Med | Keep cues abstract, business-led, and secondary to value proposition |

## Rollback Plan

Revert route/content/shell changes to the v1 three-page structure while retaining the existing CTA links and container startup files.

## Dependencies

- Existing curated assets in `public/images`
- Existing v1 Next.js/Docker implementation

## Success Criteria

- [ ] The site ships as a five-page Spanish-first evolution of v1 without backend or container changes.
- [ ] Home communicates a clear strategic thesis within the first viewport and preserves direct CTA flow.
- [ ] New pages strengthen trust and method explanation without introducing decorative drift or weaker conversion.
