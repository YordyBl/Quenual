# Local Containerized Startup Specification

## Purpose

Define the reproducible local startup baseline for the marketing site.

## Requirements

### Requirement: Dockerized local runtime

The system MUST include a committed `Dockerfile` and `docker-compose.yml` that start the marketing site locally with the same Next.js, TypeScript, Tailwind CSS, and shadcn/ui application baseline used by the project.

#### Scenario: Contributor starts the site locally

- GIVEN a clean local environment with Docker Compose available
- WHEN the contributor runs the documented compose startup command
- THEN the app boots without requiring host-installed Node tooling
- AND Home, Services, and Contact become available through the containerized app

### Requirement: Reproducible startup contract

The system SHALL document a single local container startup path and SHOULD keep it sufficient for day-one reviewer and contributor verification.

#### Scenario: Reviewer follows local startup instructions

- GIVEN a reviewer follows the repository startup instructions
- WHEN they use the documented container path
- THEN they do not need alternative local setup steps to validate the v1 site
- AND the documented path matches the committed container files
