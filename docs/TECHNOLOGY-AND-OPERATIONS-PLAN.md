# JAMB Match Hub — Technology and Operations Plan

**Status:** Selected architecture implemented in the development branch; production deployment is deliberately pending security review and verified starter data.  
**Cost boundary:** Permanent ₦0 / $0. No paid plans, domains, upgrades, trials or paid integrations. If a requirement cannot be met safely on free allowances, simplify or defer it.  
**Purpose:** Document the actual architecture and operating rules. This plan supersedes earlier Supabase/Netlify recommendations.

## 1. Architecture decisions

| Layer | Selected implementation | Purpose |
|---|---|---|
| Frontend | React + TypeScript + Vite | Lightweight mobile-first candidate experience |
| Application/API | Cloudflare Worker with Workers Static Assets | Serves the built frontend and API from one origin |
| Database | Cloudflare D1 | Shared institution, programme, requirements, formula, source and update records |
| Admin gate | Cloudflare Access, path-scoped | Restricts only admin pages and admin API paths |
| Admin API defence | Worker-side Access JWT signature, issuer, audience, expiry and email allowlist checks; same-origin checks for writes | Defence in depth; API remains closed if secrets are absent or invalid |
| Source control | Public GitHub repository by owner decision | Planning, migrations, code and change history; never commit secrets or private candidate data |
| Build validation | GitHub Actions | Install, TypeScript check, tests and production build |
| Public address | Cloudflare-issued `workers.dev` hostname | No purchased domain |

The project is standalone and must never be merged with or coupled to ÑØVÃ ACE JAMB.

## 2. Current infrastructure state

- Cloudflare account connection is available to the development workflow.
- Cloudflare D1 database `jamb-match-hub-db` exists and the initial schema has been applied.
- Cloudflare Zero Trust onboarding is complete.
- Confirmed Access team domain: `lami-lakes.cloudflareaccess.com`.
- Confirmed Workers account subdomain: `novaking5002.workers.dev`.
- Sole authorised administrator: `oluwafemimayowa480@gmail.com`.
- No JAMB Match Hub Worker has been deployed.
- No JAMB Match Hub Access applications have been created. This is intentional: path-scoped applications must be attached to the real deployed hostname.
- The production site is not live and must not be described as launched.

Do not create or modify Access applications for any other Worker. Do not protect the whole Workers account or all Workers.

## Free-tier operating envelope

The application must remain on Cloudflare's free allowances. Current published limits relevant to this design are:

- Workers Free: 100,000 requests per day across the account and 10 ms CPU time per request.
- D1 Free: 5 million rows read per day, 100,000 rows written per day, and a 500 MB maximum database size (with 5 GB total account storage).
- D1 daily query limits are enforced: once a daily read/write limit is reached, D1 queries fail until the daily reset rather than silently continuing on a paid allowance.

Operational consequences:
- Keep public APIs lightweight and indexed; avoid full-table scans as the catalogue grows.
- Do not add scheduled polling, background automation, analytics collection or expensive external integrations.
- If a free quota is exhausted, the affected API may temporarily return an unavailable response until the reset. Do not upgrade or enable paid usage to restore service.
- Reassess catalogue/query efficiency before adding large datasets. If the site cannot operate within the free envelope, reduce scope rather than incur a charge.
- The project must never configure a paid fallback or automatic plan upgrade.

These are current published limits, not a promise that every future Cloudflare feature or account configuration will be free. Check the live official pricing/limits pages before any infrastructure change.

## 3. Application shape

One responsive public website contains four connected sections:

1. **Admission Finder** — search by preferred course or explore options using UTME score and four subjects.
2. **Aggregate Calculator** — calculate only a complete, current, institution-specific and verified scoring formula.
3. **Requirements Checker** — independent UTME subject-combination and O'Level checks.
4. **Admission Updates** — a small owner-curated feed of verified official notices.

The four sections reuse one central institution/programme/requirements dataset. Candidate inputs can flow between tools during one visit but are not persisted.

