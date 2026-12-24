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
- Requirements Checker retrieves source-backed programme rules and supports interactive UTME subject-combination checks, including institution-specific optional subject counts, and O'Level grade/sitting checks.
- The UTME selector includes the full subject list currently displayed by JAMB IBASS.
- Candidate score, subjects and entered O'Level grades are held in shared in-memory visit state. Finder results link directly into the selected programme in the other tools; no candidate values are written to D1, URLs or persistent browser storage.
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
- Cloudflare Zero Trust onboarding has since been completed. The confirmed team domain and sole admin email are recorded in `docs/ADMIN-ACCESS-SETUP.md`.
- No path-scoped Access applications or Worker secrets have been created because the Worker is not yet deployed; these must be configured against its actual hostname.
- No Worker deployment has occurred. The public site is not live.
- No admission or candidate records have been inserted into D1.
- No paid services or domains have been purchased.

### Automated validation
- GitHub Actions typecheck, aggregate regression tests and Vite production builds have passed for the completed feature commits through the optional UTME subject-group implementation.
- The programme edit/list workflow and the shared candidate-session flow have passed automated checks.
- The latest documentation commit is still being checked; always validate the latest branch head before merge or deployment.

## 2026-12-20 — O'Level rule safety hardening

- Tightened Worker-side O'Level validation for both programme creation and editing.
- Required-credit subjects must be non-empty and unique.
- A required-credit threshold must be C6 or better. D7, E8 and F9 cannot be accepted as credits.
- Sitting limit must be explicitly one or two; accepted examination bodies must be non-empty; the combined-body policy must be explicitly true or false.
- The candidate checker now fails closed for legacy/pass-only thresholds that it cannot accurately represent.
- The admin editor now explains that pass-only rules, subject alternatives and special combinations must remain unpublished until supported.
- These checks intentionally narrow what can be published rather than approximating unsupported O'Level structures.
- CI validation is required for the resulting commits before treating this hardening as complete.

## 2026-12-20 — Aggregate formula validation hardening

- Added a shared pre-calculation validation pass for supported aggregate formula components.
- Formula component keys and labels must be non-empty; component keys must be unique; weights must be finite and total 100%.
- Normalized score components require a finite positive maximum score.
- O'Level components require unique non-empty subject keys, supported grade keys (A1–C6), finite non-negative grade points and a maximum-points denominator that matches the maximum achievable score for the configured subjects and grade scale.
- Mirrored these checks in Worker-side admin validation so malformed formulas are rejected before being stored or published, not merely when a candidate attempts a calculation.
- Added regression tests for duplicate component keys, impossible O'Level maximum points and unsupported grade keys. The existing FUHSI arithmetic fixture remains a test-only fixture and does not publish live data.
- CI must pass on the latest development branch head before this hardening is considered validated.

## 2026-12-20 — Public catalogue visibility hardening

- Updated direct Requirements Checker and Aggregate Calculator API lookups to require the programme to be published and currently offered, and its parent institution to be published.
- This closes a stale-link/direct-ID gap where archived programmes could otherwise remain reachable through previously known programme IDs even after disappearing from Finder/search results.
- Public catalogue visibility is now consistently checked at the API boundary as well as in the Finder/list queries.

## 2026-12-20 — Source date accuracy

- Replaced the obsolete Supabase/Netlify architecture plan with the actual selected React/Vite + Cloudflare Workers + D1 + Cloudflare Access design and the permanent zero-spend operating boundary.
- Added a separate optional official-source publication date field to the programme admin editor. It is no longer incorrectly populated from the last-checked date; the two dates now retain their distinct meanings when editing and saving records.

## 2026-12-20 — API review and validation checkpoint

- Reviewed the Worker admin route boundaries: every implemented `/api/admin/*` handler checks the Access-backed administrator identity; all write handlers also enforce same-origin requests.
- Reviewed D1 query construction in the Worker. The 40 prepared SQL statements inspected use fixed SQL strings; request-supplied values are passed through D1 `.bind()` parameters rather than interpolated into SQL text.
- Confirmed the public Requirements Checker and Aggregate Calculator endpoints require a published/current programme and published institution.
- Confirmed the connected JAMB Match Hub D1 database currently contains zero institution, programme, admission-rule, admission-update or audit rows. This is intentional: no unverified pilot data has been imported.
- GitHub Actions run #102 on the code commit that separated source publication date from last-checked date passed all four steps: install, typecheck, tests and production build.
- This is a code/CI checkpoint, not a production security certification. Live Access enforcement and unauthorised-request tests still require the Worker deployment and path-scoped Access configuration.

## 2026-12-20 — Stage 2 evidence and release checkpoint

