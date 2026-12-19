# JAMB Match Hub — Technology and Operations Plan

**Stage:** 4 — Technology and operations  
**Status:** Initial recommendation for review; no infrastructure has been provisioned and no application code is authorised yet.  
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
