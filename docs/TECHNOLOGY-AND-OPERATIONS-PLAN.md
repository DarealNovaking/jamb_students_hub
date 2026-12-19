# JAMB Match Hub — Technology and Operations Plan

**Stage:** 4 — Technology and operations  
**Status:** Architecture must be redesigned around the owner's permanent $0/₦0 spending constraint; no infrastructure has been provisioned and no application code is authorised yet.  
**Purpose:** Select a small, secure and maintainable architecture for the approved product and its shared admissions dataset.

## 1. Architecture goals

- Keep the candidate experience fast on low-end Android devices and mobile data.
- Support four public tools using one shared source of truth.
- Provide a private admin area without candidate accounts.
- Keep candidate-entered marks and grades out of persistent storage and analytics.
- Make owner-managed updates straightforward.
- Avoid unnecessary microservices, realtime features, queues, complex role hierarchies or paid infrastructure before they are needed.
- Keep JAMB Match Hub technically and operationally separate from ÑØVÃ ACE JAMB.

## 2. Recommended starting stack

| Layer | Recommendation | Why |
|---|---|---|
| Frontend | React + TypeScript + Vite | Straightforward interactive forms and static builds; TypeScript helps prevent mistakes in structured requirements and formula data. |
| Styling | Lightweight CSS or a small utility CSS setup | Responsive layouts without a heavy component framework or large client bundle. |
| Database | Supabase Postgres | Relational data fits institutions, programmes, cycle-specific rules, sources and formula components. |
| Admin authentication | Supabase Auth, invite-created accounts only | Only the owner and explicitly authorised admins sign in. No public sign-up and no candidate authentication. |
| Hosting | Netlify static hosting connected to the private GitHub repository | Simple frontend deployment; hosting remains independent from the database/auth provider. Confirm current plan limits before launch. |
| Source control | Existing private GitHub repository | Keep planning, migrations, source notes and application code versioned together. |
| Domain | A dedicated JAMB Match Hub domain, selected later | Separate product identity and deployment from ÑØVÃ ACE JAMB. |

This is a recommendation, not a commitment to purchase a paid plan. Start with free tiers only if their current limits, terms and reliability fit the expected launch. Recheck provider pricing and limits immediately before provisioning.

## 3. Application shape

Use one responsive public website with four routes/sections: Admission Finder, Aggregate Calculator, Requirements Checker and Admission Updates.

The private admin route is part of the same application initially, but its data access is protected independently by authentication and database policies. Hiding an admin link or route is not security.

Avoid a separate backend server at launch unless a concrete requirement appears. The frontend can read approved public admissions records and perform transparent candidate-side checks/calculations. Database writes are reserved for authenticated admins.

## 4. Data access and security boundaries

### Public candidate access
- Read only fields required for public institution, programme, requirements, formula and published-notice displays.
- Do not expose unpublished drafts, internal owner notes, private admin metadata or audit details through public queries.
- No public insert, update or delete permissions.
- Do not create candidate accounts or store candidate submissions.

### Admin access
- Admin accounts are created/invited by the owner; public self-registration is disabled.
- Use a private allowlist/role record controlled by the owner. Do not trust user-editable profile metadata to decide admin permissions.
- Enable Row Level Security (RLS) on every exposed table.
- Public policies should allow only intended reads of approved public records. Admin write policies must explicitly check the authorised admin identity/role.
- Apply least privilege to database grants as well as RLS; RLS does not replace table privileges.
- Keep private/internal tables in a non-exposed schema where practical.
- Never place a Supabase service-role/secret key in frontend code or public environment variables.
- Keep secrets in the hosting provider's server-side environment only when a server-side function genuinely needs them.

### Candidate input privacy
- Keep candidate score, subjects and O'Level grades in in-memory application state while navigating within the site.
- Do not write these values to the database, URL/query string, analytics, logs or browser persistent storage.
- A full reload/new visit starts with blank inputs. This is a deliberate privacy-first trade-off: candidates may need to re-enter details after a reload.
- Do not send candidate values to a third-party analytics or advertising platform.

## 5. Formula and requirements execution

- Store formulas and requirement rules as structured, cycle-specific database records, following the shared data-model and aggregate-formula schema.
- Build one small, deterministic TypeScript rules/formula module shared by the relevant tools. Do not duplicate formula arithmetic inside separate page components.
- Validate inputs and formula completeness before calculation.
- Keep eligibility evaluation separate from aggregate arithmetic.
- Display the formula, component breakdown, cycle and source alongside every result.
- Add automated unit tests for every active formula, boundary values, rounding and missing/invalid inputs. Include the FUHSI published worked example only after its IBASS cross-check and owner review permit activation.
- Never allow incomplete, disputed, historical or unverified formulas to return a current-cycle final aggregate.
- Keep calculations reproducible; do not use AI-generated guesses or probabilistic admission estimates.