The private admin interface is part of the same application. Its static page may be technically reachable by URL, but all admin data/API operations must remain inaccessible without valid Access authentication. Hiding the admin link is not a security control.

## 4. Candidate privacy and public data

- No candidate registration, login, profiles or persistent candidate records.
- Candidate scores, UTME subjects, O'Level grades and Post-UTME scores remain in transient application memory and are cleared on reload/exit.
- Do not store candidate inputs in D1, browser persistent storage, URLs, analytics, logs or error-reporting payloads.
- Public APIs return only published and verified records for programmes currently offered by published institutions.
- Drafts, unpublished records, admin audit history and internal administrative data must never be returned by public endpoints.
- Use parameterised D1 queries for values supplied by requests. Never build SQL by concatenating user input.
- Public candidate APIs are read-only except the Finder search/calculation requests, which do not persist candidate data.

## 5. Admin access and security

### Cloudflare Access configuration — after deployment only

Once the Worker is deployed and its actual hostname is known:

- Create a self-hosted Access application for `<actual-worker-hostname>/admin*`.
- Create a separate path-scoped application for `<actual-worker-hostname>/api/admin/*`.
- Allow only the exact email `oluwafemimayowa480@gmail.com`.
- Keep all public candidate pages and public APIs outside the Access policy.
- Do not configure a wildcard that protects the entire Worker.
- Do not modify Access configuration for unrelated Workers.

Worker secrets required after the Access application is created:

- `ACCESS_TEAM_DOMAIN=https://lami-lakes.cloudflareaccess.com`
- `ACCESS_AUD=<the matching Access application audience tag>`
- `ADMIN_EMAILS=oluwafemimayowa480@gmail.com`

The audience value must come from the actual Access application. Never guess it or commit secrets to GitHub.

### Worker-side enforcement

Every `/api/admin/*` endpoint must independently fail closed unless the Access JWT is valid. Validation includes RS256 signature against the team's published signing keys, exact issuer, expected audience, expiry/not-before checks and the explicit admin email allowlist. Admin write requests must also pass same-origin validation.

If Access configuration or Worker secrets are missing, admin API requests must return unauthorised rather than falling back to public access. A static admin page being served is not permission to read or write records.

### Operational protections

- Keep the authorised admin list minimal.
- Protect the admin email account with a strong unique password and MFA.
- Never put API tokens, Access secrets or credentials in source code, screenshots, public environment variables or commits.
- Confirm destructive actions and archive records rather than hard-deleting programme history.
- Record admin writes in the audit table.
- Validate all incoming data server-side, even when the browser form also validates it.
- Use HTTPS source URLs and parameterised SQL.
- Do not expose internal audit records through public APIs.

## 6. Admissions data and aggregate rules

- JAMB IBASS is the primary national reference for programme eligibility and UTME/O'Level requirements.
- Current institution-specific official notices, prospectuses, handbooks, portals and dated admissions-office clarifications govern institutional details and aggregate methods.
- Secondary sources may help discover a notice but are not sufficient by themselves to publish a current rule.
- Every cycle-sensitive rule retains its official source, applicable cycle and checked date.
- The owner verifies records before publication. Do not add an elaborate reviewer workflow.
- Do not carry an old formula into a new admission cycle without current confirmation.
- Keep eligibility gates separate from aggregate score components.
- Never invent a formula, infer a formula from the phrase “Post-UTME screening”, or calculate from incomplete/unverified components.
- The current formula engine supports normalized UTME, normalized Post-UTME and O'Level grade-point components. Other scoring methods remain unavailable until implemented and tested exactly.
- Display the component breakdown, applicable cycle, source and a clear statement that an aggregate is not an admission guarantee.
- The FUHSI Biochemistry 2026/2027 formula is a test fixture and pilot candidate only. It must not be published as a live calculator record until the separate IBASS cross-check and owner source review are complete.

## 7. Admission Updates

