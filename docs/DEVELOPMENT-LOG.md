# Development Log

## 2026-12-19 — Development started

**Branch:** `development`  
**Initial application commit:** `b8d768a564ab98cfd8246c397bea0cebe3dd6b60`

### Foundation
- Created React + TypeScript + Vite application foundation and responsive homepage.
- Added four candidate-facing sections.
- Added Cloudflare Worker API shell and Workers Static Assets configuration.
- Created Cloudflare D1 database `jamb-match-hub-db` and applied the initial shared data schema.
- Kept implementation isolated from `main`.

## 2026-12-19 — Candidate tools and admin workflows

### Candidate-facing implementation
- Admission Finder posts score, four UTME subjects and optional preferred course to the Worker. It only returns programmes with a published, verified latest UTME rule.
- Requirements Checker retrieves source-backed programme rules and supports interactive UTME subject-combination and O'Level grade/sitting checks.
- Aggregate Calculator loads the latest published, verified institution-specific formula and dynamically requests only the inputs required by that formula.
- Admission Updates reads the curated current/updated notices feed.

### Calculation safety
- Added an institution-configured aggregate engine for normalized UTME, normalized Post-UTME and O'Level grade-points components.
- The engine rejects missing inputs, unsupported grades, out-of-range scores and formulas whose weights do not total 100%.
- Added regression tests for the published FUHSI example (65.78), missing grades, invalid weights, out-of-range scores and Post-UTME calculations.
- The FUHSI fixture tests arithmetic only; it does not activate or publish a live programme formula.

### Admin implementation
- Added Cloudflare Access JWT signature, issuer, audience, expiry and exact-email allowlist validation.
- Added same-origin enforcement for admin write requests.
- Added admission notice create/edit/archive operations and audit records.
- Added institution/programme data entry, source records, UTME/O'Level rules and optional aggregate formula components.
- Added programme listing, editing and archiving while retaining historical records.
- Added setup guidance in `docs/ADMIN-ACCESS-SETUP.md`.

### Cloudflare account state
- Verified the D1 schema directly against the connected Cloudflare account.
- Cloudflare Access currently reports that it is not enabled for this account. Admin routes are therefore intentionally unavailable until Access is enabled, the admin paths are protected and Worker secrets are configured.
- No Worker deployment has occurred. The public site is not live.
- No admission or candidate records have been inserted into D1.
- No paid services or domains have been purchased.

### Automated validation
- GitHub Actions typecheck, aggregate regression tests and Vite production builds have passed on feature commits through the first admin programme API.
- Later programme edit/list UI commits are still awaiting their own CI results at the time this log was written.
- Always validate the latest branch head before merge or deployment.
