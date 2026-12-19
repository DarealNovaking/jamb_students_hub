# JAMB Match Hub

A standalone, mobile-first admission-guidance website for Nigerian UTME candidates.

## Project status

**Stage 5 — Development started (2026-12-19).** Initial React/TypeScript/Vite application foundation, Cloudflare Worker API shell and D1 schema are committed on the `development` branch. The first development database has been created and its initial schema applied. The site is not deployed and is not production-ready.

## Development stack

- React + TypeScript + Vite
- Cloudflare Workers with Workers Static Assets
- Cloudflare D1 for the shared admissions dataset
- Private GitHub repository for source control

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run typecheck
npm run build
```

## Cloudflare

The Worker and D1 binding are configured in `wrangler.jsonc`. The initial schema is in `migrations/0001_initial_schema.sql`. Build static assets before deploying the Worker:

```bash
npm run build
npx wrangler deploy
```

Do not put Cloudflare API tokens, admin credentials or other secrets in source control. Admin write endpoints must not be enabled until authentication and authorisation are implemented and tested.

## Product rules

- No candidate accounts or persistent candidate records.
- Candidate form values remain in memory only.
- The four public sections share one institution/programme/requirements dataset.
- Never calculate an aggregate from an incomplete or unverified formula.
- Admission Updates must cite original sources and show cycle and last-checked dates.
- The admin area must be protected before any write endpoints are enabled.
- This project is permanently limited to a total spend of ₦0/$0.
- This project is separate from ÑØVÃ ACE JAMB.

## Planning documents

See `docs/` for the approved functional blueprint, data governance, shared data model, UX plan and operating constraints.
