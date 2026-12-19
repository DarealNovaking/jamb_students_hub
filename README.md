# JAMB Match Hub

A standalone, mobile-first admission-guidance website for Nigerian UTME candidates.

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

The Worker and D1 binding are configured in `wrangler.jsonc`. Apply the initial database migration to the local D1 database during local setup, and to the remote database only when the schema has been reviewed:

```bash
npx wrangler d1 migrations apply jamb-match-hub-db --local
npx wrangler d1 migrations apply jamb-match-hub-db --remote
```

Build static assets before deploying the Worker:

```bash
npm run build
npx wrangler deploy
```

Do not put Cloudflare API tokens, admin credentials or other secrets in source control.

## Product rules

- No candidate accounts or persistent candidate records.
- Candidate form values remain in memory only.
- The four public sections share one institution/programme/requirements dataset.
- Never calculate an aggregate from an incomplete or unverified formula.
- Admission Updates must cite original sources and show cycle and last-checked dates.
- The admin area must be protected before any write endpoints are enabled.
- This project is permanently limited to a total spend of ₦0/$0.
- This project is separate from ÑØVÃ ACE JAMB.
