# Service Positioning Pages Specification

## Purpose

Define how Home and Services communicate Quenual's positioning, audience fit, and grouped offers.

## Requirements

### Requirement: Positioning-led home page

The system MUST make Home act as the thesis page in Spanish, stating a clear strategic claim, supporting it with proof, and offering a direct CTA path. Home SHALL remain the strongest image moment and MUST NOT degrade into a vague premium index.

#### Scenario: Founder validates the thesis fast

- GIVEN a founder lands on `/`
- WHEN they scan the first viewport and core sections
- THEN they understand Quenual's strategic value, see proof, and find WhatsApp or email CTAs
- AND they can continue to Servicios, ¿Quiénes somos?, Enfoque, or Contacto

### Requirement: Grouped services presentation

The system MUST preserve the same service inventory under Build, Optimize, and Validate, but SHALL frame Servicios around buyer situations, outcomes, and advisory entry points instead of a flat catalog.

#### Scenario: Visitor scans the reframed offer

- GIVEN a visitor opens `/services`
- WHEN they review the service groups
- THEN every listed service appears in exactly one agreed group
- AND each group explains when to start the conversation and ends with a contextual CTA