## 6. Updates and publication workflow

- Admin edits shared institution/programme/requirement/formula records and Admission Updates.
- Each cycle-sensitive record retains its source URL/document, applicable cycle and checked date.
- Draft Admission Updates are not publicly readable until published.
- Expired/withdrawn notices are removed from current views; corrected notices identify what changed.
- Important changes should be tested in preview before publishing.
- Keep a simple change history or database backup sufficient to recover accidental edits; avoid building a complex approval workflow.

## 7. Hosting and deployment workflow

1. Keep the GitHub repository private.
2. Connect the production branch to the static hosting provider.
3. Use separate preview and production environment variables where needed.
4. Keep only the public/publishable database key in the browser; all privileged secrets remain server-side.
5. Use HTTPS and a dedicated domain.
6. Require successful build and automated tests before production deployment.
7. Do not store database credentials or service-role keys in GitHub source files.
8. Document rollback: revert the deployment to the last known-good commit and restore database data from a verified backup if a data change caused the incident.

The initial site does not need a complex CI/CD pipeline. A GitHub-connected build with a small test suite is sufficient.

## 8. Backups, monitoring and recovery

- Enable the database provider's available backups according to the selected plan and confirm retention/restore limits before launch.
- Before bulk imports or major schema changes, create an export/backup and test the restore procedure.
- Keep schema changes as version-controlled migration files.
- Monitor build failures, frontend errors, database availability and failed admin operations without logging candidate-entered academic values.
- Provide a simple owner correction route for candidates to report outdated or incorrect information.
- Define a named owner for reviewing the correction inbox and updating records.

Do not assume a free plan includes point-in-time recovery or a particular backup retention period; verify the exact current plan.

## 9. Analytics

Use minimal aggregate metrics: page/section visits, tool starts and completions as event counts only, broad result-volume categories and error/performance indicators.

Never collect names, phone numbers, JAMB registration numbers, emails, JAMB scores linked to a person or session, UTME subject selections, O'Level grades, full form payloads, URLs containing candidate inputs or identifiable user histories.

Prefer privacy-friendly, cookieless or low-data analytics. If analytics cannot be configured without collecting candidate inputs, omit those events.

## 10. WhatsApp integration

