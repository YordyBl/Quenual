# Delta for marketing-page-shell

## MODIFIED Requirements

### Requirement: Three-page marketing information architecture

The system MUST provide a five-page Spanish-first marketing site with routes for Home, Servicios, ¿Quiénes somos?, Enfoque, and Contacto, using a shared navigation and footer that preserve continuity across page changes.
(Previously: The shell only covered Home, Services, and Contact in English.)

#### Scenario: Visitor moves across the premium journey

- GIVEN a visitor enters any marketing page
- WHEN they use primary navigation or in-page CTAs
- THEN they can reach `/`, `/services`, `/about`, `/approach`, and `/contact` without dead ends
- AND the shared shell keeps branding and contact entry points visible

### Requirement: Restrained brand presentation

The system MUST keep a sober presentation that feels more premium than v1 and SHALL express Andean/queñual references in a restrained, business-relevant way. The system MUST use only real images from `public/images/{hero,services,impact,corporate}` and MUST NOT use textures or editorial decorative imagery.
(Previously: The shell only required a restrained dark palette and subtle Andean accents.)

#### Scenario: Visitor evaluates premium restraint

- GIVEN a first-time founder visitor
- WHEN they scan the shell and shared visual language
- THEN the brand feels elevated without becoming folkloric or generic luxury
- AND imagery stays within the approved categories

## ADDED Requirements

### Requirement: Justified motion with non-motion fallback

The system MAY use subtle transitions only when they support orientation, hierarchy, or tactility, and MUST provide an equivalent readable experience when motion is reduced or unavailable.

#### Scenario: Visitor prefers reduced motion

- GIVEN reduced motion is requested or transitions do not run
- WHEN the visitor loads or navigates the site
- THEN content remains visible and understandable without animation-dependent reveals

### Requirement: Premium evolution without foundation drift

The system MUST deliver this refresh as an evolution of the existing marketing site and MUST NOT require new runtime services beyond the current Next.js and Docker deployment boundaries.

#### Scenario: Team ships v2 within the agreed base

- GIVEN the v1 marketing site foundation already exists
- WHEN v2 is prepared for release
- THEN the five-page experience fits the same deployment base
- AND no new backend or auxiliary runtime is required for the refresh