- Keep the feed small and curated; it is not a general news portal.
- Each notice should show headline, issuer, category, factual summary, original source URL, publication date, relevant cycle, deadline/key date, last-checked date and status.
- Only current/updated and published notices belong in the public feed.
- Expired and withdrawn notices should be removed from current views while retaining their editorial history.
- Corrections must be clearly reflected. Unverified social-media claims must not be published as fact.

## 8. WhatsApp channel integration

- Use the official WhatsApp channel link as a normal external link.
- Core Admission Finder, Requirements Checker and Aggregate Calculator access must not depend on joining the channel.
- If selected bonus resources are gated, use honest self-confirmation only (for example, “I've joined — continue”); do not claim membership is verified when it is not.
- Do not build a WhatsApp API integration, candidate identity system or login requirement for the initial release.

## 9. Build, deployment and release process

- Work on the private `development` branch.
- Do not merge to `main` without explicit owner authorisation.
- GitHub Actions must pass `npm install`, `npm run typecheck`, `npm test` and `npm run build` on the latest intended release commit.
- Review the final Worker code, public API boundaries, admin authentication and candidate-data handling before deployment.
- Deploy only the JAMB Match Hub Worker named `jamb-match-hub`, bound to the existing JAMB Match Hub D1 database.
- Confirm the actual `workers.dev` hostname, then configure the two path-scoped Access applications and Worker secrets.
- Test public candidate pages without Access login; test admin paths with the authorised email; verify unauthorised admin requests fail.
- Do not import pilot records until their source and IBASS checks are complete.
- Do not deploy an unfinished or unverified calculator simply to make the website appear complete.

## 10. Backups, recovery and low-maintenance operation

- Keep all schema changes in version-controlled migrations.
- Before major data imports or schema changes, export the D1 database and verify that the export exists.
- Document and test a restore path before launch; do not assume a particular free-plan backup retention or point-in-time recovery feature.
- Keep owner maintenance simple: occasional admin edits to update official requirements and notices.
- No paid browser automation or external service may be a dependency for normal website operation.
- If an operational requirement exceeds free allowances, reduce scope, defer it or omit it rather than incur a charge.

## 11. Analytics

If analytics are added, keep them privacy-conscious and aggregate-only: section visits, tool starts/completions and general error/performance counts. Never collect candidate names, phone numbers, emails, JAMB registration numbers, individual scores, selected subjects, O'Level grades or complete form payloads. If this cannot be guaranteed, omit analytics.

## 12. Permanent cost boundary

The owner has explicitly set total project spend to ₦0 / $0, now and in the future. Therefore:

- No paid plan, paid upgrade, domain purchase, subscription, paid trial or paid integration.
- No payment details are to be entered to unlock a feature.
- Use free Cloudflare Workers/D1 allowances and free GitHub functionality only, subject to current limits.
- If a free allowance or provider policy changes, pause and redesign around the free option. Do not silently introduce cost.
- The product should be simple enough to remain online with little or no routine owner work.

## 13. Stage 4 exit criteria — actual status

- [x] React + TypeScript + Vite selected and implemented.
- [x] Cloudflare Workers + Workers Static Assets selected and configured in the repository.
- [x] Cloudflare D1 selected, created and initial schema applied.
- [x] Public GitHub repository by owner decision and development branch established.
- [x] Zero Trust onboarding completed; administrator email confirmed.
- [ ] Worker deployed and actual hostname confirmed.
- [ ] Path-scoped Access applications created for admin page and admin API only.
- [ ] Access secrets configured on the Worker.
- [ ] Production security review and release validation completed.
- [ ] Initial verified data approved for publication.

Stage 4 architecture selection is complete. Deployment and operational security setup remain pending Stage 5 readiness; they are not prerequisites for continuing local development.

## 14. Deferred items

- Custom domain: excluded permanently under the zero-spend rule.
- Candidate accounts and profiles: excluded.
- Restricted/private candidate documents: excluded.
- WhatsApp API integration: excluded from the initial release.
- Automated scraping of IBASS: not assumed; use manual verification if needed.
- Large institution catalogue: defer until a smaller reliable dataset is established.
- Advanced analytics and elaborate approval workflows: not required.
