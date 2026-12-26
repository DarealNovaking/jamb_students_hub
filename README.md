# JAMB Match Hub

A standalone, mobile-first admission-guidance website for Nigerian UTME candidates.

## Project status

**Stage 5 — Development in progress; release gates remain open (2026-12-26).** The application foundation and the first versions of all four candidate-facing sections are implemented on the `development` branch. The repository is intentionally public by owner decision while the GitHub Actions allowance is exhausted. The site is not deployed and is not production-ready.

## Implemented so far

- React + TypeScript + Vite candidate application and responsive homepage.
- Admission Finder search API using only published, verified programme UTME rules.
- Requirements Checker with independent UTME subject-combination checks, including optional subject counts, and O'Level grade/sitting checks.
- Shared visit-only candidate inputs and direct links from Finder results into the selected programme's requirements and aggregate tools.
- Institution-specific aggregate calculator driven by published formula components.
- Admission Updates feed with source, cycle, deadline and last-checked details.
- Private admin dashboard for admission notice management and source-backed institution/programme data entry, editing and archiving.
- Cloudflare Access JWT validation and email allowlist checks in admin API routes.
- Cloudflare Worker API shell and D1 shared admissions database.
- Aggregate calculation regression tests and GitHub Actions typecheck/test/build checks.

## Development stack

- React + TypeScript + Vite
- Cloudflare Workers + Workers Static Assets
- Cloudflare D1
- Public GitHub repository by owner decision (do not commit secrets or private candidate data)

## Local development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm test
npm run build
```

## Cloudflare configuration

The Worker and D1 binding are configured in `wrangler.jsonc`. The initial schema is in `migrations/0001_initial_schema.sql`. The D1 database `jamb-match-hub-db` has been created and the initial schema applied.

No Worker has been deployed yet. Cloudflare Zero Trust onboarding is complete and the sole admin email has been confirmed. Path-scoped Access applications and Worker secrets will be configured after deployment against the actual Worker hostname. The admin area remains unavailable until then. See `docs/ADMIN-ACCESS-SETUP.md`.

Do not commit Cloudflare API tokens, Access secrets or admin credentials. Admin writes must remain protected by Cloudflare Access and the Worker-side JWT/email checks.

## Product rules

- No candidate accounts or persistent candidate records.
- Candidate form values remain in memory or are sent transiently for calculation; they are never stored in D1.
- The four public sections share one institution/programme/requirements dataset.
- Never calculate an aggregate from an incomplete or unverified formula.
- Admission Updates must cite original sources and show cycle and last-checked dates.
- The project is permanently limited to a total spend of ₦0/$0.
- This project is separate from ÑØVÃ ACE JAMB.

## Planning and implementation documents

See `docs/` for the approved functional blueprint, data governance, shared data model, UX plan, operating constraints, implementation data contracts, development log, [owner data-update guide](docs/OWNER-DATA-UPDATE-GUIDE.md), and [release checklist](docs/COMPLETION-AND-RELEASE-CHECKLIST.md).
