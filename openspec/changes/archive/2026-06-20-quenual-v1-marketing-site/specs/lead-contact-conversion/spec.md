# Lead Contact Conversion Specification

## Purpose

Define the conversion behavior for WhatsApp-first and email-second contact paths.

## Requirements

### Requirement: Persistent dual-channel CTAs

The system MUST expose WhatsApp as the primary CTA and email as the secondary CTA on Home, Services, Contact, and the shared shell.

#### Scenario: Visitor chooses a contact channel

- GIVEN a visitor is ready to reach out from any page
- WHEN they use the available CTAs
- THEN WhatsApp is visually and verbally the primary action
- AND email remains available as the formal secondary option

### Requirement: Direct contact flow without custom backend dependency

The system MUST let Contact complete via direct WhatsApp and email actions and MUST NOT require a custom backend workflow for v1.

#### Scenario: Visitor reaches the contact page

- GIVEN a visitor opens `/contact`
- WHEN they select WhatsApp or email
- THEN the chosen channel launches through a direct actionable link
- AND the flow does not depend on form processing, CRM, or server-side submission
