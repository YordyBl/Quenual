# Lead Contact Conversion Specification

## Purpose

Define the conversion behavior for WhatsApp-first and email-second contact paths.

## Requirements

### Requirement: Persistent dual-channel CTAs

The system MUST expose WhatsApp as the primary CTA and email as the secondary CTA across Home, Servicios, ¿Quiénes somos?, Enfoque, Contacto, and the shared shell.

#### Scenario: Visitor chooses a contact channel from any page

- GIVEN a visitor is ready to reach out from any page
- WHEN they use the available CTAs
- THEN WhatsApp is visually and verbally primary
- AND email remains available as the formal secondary option

### Requirement: Direct contact flow without custom backend dependency

The system MUST keep Contacto frictionless through direct WhatsApp and email actions and MUST NOT add forms, CRM flows, or other backend-dependent conversion steps.

#### Scenario: Visitor reaches Contacto

- GIVEN a visitor opens `/contact`
- WHEN they choose WhatsApp or email
- THEN the selected channel launches through a direct actionable link
- AND decorative complexity does not distract from the conversion choice
