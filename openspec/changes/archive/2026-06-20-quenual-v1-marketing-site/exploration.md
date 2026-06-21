## Exploration: quenual-v1-marketing-site

### Current State
The repository is still in bootstrap state. `app/` and `api/` exist but are empty, and no `package.json`, Next.js app, Tailwind setup, shadcn/ui components, tests, or quality tooling are present yet. The main available context is `openspec/config.yaml`, which confirms hybrid artifact mode and that application code has not started.

### Affected Areas
- `app/` — will host the v1 marketing routes (`/`, `/services`, `/contact`) and shared layout/navigation.
- `api/` — reserved for future contact handling if the team later adds server actions or API endpoints; not required for v1 if contact stays on WhatsApp/email links.
- `openspec/config.yaml` — confirms the repo is empty/bootstrap and that hybrid persistence is required.
- `openspec/changes/quenual-v1-marketing-site/exploration.md` — exploration artifact for proposal/spec/design phases.

### Approaches
1. **Three-route marketing IA** — Home, Services, and Contact as separate pages with anchored sections and persistent CTA entry points.
   - Pros: matches agreed scope, keeps messaging focused, improves scanability for founders, supports SPA-like transitions without forcing one long page.
   - Cons: requires disciplined content hierarchy so Services does not become a dense catalog.
   - Effort: Low

2. **Single-page landing with section anchors** — all content on one route with scroll navigation.
   - Pros: fastest initial build, simple narrative flow, fewer route files.
   - Cons: weaker information scent for service discovery, harder to separate brand narrative from conversion, conflicts with agreed multi-page direction.
   - Effort: Low

3. **Expanded editorial site** — add extra pages for sectors, methodology, studies, and brand story in v1.
   - Pros: richer positioning and more room for the social-impact angle.
   - Cons: high copy/design overhead, slower validation, risks diluting lead-generation focus before the core offer is proven.
   - Effort: Medium

### Recommendation
Use **Three-route marketing IA** for v1.

Recommended information architecture:
- **Home**: hero with value proposition, credibility framing, service preview cards, who-it's-for, dual CTA block, short differentiation section, final contact CTA.
- **Services**: grouped offers under three buckets to reduce cognitive load: **Build** (MVP development, web development), **Optimize** (automation, technical consulting, technical audits, AI services), **Validate** (impact studies, product acceptance studies). Each group should end with a contextual CTA.
- **Contact**: short conversion page with response promise, WhatsApp primary CTA, email secondary CTA, optional lightweight inquiry form only if it does not expand scope.

Key user journeys and CTA strategy:
- **Founder with urgent product need**: Home hero → Services/Build → WhatsApp CTA.
- **Organization evaluating digital strategy**: Home differentiation → Services/Optimize or Validate → Email CTA.
- **Brand validation visitor**: Home credibility + corporate/social positioning → Contact page → choose channel.
- CTA pattern: one **primary CTA = WhatsApp** for immediacy, one **secondary CTA = email** for formal inquiries. Repeat CTAs in hero, service groups, nav, and footer. Keep labels intent-based, such as “Conversemos por WhatsApp” and “Escribinos por email”.

Messaging and brand risks to watch:
- The value proposition is broad; without service grouping it can sound like a generic software studio.
- “Corporate and social digital solutions” is distinctive, but it can feel abstract unless paired with concrete outcomes like validate, optimize, and grow.
- Andean/queñual references must stay restrained; if visual symbolism becomes literal or folkloric, it can reduce perceived sophistication for startup buyers.
- Too many services at equal visual weight will hurt conversion; the page must guide visitors toward the most common high-intent entry points.

Recommended MVP boundaries to keep v1 tight:
- Keep only the agreed pages: Home, Services, Contact.
- No blog, case studies, newsroom, sector pages, or long editorial storytelling in v1.
- No custom backend contact workflow in v1; use direct WhatsApp and email links.
- No attempt to fully explain every service in depth; use summaries and route interested users to contact.
- No heavy animations or complex visual experimentation; use subtle transitions to support SPA-like feel without increasing delivery risk.

### Risks
- Without sharp copy hierarchy, the broad service catalog may weaken positioning and confuse first-time visitors.
- Because the repo has no implementation scaffold yet, later phases must account for project bootstrapping before feature work begins.

### Ready for Proposal
Yes — the change is ready for proposal. The orchestrator should tell the user that v1 should be framed as a focused three-page lead-generation site with grouped services, dual contact CTAs, and restrained brand storytelling.
