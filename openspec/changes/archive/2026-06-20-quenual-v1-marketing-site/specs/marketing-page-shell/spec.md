# Marketing Page Shell Specification

## Purpose

Define the shared shell, navigation, and page-level structure for the v1 marketing site.

## Requirements

### Requirement: Three-page marketing information architecture

The system MUST provide a multi-page marketing site with routes for Home, Services, and Contact, using a shared navigation and footer that preserve SPA-like continuity across page changes.

#### Scenario: Visitor moves across the core journey

- GIVEN a visitor enters any marketing page
- WHEN they use primary navigation or in-page CTAs
- THEN they can reach `/`, `/services`, and `/contact` without dead ends
- AND the shared shell keeps branding and contact entry points visible

### Requirement: Restrained brand presentation

The system MUST use a dark visual palette and SHALL express Andean/queñual references in a restrained way that supports a corporate, founder-facing brand rather than folkloric decoration.

#### Scenario: Visitor evaluates first impression

- GIVEN a first-time startup or founder visitor
- WHEN they scan the shared shell and page sections
- THEN the site presents Quenual as a credible digital solutions partner
- AND visual accents do not overpower the service and conversion message