- Use the official channel URL as a normal external link.
- For any selected gated resource, use the approved honest self-confirmation flow (“I've joined — continue”).
- Do not claim membership has been verified when it has not.
- Do not build a WhatsApp API integration or candidate identity system for the initial launch.
- Keep the four core tools available without joining.

## 11. Initial operational cost policy

- Target a no-cost or lowest practical starting configuration.
- Avoid paid add-ons until traffic, storage, database usage or operational needs justify them.
- Recheck hosting, database, domain and email/auth costs immediately before launch; prices and free-tier limits can change.
- Budget separately for domain renewal and any paid database/hosting tier that becomes necessary.
- Do not make the product dependent on a paid browser automation service for normal operation.

## 12. Alternatives considered

- **Next.js:** capable, but adds server-rendering and deployment complexity not currently justified by the product's needs.
- **Astro:** strong for content-heavy sites, but the core product is interactive and a single React application is simpler for the initial tool workflows.
- **Firebase/Firestore:** possible, but the shared relational model (institution → programme → cycle → requirements/formula/source) is a more natural fit for PostgreSQL and relational constraints.
- **Custom Node backend:** unnecessary at launch if public reads and admin writes can be safely handled with database policies.
- **Custom authentication:** unnecessary and less safe than a maintained admin-auth provider.

## 13. Decisions still requiring confirmation

These are genuine owner-level decisions or checks, not reasons to stop all planning:
1. Confirm the dedicated domain name and whether it is already owned.
2. Confirm that the owner accepts the recommended React/Vite + Supabase + Netlify starting stack.
3. Confirm the initial authorised admin list before creating accounts.
4. Recheck provider pricing/free-tier limits and choose the domain registrar before production setup.

The architecture can be refined without provisioning services or writing application code.

## 14. Stage 4 exit criteria

Before development begins:
- The frontend, database, hosting and admin-auth choices are confirmed.
- Public-read/admin-write data boundaries are documented and reviewed.
- RLS and database grants are designed for every exposed table.
- Candidate input privacy and session lifecycle are implemented as explicit requirements.
- Backup/restore and deployment rollback procedures are documented.
- Initial cost and provider limits are checked.
- Stage 2 has at least one pilot programme with current requirements and formula fully verified, or the first release explicitly excludes the calculator for programmes without complete data.
- The first launch dataset and the owner update/correction routine are defined.


## 15. Security model and threat controls

The main risks are accidental exposure of unpublished admissions data, unauthorised admin changes, leaked privileged credentials, malicious form input, compromised admin email access and incorrect or stale admission data.

| Risk | Required control |
|---|---|
| Visitor changes or deletes admissions records | Public role receives read-only access to explicitly approved public data. No public write grants or policies. |
| Visitor reads unpublished drafts/internal notes | Expose only approved published fields. Keep internal notes, admin allowlists and audit records out of public schemas/views. |
| Admin route is discovered directly | Route hiding is not relied on. Every database write is authorised at the database/API boundary. |
| Unauthorised admin account | Disable public sign-up; owner invites named admins; maintain a small owner-controlled allowlist; revoke access promptly when no longer needed. |
| Admin account takeover | Strong unique passwords, protected email account, MFA for admins where supported, and no shared admin credentials. |
| Privileged API key leaks | No secret/service-role key in browser bundles, public environment variables, GitHub or screenshots. Rotate immediately if exposure is suspected. |
| Malicious input or script injection | Validate and constrain every admin input; render user-entered text as text, not executable HTML; enforce database constraints; avoid unsafe HTML rendering. |
| Accidental destructive edit | Confirmation for destructive actions, change metadata/audit history, pre-change export for bulk edits, and a tested restore process. |
| Incorrect official information | Require a source reference, applicable cycle and checked date for cycle-sensitive records; owner verifies before publication; keep formula test cases. |
| Preview deployment exposes production admin access | Preview builds use separate environment configuration and non-production data; do not expose production secrets to deploy previews. |
| Candidate marks appear in telemetry | No candidate values in analytics, logs, URLs, error reports or database records; test this explicitly before launch. |

### Database/API access pattern

- Treat Postgres grants and RLS as two separate required controls. A policy does not compensate for an overly broad grant.
- Enable RLS on every table reachable through an exposed schema. Explicitly grant only the operations each role needs.
- Public visitors use the publishable key and receive read access only to approved published records. A publishable key is expected to be visible in the browser; it is not a secret.
- Authenticated admins receive write access only when their identity is confirmed as an owner-authorised administrator. The implementation must use a trusted, server-controlled role/allowlist mechanism; never base permissions on user-editable profile metadata.
- Keep private operational tables in a non-exposed schema. Where public views are used, configure them so they respect the intended invoker permissions/RLS and expose only necessary columns.
- Do not create a privileged server key just because it is convenient. If a future server-side operation genuinely needs a secret key, keep it in server-only environment variables and validate the admin identity before every privileged action.
- Test anonymous reads, anonymous writes, authenticated non-admin writes, authorised admin writes, unpublished-record visibility and revocation behaviour before launch.

The exact SQL policies and claims implementation must be written against the current Supabase documentation when implementation begins, then tested with automated database security tests. This plan deliberately does not freeze untested SQL snippets in advance.

## 16. Admin operations and change accountability

- The owner controls who is invited and who retains access. No self-service admin registration.
- Keep the initial permission model simple: owner and explicitly authorised content/data administrators. Avoid a complex permission matrix unless actual operational experience proves it necessary.
- Require source URL/document, applicable cycle and checked date when creating or changing requirements and formula records.
- Record who changed a record and when. Keep a lightweight before/after change history for important admission data and published notices.
- Provide a preview/confirmation step before publishing a notice or making a high-impact formula change.
- Do not add a multi-person approval queue. Owner verification happens before the change is made; the system records the change for accountability.
- Provide a clear “unpublish/withdraw” action for incorrect or expired notices. Do not hard-delete important historical admission records unless there is a specific data-protection reason.

## 17. Backup and recovery policy

The free and paid database plans have materially different recovery guarantees. Current provider information checked on 2026-12-19 indicates:
- Supabase Free: 500 MB database allowance, projects may pause after one week of inactivity, and automatic backups are not included.
- Supabase Pro: currently starts at US$25/month for the first project and includes daily backups retained for seven days; exact pricing and usage charges must be rechecked before purchase.
- Netlify Free: currently listed at US$0 with deploy previews and custom-domain support; build/usage limits and plan terms must be checked against expected traffic before launch.

Operational rule:
- Free Supabase may be used for development, testing and a controlled pilot only if manual backups are scheduled, exported and actually tested for restoration.
- Before a public production launch containing the authoritative admissions dataset, either move to a plan with automatic backups or formally adopt a manual backup process with a named owner, regular exports, off-platform storage and periodic restore tests.
- Back up before bulk imports, schema migrations and high-impact formula changes.
- Keep migration files and data exports separate. A GitHub repository is not a database backup.
- Document recovery steps: stop further writes if corruption is suspected; identify the last known-good backup; restore to a safe environment; verify record counts and formula test cases; then restore production.
- A deploy rollback restores frontend code, not database contents. Database recovery must be handled separately.
- Define acceptable recovery point and recovery time targets before launch. For this small curated dataset, a daily manual export may be acceptable during a pilot, but the owner must consciously accept the potential loss of changes since the last export.

Provider plan details are time-sensitive. Recheck official pricing/backup pages immediately before selecting a plan.

## 18. Environment separation and release safety

Use three logical environments as the project grows:
1. **Local development:** local/test data, no production secrets.
2. **Preview/staging:** isolated test database or safe anonymised sample data; no production admin credentials or privileged production keys.
3. **Production:** real published admissions data and invited admins only.

For the first implementation, staging can be kept simple; it does not need a second paid database project if a local database and carefully isolated preview configuration are sufficient. Never let a preview deployment write to the production dataset by accident.

Each release should pass:
- Production build succeeds.
- Formula and requirement tests pass.
- Database security tests pass.
- Mobile smoke tests pass on a narrow viewport.
- No candidate-entered values are emitted to logs, analytics or URLs.
- Preview is inspected before production promotion.

## 19. Current provider references checked

- Supabase pricing and plan comparison: https://supabase.com/pricing
- Supabase Free-plan backup policy: https://supabase.com/kb/faqs/platform/free-plan-backups
- Supabase Free-plan project inactivity/pause and quota summary: https://supabase.com/kb/faqs/platform/database-only-cost
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase API security (grants and RLS): https://supabase.com/docs/guides/api/securing-your-api
- Supabase API keys: https://supabase.com/docs/guides/getting-started/api-keys
- Netlify pricing: https://www.netlify.com/pricing/

Checked 2026-12-19. Provider limits, pricing, terminology and product features can change.


## 20. Recommended launch configuration

The recommended low-complexity path is:

- **Build/test:** Netlify Free + Supabase Free, using test data and manual exports. This keeps early experimentation at $0 while the product and data are still being validated.
- **Public production:** Netlify Free can remain the starting hosting tier if its current usage limits fit. For the authoritative production admissions database, prefer Supabase Pro (currently listed from US$25/month) because daily automatic backups and seven-day retention materially reduce recovery risk.
- **If the paid database tier is not affordable:** Supabase Free may be used only with a documented manual export routine, off-platform backup storage, a named person responsible, and a successful restore test before launch. Export after each substantial admin update session and before bulk/high-impact changes; test restoration at least monthly. The owner must consciously accept that changes since the last export could be lost.
- **Do not purchase a paid hosting tier pre-emptively.** Upgrade only when current Netlify usage/feature requirements justify it.
- **Domain is a separate recurring cost.** Check renewal price, not just first-year promotional price, before purchase.

This is the cost-conscious recommendation: spend nothing while building, but do not launch the authoritative data service without a real recovery plan.


## Owner's permanent zero-spend decision — 2026-12-19

**Binding owner decision:** The owner will not pay or spend any money on JAMB Match Hub — not now and not ever. This is a permanent product constraint, not a temporary preference or a request to defer costs.

- Every component must have a genuinely usable $0/₦0 path for build, launch and continued operation. Do not recommend paid tiers, subscriptions, paid add-ons, paid email/SMS, paid browser automation, paid analytics, paid domain registration/renewal or any other purchase.
- Use a provider's free subdomain (for example, a provider-issued project/site address) unless the owner already has a suitable domain at no additional cost. A custom domain must never be treated as a launch prerequisite.
- Do not build around a free trial, promotional credit, temporary allowance or a service that becomes unusable unless upgraded.
- Select providers based on sustainable free-tier limits and terms, not on a paid upgrade path. Before implementation, verify that authentication, database, hosting, server functions (if any), bandwidth and admin editing can all operate within free allowances.
- Avoid paid-plan-dependent backups. Keep the dataset small and maintain an exportable, version-controlled source-of-truth or free manual export/restore method. Clearly document the recovery limitations of the chosen free service.
- Design for low ongoing maintenance. The owner does not intend to operate a continuously staffed service or routinely review dashboards. Do not create mandatory recurring admin chores. If information cannot be kept current, show its last-checked date and mark it unverified/possibly stale or remove it from current recommendations rather than silently presenting it as current.
- The owner expects to launch the site and then leave it alone. Admin access is for occasional edits only when the owner chooses to return. The system must not require regular paid upkeep or frequent manual intervention to stay within its intended operating model.
- If a proposed feature cannot be delivered safely and reliably for $0/₦0, simplify it, defer it or omit it. Never quietly introduce a cost.

### Revised architecture selection rule

The previous React/Vite + Supabase + Netlify proposal is no longer an approved default. Supabase Pro, paid hosting, paid domain renewal and other paid production upgrades are ruled out. Supabase Free/Netlify Free may only remain candidates if their inactivity, quota, authentication and recovery limitations are compatible with an unattended, permanent-free launch. Compare genuinely free alternatives before choosing; do not provision anything until this is resolved.

## 21. Binding architecture correction — 2026-12-19

This section supersedes earlier Supabase + Netlify recommendations, paid database backup suggestions, domain purchase assumptions, and the statements that no code or infrastructure work is authorised.

### Permanent $0/₦0 constraint

The owner has made a permanent decision to spend no money on this project at any time. No subscriptions, paid plans, upgrades, paid integrations, paid domain purchases/renewals or temporary free trials are permitted. If a feature cannot be delivered safely within sustainable free allowances, simplify, defer or omit it.

### Selected architecture

| Layer | Selected implementation |
|---|---|
| Frontend | React + TypeScript + Vite |
| Hosting and API | Cloudflare Workers + Workers Static Assets |
| Shared database | Cloudflare D1 |
| Admin authentication | Cloudflare Access path protection plus Worker-side Access JWT verification and exact email allowlist |
| Source control | Existing private GitHub repository |
| Address | Cloudflare-issued `workers.dev` subdomain; no purchased domain |

Supabase and Netlify are no longer the selected architecture for this project.

### Current account/resource state

- Cloudflare account integration is connected.
- D1 database `jamb-match-hub-db` has been created and its initial schema has been applied and inspected.
- The application code is on the private GitHub `development` branch; `main` remains untouched.
- The Worker has not been deployed.
- Cloudflare Access inspection reports that Access is not enabled for the account. The admin UI and API therefore remain unavailable until Access is enabled, path-scoped applications/policies are created, and the Worker secrets below are configured.
- No candidate data or admission records have been inserted.
- No paid service or domain has been purchased.

### Admin security configuration

Protect `/admin*` and `/api/admin/*` using Cloudflare Access path-scoped applications and an exact-email Allow policy. Keep the candidate-facing routes public; do not protect the entire Worker.

Configure these Worker secrets, never commit them:
- `ACCESS_TEAM_DOMAIN`: exact Cloudflare Access issuer origin.
- `ACCESS_AUD`: audience tag for the Access application.
- `ADMIN_EMAILS`: exact owner-authorised administrator email allowlist.

The Worker validates the Access JWT signature using Cloudflare's published signing keys, then checks issuer, audience, expiry and email allowlist. Admin writes also require a same-origin request and create audit records. See `docs/ADMIN-ACCESS-SETUP.md`.

### Recovery under a permanent free-only model

- Do not depend on paid automatic backups.
- Keep every database schema change in version-controlled migration files.
- Keep the dataset deliberately small and owner-curated.
- Export D1 data after substantial admin update sessions and before schema/bulk changes; store exports outside the database and outside public source control.
- Document and periodically test D1 export/import restoration using the free tooling available at the time.
- A GitHub source repository is not a substitute for a database backup.
- If Cloudflare changes free-tier terms or the free allowance becomes insufficient, do not upgrade. Reduce usage/features or pause deployment rather than introduce a cost.
- The owner intends to leave the site running and return only for occasional admin edits. Do not design recurring maintenance tasks that require constant owner attention.

### Development status

Stage 5 is in progress. The first candidate-facing tools, formula engine/tests, curated updates feed and initial admin workflows are implemented on the development branch. Continue testing before any deployment. FUHSI Biochemistry remains a calculation test fixture only until the outstanding IBASS check and owner source review are complete.
