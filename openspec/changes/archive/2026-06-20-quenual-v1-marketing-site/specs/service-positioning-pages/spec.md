# Service Positioning Pages Specification

## Purpose

Define how Home and Services communicate Quenual's positioning, audience fit, and grouped offers.

## Requirements

### Requirement: Positioning-led home page

The system MUST make Home explain that Quenual delivers corporate and social digital solutions for startups and founders, and SHALL include service previews, audience fit, differentiation, and a contact path.

#### Scenario: Founder validates brand fit from Home

- GIVEN a founder lands on `/`
- WHEN they review the main sections
- THEN they understand Quenual is not positioned as generic software-for-hire
- AND they can continue to Services or Contact from the page

### Requirement: Grouped services presentation

The system MUST present services under Build, Optimize, and Validate. Build MUST include MVP development and web development; Optimize MUST include automation, technical consulting, technical audits, and AI services; Validate MUST include impact studies and product acceptance studies.

#### Scenario: Visitor scans grouped offers on Services

- GIVEN a visitor opens `/services`
- WHEN they review the service catalog
- THEN every listed service appears in exactly one agreed group
- AND each group ends with a contextual CTA to start a conversation
