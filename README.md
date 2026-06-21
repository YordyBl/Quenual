# Quenual — Marketing Site

Corporate and social digital solutions for startups and founders.

## Quick Start (Docker Compose)

The only dependency is Docker Compose. No host-installed Node tooling required.

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). The dev server supports hot reload — changes to source files are reflected immediately.

## Routes

| Route | Purpose |
|-------|---------|
| `/` | Home — value proposition, audience fit, service previews |
| `/services` | Services — Build / Optimize / Validate grouped catalog |
| `/contact` | Contact — direct WhatsApp and email, no forms |

## Verification

### Quality Gates

| Command | What it checks |
|---------|---------------|
| `npm run typecheck` | TypeScript compilation (no emit) |
| `npm run lint` | ESLint rules |
| `npm run build` | Next.js production build |

```bash
npm run typecheck && npm run lint && npm run build
```

### Containerized Verification

```bash
# Start the site
docker compose up --build

# In another terminal — verify all three routes return 200
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/services
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/contact
```

All three should return `200`.

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/) (strict mode)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) primitives
- [Docker](https://www.docker.com/) + Compose for local development