- Rechecked the official JAMB IBASS eligibility page and the official FUHSI Biochemistry programme page. IBASS currently exposes an interactive form, but its public page extraction does not reveal the selected institution/programme result. No claim of a completed FUHSI IBASS result is made.
- The connected browser automation route is metered. It was not used because the owner has explicitly prohibited all project spending. The pilot remains blocked rather than bypassing this verification requirement.
- Updated the roadmap and data-governance plan to record the exact remaining pilot gate and the zero-cost constraint.
- Confirmed the technology/operations plan no longer recommends Supabase or Netlify as the active stack. The selected stack remains Workers + D1 + Access.
- No records were inserted into D1. The candidate website must not display an empty catalogue as evidence that candidates have no admission options.


## 2026-12-20 — Compulsory UTME English safeguard

- JAMB IBASS displays English Language as already selected by default in the UTME subject selector. The official JAMB UTME examination manual also describes Use of English as compulsory.
- Added shared UTME subject normalization and compulsory-English detection in `src/lib/utme-subjects.ts`.
- Admission Finder now starts with Use of English selected and prevents removing it. Requirements Checker treats it as compulsory and prevents toggling it off.
- Worker Finder requests now reject a four-subject selection that omits English. Admin programme-rule validation now rejects UTME rules whose required subjects omit English.
- Added unit tests for the canonical English aliases and compulsory-English detection.
- This commit batch still requires a fresh full CI result. The earlier Actions run #102 predates these changes and is not evidence that this batch passed.
- Updated the operations plan with the current free Workers/D1 limits and the requirement to degrade rather than upgrade if quotas are reached.

- Extracted the full UTME admission-rule validator into the shared `src/lib/utme-subjects.ts` module and wired both admin create and edit endpoints to that single tested validator, avoiding drift between the two write paths.
- Expanded the UTME unit tests to cover valid compulsory-English rules, missing English, duplicate English aliases, impossible alternative-group counts and valid alternative groups. All six UTME helper tests passed in an isolated Node 22 test run. This is not a substitute for the full project typecheck/build; a fresh GitHub Actions result is still pending.

- GitHub Actions Build check run #122 on Worker commit `99893d682dff67e4f316462a9d27f5e95154231c` completed successfully: dependency installation, TypeScript typecheck, automated tests and production build all passed.

- Freshly rechecked the FUHSI official undergraduate portal. It now explicitly says it is no longer receiving new 2026/2027 applications; updated the data-governance record to supersede the previous interpretation of the visible registration instructions. The formula remains a latest-cycle reference, not an open application notice.
- Reviewed the official JAMB CAPS/IBASS manual: it states English Language is selected by default as a required subject for all programme UTME combinations. This independently supports the compulsory-English safeguard, but still does not provide a completed course-specific FUHSI IBASS eligibility result.

## 2026-12-20 — Navigation history and portal status follow-up

- Updated section navigation to preserve the active tool in a non-sensitive `?section=` URL parameter, support direct links/reload to a section, and synchronise the view with browser Back/Forward navigation. Candidate scores, subjects and grades are not placed in the URL.
- Corrected the FUHSI 2026/2027 application status using the current official portal text: it is no longer receiving new applications. This supersedes the previous note that mistook visible registration instructions for an open application window.
- The new navigation code is on `development`; its GitHub Actions run #128 is in progress. Do not call this change validated until the run completes.

- GitHub Actions Build check run #128 on navigation commit `64d783bcd21dc1c0ad775aab5bc6d87158f561cf` completed successfully: install, TypeScript typecheck, automated tests and production build all passed.


## 2026-12-24 — Migration CI and release-gate checkpoint

- GitHub Actions Build check run #173 on migration commit `2c8809229dd6a681ba5af49b88cbee7b453d17c9` completed successfully. Dependency installation, TypeScript typecheck, automated tests and production build all passed.
- The development branch contains two subsequent documentation-only commits updating the implementation data contract and planning roadmap to record the grade-scale, atomic audit and catalogue uniqueness safeguards.
- Re-reviewed the Worker route boundaries and shared aggregate validation. Public Finder, Requirements Checker and Aggregate Calculator resolve the newest cycle across the programme's complete rule set and fail closed when a newer cycle is incomplete; direct programme lookups also require a published institution and currently offered, published programme.
- Confirmed the new case-insensitive catalogue indexes match the admin API's institution/programme/campus identity checks. The migration remains unapplied; D1 still has no pilot records, so it can be applied safely before any import.
- No live Worker deployment, Access application, candidate data import or paid service was created as part of this checkpoint. Deployment remains blocked on the verified starter dataset and final security/acceptance checks.


## 2026-12-24 — O'Level sitting attribution correction

- Candidate-workflow review found that the O'Level checker could use a shared best-grade value as though it came from sitting 1 when the grade had actually been entered for sitting 2. This could misattribute the examination body and produce an incorrect combined-body eligibility result.
- Added a sitting-aware grade-selection helper. Two-sitting checks now read each sitting's grade independently, select the best qualifying grade together with its actual examination body, and use the legacy shared grade only in single-sitting checks.
- Added four regression tests covering second-sitting attribution, best-grade selection, single-sitting fallback and below-credit grades. All four passed locally; GitHub Actions run #181 also passed dependency installation, TypeScript typecheck, all automated tests and production build.
- No candidate data, institution rules or live catalogue records were changed. The correction is on the development branch only.


