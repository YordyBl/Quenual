# Proposal: Quenual V1 Marketing Site

## Intent

Deliver a v1 marketing site that validates Quenual's brand, explains its services to startups/founders, and converts traffic into WhatsApp-first or email-second conversations.

## Scope

### In Scope
- Next.js + TypeScript + Tailwind CSS + shadcn/ui bootstrap.
- Three pages: Home, Services, Contact, with SPA-like UX.
- Dark palette with restrained Andean/queñual references.
- Service grouping into Build, Optimize, and Validate.
- Dockerized local startup as a v1 requirement via `Dockerfile` and `docker-compose.yml`.

### Out of Scope
- Blog, case studies, newsroom, or extra editorial pages.
- CRM integration, custom backend contact flow, or complex forms.
- Heavy animation, experimental visuals, or deployment-specific infra beyond local containers.

## Capabilities

### New Capabilities
- `marketing-page-shell`: shared nav/footer, CTA persistence, multi-page flow, SPA-like transitions.
- `service-positioning-pages`: Home and Services pages that communicate positioning, audience fit, and grouped offers.
- `lead-contact-conversion`: Contact path with WhatsApp primary and email secondary actions.
- `local-containerized-startup`: reproducible local runtime using Docker Compose for the full app.

### Modified Capabilities
- None.

## Approach

Use Next.js App Router with routes `/`, `/services`, and `/contact`, a shared shell, and concise conversion-focused copy. Treat containerization as part of the product baseline, not deployment polish: the repo must start locally through Docker Compose with the same front-end stack used in implementation.

## Affected Areas

| Area | Impact | Description |
|------|--------|-------------|
| `app/` | New | Routes, layout, and sections for Home, Services, Contact |
| `components/` | New | Marketing UI blocks, CTAs, navigation, footer |
| `public/` | New | Brand-supporting visual assets |
| `Dockerfile` | New | App container build for local/runtime consistency |
| `docker-compose.yml` | New | Reproducible local startup entry point |
| `openspec/changes/quenual-v1-marketing-site/` | Modified | Proposal and downstream SDD artifacts |

## Risks

| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Broad service set weakens positioning | Med | Group by buyer outcome and keep copy tight |
| Bootstrap repo expands delivery scope | High | Plan setup/containerization as first-class work |
| Container setup drifts from app runtime | Med | Define Docker as mandatory acceptance path |

## Rollback Plan

Revert the marketing routes, shared UI, and container files; contact remains link-based, so no data migration or backend cleanup is required.

## Dependencies

- Finalized WhatsApp number, email address, and short-form approved copy.

## Success Criteria

- [ ] Home, Services, and Contact pages present the agreed positioning and offers.
- [ ] Every page exposes clear WhatsApp and email conversion paths.
- [ ] Services are grouped under Build, Optimize, and Validate.
- [ ] The app starts locally through `docker-compose.yml` using the committed `Dockerfile`.