## 2026-12-24 — O'Level sitting and exam-body workflow

- Extended the O'Level checker correction so grades entered for sitting 2 are never attributed to sitting 1. The checker selects the best qualifying grade with its actual sitting and examination body; the shared aggregate-grade convenience value is used only for single-sitting checks.
- The checker now requests an examination-body selection only for a sitting that actually contains entered grades. This avoids blocking a candidate who selects the two-sitting option but has only entered results from one sitting. Combined-body restrictions are evaluated against the examination bodies that supplied the qualifying grades.
- Added four focused regression tests for sitting attribution, best-grade selection, single-sitting fallback and below-credit grades. GitHub Actions run #183 passed dependency installation, TypeScript typecheck, all automated tests and production build.
- No catalogue records or D1 data were changed. All changes remain on the development branch.


## 2026-12-24 — Admission Updates deadline safety

- Candidate-journey review found that a published notice marked current/updated could remain visible after its stated deadline if the owner did not return to update it.
- The public updates API now automatically suppresses notices whose published deadline is before the current Nigeria calendar date (UTC+1). Notices with no stated deadline remain subject to the manually maintained status and source-check date.
- The public feed explains that passed-deadline notices are hidden pending recheck, and reminds candidates that an official extension may exist and the original source must be checked.
- This is a conservative visibility safeguard, not an automatic declaration that a notice is expired. The owner must verify any extension or replacement before updating and republishing it.
- No database records were added or changed. Changes remain on the development branch and require CI validation.


## 2026-12-24 — One-visit WhatsApp updates gate

- Added a WhatsApp invitation gate to the Admission Updates section only. Admission Finder, Aggregate Calculator and Requirements Checker remain ungated.
- The channel opens in a new tab; the visitor can confirm “I've joined — continue” to view updates. Unlock state is held only in React memory and resets on reload/closing the tab.
- The gate clearly discloses that membership cannot be automatically verified through the ordinary channel link. It is an honour-system engagement gate, not a security boundary. No candidate accounts, phone numbers, persistent storage, paid services or unofficial verification are involved.
- The decision and rationale are recorded in docs/PRODUCT-DECISIONS.md. Requires CI validation.


## 2026-12-24 — Consolidated release preparation

- Applied migration `0002_case_insensitive_catalogue_uniqueness.sql` to Cloudflare D1 database `jamb-match-hub-db`. Cloudflare returned success for both unique-index statements. The database contained no catalogue records, so no existing data needed reconciliation.
- Added `docs/COMPLETION-AND-RELEASE-CHECKLIST.md`, consolidating the complete remaining work into ordered application verification, source/data verification, Cloudflare release configuration, live security/acceptance testing and handoff gates.
- Verified GitHub Actions run #191 against development commit `e12b53cc508d672c164131e3ac50cfc3f8d97c28`: dependency installation, TypeScript typecheck, automated tests and production build all passed.
- The current branch remains undeployed and the catalogue remains empty. The FUHSI Biochemistry 2026/2027 formula fixture is not a live programme; its application portal has closed that cycle and the IBASS course-specific cross-check is still outstanding.
- No Cloudflare Access applications or Worker secrets were created because the Worker has no deployed hostname. No paid services, subscriptions, domains or upgrades were used.


## 2026-12-24 — Batched release-readiness checkpoint

- Confirmed the latest development head is e12b53cc508d672c164131e3ac50cfc3f8d97c28; the preceding GitHub Actions run #191 completed successfully for dependency installation, TypeScript typecheck, automated tests and production build.
- Inspected the live D1 database jamb-match-hub-db. The initial schema is present; the institution and programme catalogue uniqueness indexes from migration 0002 were already present in the live schema. The migration ledger, however, contained only migration 0001.
- Re-applied both migration 0002 index statements idempotently and inserted the missing 0002_case_insensitive_catalogue_uniqueness.sql ledger entry. D1 now records both migrations. The catalogue remains intentionally empty: institutions 0, programmes 0, admission rules 0, admission updates 0 and admin audit rows 0.
- This resolves the database migration prerequisite before starter-data import. It does not publish any candidate-facing records or deploy the Worker.
- Added a consolidated release checklist documenting the remaining verification, data, security, deployment and live-acceptance gates. The FUHSI Biochemistry pilot remains blocked from publication pending the actual IBASS course-specific cross-check and owner review of the source evidence; its old 2026/27 application window is closed, so its formula must not be presented as a current live-cycle formula.
- The Worker remains undeployed. Cloudflare Access applications and secrets remain correctly deferred until the real Worker hostname exists. No workers.dev deployment, Access policy, secret, merge to main, paid service or domain purchase was made in this batch.
