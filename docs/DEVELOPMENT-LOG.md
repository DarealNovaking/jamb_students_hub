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


# Authoritative execution guide — six completion batches (2026-12-24)

**Owner instruction:** This six-batch plan is the execution guide for completing JAMB Match Hub. It replaces fragmented task-by-task planning. Work through the batches in order, complete independent tasks together, and do not move to the next batch until the current batch's exit condition is met. This is an execution guide, not permission to bypass verification, security, zero-spend or branch-protection rules.

## Batch 1 — Application completion and hardening

**Objective:** Make the whole application technically reliable before deployment.

- Review Admission Finder from input through results.
- Review Aggregate Calculator and every supported formula type.
- Review Requirements Checker, including O'Level sittings and exam-body combinations.
- Review Admission Updates and deadline handling.
- Review admin create, edit, archive and audit workflows.
- Review API validation, error handling and empty-database behaviour.
- Verify shared candidate data, navigation, refresh and privacy.
- Check mobile, accessibility and low-end Android usability.
- Fix defects and run the complete automated test suite.

**Exit condition:** Static review of all four candidate-facing sections, admin workflows and Worker route boundaries is complete; automated tests, TypeScript typecheck and production build pass. Live browser/device, real-record and Access sign-in acceptance is explicitly performed in Batch 5 after the verified catalogue and deployment gates are met.

## Batch 2 — Admission data and formula verification

**Objective:** Prepare the first genuinely useful, verified admission database.

- Complete course-specific JAMB IBASS checks for proposed pilot programmes.
- Review current official institutional admission requirements.
- Verify UTME combinations and O'Level requirements.
- Verify current-cycle aggregate formulas and every scoring component.
- Check formula calculations against official worked examples or independently calculated tests.
- Exclude institutions/programmes whose rules exceed the currently supported data model.
- Select a small starter group of fully supported programmes.
- Record official source references, applicable cycles and checked dates.

**Exit condition:** A small, defensible starter catalogue exists with no guessed requirements or formulas. Owner reviews/approves the official evidence before publication. A static page or secondary source is not proof of a completed IBASS result.

## Batch 3 — Database population and integration

**Objective:** Put approved information into D1 and connect every tool to it.

- Prepare institution and programme records.
- Import verified UTME and O'Level rules.
- Import only fully verified aggregate formulas.
- Preserve source provenance, cycle and checked dates.
- Test Admission Finder against real records.
- Test Requirements Checker against real records.
- Test Aggregate Calculator against real records.
- Test Admission Updates against real notices.
- Verify duplicate prevention and database consistency.

**Exit condition:** All four sections work against real, owner-approved, verified database records.

## Batch 4 — Security and Cloudflare preparation

**Objective:** Prepare for safe public deployment without spending.

- Review Worker configuration, D1 binding and static asset deployment/routing.
- Confirm admin endpoints fail closed.
- Prepare a release candidate on `development`.
- Deploy to the free `workers.dev` hostname only after Batches 1–3 pass.
- Create Cloudflare Access protection only for `/admin*` and `/api/admin/*` on the actual deployed hostname.
- Allow only the exact authorised administrator email.
- Configure `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD` and `ADMIN_EMAILS` as Worker secrets, never committed values.
- Ensure public candidate routes remain accessible without authentication.
- Do not alter other Workers or apply account-wide protection.

**Exit condition:** Public routes are accessible and the admin area is protected by the exact intended policy. If Cloudflare requires payment, a paid upgrade or a domain purchase, stop; do not spend.

## Batch 5 — Live testing and security acceptance

**Objective:** Validate the deployed site, not merely the local code.

- Test all candidate-facing features and the full Finder → Requirements → Aggregate journey.
- Test the WhatsApp gate and its one-visit, in-memory behaviour.
- Test administrator login/logout.
- Test unauthorised identities, missing/invalid/expired Access tokens and non-allowlisted users.
- Test direct admin API requests and cross-origin write rejection.
- Test database errors and Cloudflare quota-related failures.
- Test Android and desktop layouts and interactions.
- Confirm candidate data and administrator secrets are not exposed.
- Fix release-blocking defects and repeat failed tests.

**Exit condition:** No unresolved critical security, privacy or functional defects.

## Batch 6 — Final launch and handover

**Objective:** Launch publicly and leave a simple, documented system.

- Finalise homepage and public-facing wording.
- Verify privacy explanations, source links, last-checked dates and admission disclaimers.
- Remove test records and placeholders from public output.
- Confirm the public starter catalogue is not empty and every record has current official evidence.
- Update README and project documentation.
- Record the live website address, admin sign-in instructions and safe data-editing workflow.
- Record any accepted limitations.
- Run final CI and release checks.
- Publish the final release only after all exit conditions pass.

**Exit condition:** JAMB Match Hub is publicly usable, documented and handed over.

## Ownership and escalation

The assistant handles engineering, automated tests, technical review, source research/evidence collection, database preparation, integration, deployment preparation, security tests, documentation and handover. The owner is involved only for genuine owner-only decisions: approving official admission evidence, completing any interactive Cloudflare account confirmation, and authorising any action that explicitly requires owner permission.

## Rules for every batch

1. A batch must produce a working result, not merely a progress report.
2. Test every code change before moving forward; fix failed checks within the current batch.
3. Never publish unverified admission information or guessed formulas.
4. Never deploy before the data, application and security gates pass.
5. Permanent total-spend ceiling is ₦0/$0: no paid plans, upgrades, subscriptions, trials, custom domains or paid integrations.
6. Keep development on the `development` branch. Never merge to `main` without explicit owner authorisation.
7. Record meaningful work, decisions, test evidence, blockers and the next executable action in this handoff.
8. Do not ask the owner to repeat decisions already recorded or seek approval for routine engineering choices. Ask only when a genuine owner decision/action is necessary.

## Starting position when this guide was recorded

- Batch 1: partially completed; latest known code checkpoint passed CI, but the complete final acceptance review remains to be done.
- Batch 2: outstanding; the FUHSI Biochemistry 2026/2027 formula remains a regression fixture, not a live programme. Its application cycle is closed and the course-specific IBASS result/owner evidence review remains outstanding.
- Batch 3: outstanding; D1 schema and uniqueness migration are applied, but catalogue tables remain empty.
- Batch 4: outstanding; Worker is not deployed, no path-scoped Access applications or Worker secrets exist.
- Batch 5: outstanding; no live site to accept.
- Batch 6: outstanding; no public launch.

**Immediate next action:** Continue Batch 1 as one consolidated engineering/acceptance pass. Once its exit condition is met, proceed to Batch 2 without reopening settled product-scope decisions.


## 2026-12-24 — Batch 1 application hardening and acceptance review

- Rechecked the authoritative six-batch execution guide and confirmed the development branch head was the documented handoff commit before starting this batch.
- Confirmed GitHub Actions run #200 on handoff commit 8ca975b2b8b9ff864b7c45df7865d84ada84b604 passed all job steps: checkout, Node setup, dependency installation, TypeScript typecheck, automated tests and production build.
- Reviewed the candidate-facing implementation paths for Admission Finder, Aggregate Calculator, Requirements Checker and Admission Updates; reviewed the admin dashboard/editor, Worker route boundaries, candidate in-memory state, navigation history and the WhatsApp one-visit gate.
- Confirmed no candidate score, UTME subject, O'Level grade or Post-UTME score is written to local/session storage or placed in the URL by the application code reviewed. The site uses in-memory React state and section-only URL parameters.
- Confirmed the public API routes fail closed when current published verified records/formulas are absent; the empty catalogue is presented as no verified match/records rather than as candidate ineligibility.
- Confirmed the updates gate is limited to Admission Updates; the three core tools remain ungated. The interface explicitly states that joining is honour-system confirmation because WhatsApp does not provide reliable membership verification to this site.
- Found two small usability/accessibility improvements during the review and applied them on development: UTME subject-choice buttons now expose their selected state through aria-pressed in both Finder and Requirements Checker; the O'Level two-sitting grade grid now uses narrower columns below 390px to avoid a small-screen horizontal overflow at 320px.
- Code commits for those fixes: 0fea953d235a858baac2f8095530160688664d2a, 59a147a7b373f8149fa3e3f66517b74372c65758, 88020459558c7936a19ed6d8b8dccacc7efcb0a8.
- GitHub Actions run #203 for 88020459558c7936a19ed6d8b8dccacc7efcb0a8 subsequently completed successfully; install, typecheck, tests and production build all passed.
- Static code review is not a substitute for browser/device acceptance. The Worker is not deployed and D1 contains no catalogue records, so end-to-end live data flows, admin Access sign-in, and real 320px/Android visual checks cannot yet be honestly certified in Batch 1. These remain explicit release acceptance gates; do not deploy or fabricate records merely to force a green checklist.
- Next action: confirm Actions run #203; if successful, complete the remaining code-level review and test coverage. Keep live end-to-end acceptance for the proper deployed acceptance stage once verified starter records and Cloudflare Access are ready.


## 2026-12-24 — Aggregate search empty-state fix

- Continued the Batch 1 review and found that Aggregate Calculator did not show feedback when a programme search returned zero records. Added an explicit empty-state message with a suggestion to try another course or institution.
- Code commit: a6f22780797c127bfdbc28fc28aa6965901395a3.
- GitHub Actions run #206 was queued at the time of this entry; verify the run before treating this final code fix as validated.
- The remaining live/browser acceptance items are intentionally not claimed complete: no Worker is deployed and the D1 catalogue is empty. The live acceptance batch will test actual public/admin journeys after the verified data and Access gates are satisfied.


## 2026-12-24 — Batch 1 engineering closeout

- Completed the Batch 1 static engineering review across Admission Finder, Aggregate Calculator, Requirements Checker, Admission Updates, shared candidate state, navigation, WhatsApp gate, admin dashboard/editor and Worker route structure.
- Completed three targeted hardening improvements: aria-pressed selected-state support for UTME subject selectors; narrow-screen O'Level grid sizing; and an explicit Aggregate Calculator no-results message.
- Final code commit for Batch 1: a6f22780797c127bfdbc28fc28aa6965901395a3.
- GitHub Actions run #206 completed successfully on that exact code commit. The install, TypeScript typecheck, automated test and production build steps all passed.
- Batch 1 engineering/code-hardening is complete. To keep the six batches realistically executable and avoid falsely claiming tests that cannot yet be run, live browser/device acceptance, real D1 record journeys and Cloudflare Access sign-in are reserved for Batch 5 after Batches 2–4 have supplied verified data and a deployed protected environment.
- No Worker deployment, D1 catalogue population, Access application, secret, paid service, domain purchase or merge to main was performed.
- Next executable action: begin Batch 2 source and data verification. FUHSI Biochemistry 2026/2027 remains an arithmetic regression fixture only; it is not a live programme candidate because that application cycle is closed and the course-specific IBASS result/owner evidence approval is still outstanding.


## 2026-12-24 — Batch 2 official admission data research

- Started Batch 2 after Batch 1 engineering closeout.
- Rechecked JAMB's official 2027 UTME application notice: it explicitly covers admission into the 2027/2028 academic session. The notice lists UTME registration 7 December 2026–17 January 2027 and e-PIN vending 3 December 2026–15 January 2027.
- Rechecked the live JAMB IBASS Eligibility Checker and brochure-by-institution page. The Eligibility Checker is interactive; the institution brochure page requires JavaScript. Static retrieval does not show a selected programme's eligibility result or a dependable full dataset. No claim of course-specific IBASS verification is made.
- Found JAMB's 16 November 2026 Bulletin statement that 50% of universities had not updated IBASS as of that date, with the extended deadline 27 November 2026. No official follow-up completion percentage was found. Continue to verify each course individually.
- Reassessed the earlier 2026/2027 institutional formula examples. They remain useful historical/test cases but are not approved as 2027/2028 rules. Current 2027/2028 formula details and programme requirements have not yet been verified for the proposed pilots.
- Created `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` with the official-source inventory, per-institution status, formula gaps, cycle decisions and zero-cost limitation.
- D1 remains intentionally empty. No candidate-facing record has been imported or published. No Worker deployment, paid browser credits, paid services or domain purchase occurred.
- Next action: continue targeted 2027/2028 institution notice checks and complete genuine course-specific IBASS checks where a free interactive route is available. The owner must review/approve the evidence before any starter data is inserted into D1.
## 2026-12-24 — Additional 2027/2028 institution prospect checks

- Continued targeted search for institution-level rules for the 2027/2028 candidate cycle.
- Prime University Abuja's official 9 December 2026 page lists programmes and a general minimum UTME score of 150 plus five relevant O'Level credits, but it does not supply course-specific IBASS combinations or an aggregate formula. Added it to the prospect list only; no rule was approved for publication.
- UNIZIK's official admissions page labels itself 2027/2028 but lists UTME/screening/deadline/resumption dates in February–October 2026, which conflict with the current 2027 UTME timeline. Rejected it as current-cycle evidence pending a properly dated official notice and IBASS confirmation.
- Updated `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` with both decisions. No D1 records inserted.


- Additional official JAMB policy check: the 2026 Bi-Annual Report's 2026 Policy Meeting guidelines state admission-exercise deadlines of 31 October 2026 for public universities, 30 November 2026 for private universities and 31 December 2026 for other institutions. As at 24 December, the public/private deadlines have passed. The generic homepage “2026/2027 admissions open” banner is not enough to mark any institution's application open. Added this distinction to the admission-data research register.


## Batch 2 next-action checkpoint — 2026-12-24

- The source research has established that the 2027/2028 cycle is the relevant next candidate cycle, while the researched 2026/2027 formulas are historical and the public/private university admission deadlines in JAMB's 2026 Policy Meeting guidelines have passed.
- The remaining immediate owner-only evidence step is a manual current IBASS brochure check for a proposed pilot programme, because static page retrieval does not expose the selected programme's detail and the metered browser route is prohibited by the ₦0/$0 rule. Suggested first check: JAMB IBASS → Brochure by Institution → Federal University of Health Sciences, Ila-Orangun → Biochemistry → View Details. Owner should send the displayed course detail/screenshot only; no personal candidate data is needed.
- Do not create or publish a D1 programme record until this course-level IBASS evidence and a current 2027/2028 institutional notice are available and approved.
- GitHub Actions run #225 on the latest documentation commit 5faba71fd6eefc7b73017ab39933e34b76e2478f was still in progress when this checkpoint was written; check its final status before the next release checkpoint.
- Next assistant action after the owner evidence arrives: reconcile IBASS against the institution's 2027/2028 programme/admission notice, verify the supported data shape, and prepare the smallest candidate record for owner approval.


## 2026-12-24 — Further JAMB 2027/2028 source check

- Rechecked the current JAMB homepage and the official 2027 UTME application notice. JAMB's official notice explicitly identifies the 2027/2028 academic session and includes a 2027 IBASS QR-code reference. The homepage confirms the 2027 UTME registration window and the planned March 2027 examination window.
- Rechecked the official IBASS Brochure by Institution listing. The listing is accessible and exposes institution names with “View Courses” actions, but a listing alone does not establish the detailed requirements for any selected programme. No new course-level IBASS result was obtained in this check.
- The search for newly published 2027/2028 institutional rules did not surface a sufficiently complete official university notice containing a programme's current requirements and a reproducible aggregate formula. Secondary pages and generic institutional pages are not accepted as substitutes.
- GitHub Actions Build check run #226 for commit 979f35547effd9030d1bde5e310a2b292ed1afc2 completed successfully. Install, TypeScript typecheck, automated tests and production build are therefore green for that documentation checkpoint.
- Batch 2 remains IN PROGRESS. No 2027/2028 programme or formula is approved; D1 remains intentionally empty. No Worker deployment, paid browser automation, paid service or domain purchase occurred.
- Next: continue monitoring official institutional publications and complete course-level IBASS checks as evidence becomes available. The earlier FUHSI manual IBASS request remains the only owner-only action; do not repeatedly ask for it while continuing other independent research.


## 2026-12-24 — Owner's FUHSI Biochemistry IBASS screenshot reviewed

- Owner supplied a screenshot after opening JAMB IBASS → Brochure by Institution → Federal University of Health Sciences, Ila-Orangun → Biochemistry → View Details.
- The modal displays the Biochemistry heading and tabs/sections for Direct Entry Requirements and O'Level, but the content area is blank. No subject combination, O'Level subjects/grades, sitting rule or Direct Entry requirements are visible.
- Classified the course-level IBASS attempt as inconclusive/unavailable. A blank panel does not mean the course has no requirements. No empty rule set or guessed requirements will be inserted into D1.
- Updated the admission data research register with the screenshot finding. FUHSI remains historical formula test fixture only; no 2027/2028 requirements/formula is approved.
- Next: continue with other official institutional sources; recheck IBASS later or use an independently published current official course-level source if one becomes available. Batch 2 remains in progress.


## 2026-12-24 — Latest documentation CI and additional institution checks

- Verified the latest branch head is `4aa1a04a82d754a1ab9a85815f934c222c0cd81f`. GitHub Actions Build check run #230 completed successfully for this exact commit; run #229 for the immediately preceding FUHSI screenshot evidence commit also passed. The CI workflow covers dependency installation, TypeScript typecheck, automated tests and production build.
- Rechecked current official university pages surfaced by the 2027/2028 search. Prime University Abuja's 9 December 2026 page confirms a programme list and general minimum UTME 150 / five relevant O'Level credits, but explicitly tells candidates to confirm programme-specific requirements and the 2027/2028 cycle. It does not publish programme-specific IBASS combinations or an aggregate formula. Retain as a prospect only.
- EKSU's 30 October 2026 official announcement confirms NUC approval for six new programmes (Christian Theology, Transport Management, Security and Investment Management, Information and Communication Technology, Industrial Mathematics and Criminology) for commencement from 2027/2028. It does not provide their UTME/O'Level combinations, cut-offs or aggregate formula. Add as a prospect for future programme checks only, not as admission-rule data.
- Re-fetched UNIZIK's official admissions page. It still labels itself 2027/2028 while showing a calendar of February–October 2026 dates. This remains internally inconsistent with JAMB's 2027 UTME registration cycle and is rejected as current-cycle evidence until corrected by a properly dated official notice.
- No newly checked institution supplied the complete evidence required for a 2027/2028 candidate record and reproducible aggregate formula. No D1 records were inserted. Batch 2 remains IN PROGRESS; no deployment or spending occurred.
- Next: continue institution-by-institution official notice and course-level IBASS checks; retain the small starter-catalogue standard and do not seed incomplete prospects.


- Follow-up source refinement: Prime University's official programme pages expose programme-specific O'Level subjects and a stated 150 UTME minimum for several offerings (including Biochemistry, Nursing Science, Computer Science and Business Administration). This improves the discovery evidence beyond the general page, but still does not establish course-level IBASS subject combinations, a 2027/2028-specific confirmation, or any aggregate formula. Updated the research register to preserve this distinction; no programme is approved for D1.
undefined

## 2026-12-24 — Previous-cycle catalogue candidate research

- Owner confirmed they will manually update institution rules through the admin dashboard when the new admission-cycle information is published. The product should use the latest official previous-cycle rules as provisional guidance in the meantime, with the original cycle shown and a clear warning.
- Identified FUSTECH, Epe as the strongest 2026/2027 provisional starter candidate. Its official portal lists 34 programmes with course-level UTME and O'Level requirements. The official portal/guidelines state a 185 UTME minimum, first-choice requirement, five relevant O'Level credits, one sitting/no result combination, and a reproducible 70% UTME + 30% O'Level formula. Grade mapping A1=6, B2=5, B3=4, C4=3, C5=2, C6=1 across five relevant subjects. Sources: https://admissions.fustech.edu.ng/ and https://admissions.fustech.edu.ng/applicant/guidelines.
- FUSTECH programme examples recorded in the research register: Computer Science, Biotechnology and Nursing Science. Each programme's actual subject lists must be entered individually; do not generalise a sample combination to all programmes.
- FUHSI Biochemistry remains a potential 2026/2027 provisional record based on the university's official admission page and reproducible 70/30 formula with its separate A1=8 through C6=3 grade mapping. The owner-captured IBASS panel remains blank/inconclusive, so reconcile the exact Biochemistry row against the institutional source before preparing the record.
- FUMMSA, KWASU and UNILORIN remain unable to support automated aggregate calculations because their previous-cycle source material does not fully specify O'Level scoring transformations. Do not guess missing grade mappings.
- Updated the admission research register. No D1 records inserted. The provisional fallback code path and visible warnings are being tested in CI; deployment and live acceptance remain later batch work.


## 2026-12-24 — FUSTECH draft seed and admin condition support

- Prepared migration `0003_fustech_provisional_drafts.sql` with two 2026/2027 FUSTECH draft programme records: Biotechnology and Nursing Science. Each has source-linked UTME, O'Level and aggregate rules, using the official 70/30 formula and 6-to-1 grade mapping.
- Draft migration leaves institution, programmes and rules unpublished (`is_published=0`). It has been committed to the development branch but not applied to remote D1; candidates cannot see these records. Owner source review and explicit publication remain required.
- Added support in the admin editor and Requirements Checker for additional institution eligibility conditions (e.g. first-choice and CAPS upload), so these requirements are not lost when a draft is edited.
- Added a FUSTECH aggregate regression test using the official grade-point scale. Current CI is validating the latest fixes; do not mark this implementation green until the newest run passes.


## 2026-12-24 — Provisional fallback and FUSTECH draft CI acceptance

- Resolved the temporary Requirements Checker JSX/typecheck regression introduced while adding additional eligibility conditions. The failing intermediate commits were not accepted as complete.
- GitHub Actions Build check run #267 passed on commit `b809fbeed711657e7cb8956804cacd65a66e0a25`: dependency installation, TypeScript typecheck, automated tests and production build all succeeded. The FUSTECH formula regression test and admission-cycle provisional tests are included in the passing suite.
- Documentation CI runs #268 and #269 also passed. Run #270 for the latest implementation-data contract documentation was still in progress at this checkpoint.
- Draft migration `0003_fustech_provisional_drafts.sql` remains committed but unapplied to remote D1. It creates two unpublished 2026/2027 draft programme records only; no candidate-facing records are live. Owner review and explicit publication are still required.
- Branch remains `development`; `main` untouched. No Worker deployment, Access app/secrets, paid service, custom domain or spend occurred.


- Additional prospect check: TASUED's 2026/2027 official screening notice publishes a 160 UTME minimum, first-choice condition, O'Level sitting requirements and point-grading approach, but does not provide complete aggregate weights/grade conversion. Result-slip examples are not sufficient to reverse-engineer the formula. Added TASUED as a requirements research lead only; no automated aggregate record prepared.


## 2026-12-24 — FUSTECH source reconciliation and admin-draft editability fix

- Cross-checked the 2026/2027 FUSTECH source against the university's main domain. The official screening notice dated 7 November 2026 confirms the 185 UTME minimum, first-choice condition, five relevant O'Level credits including English and Mathematics, and a maximum of one sitting: https://fustech.edu.ng/news/20262027-academic-session-online-undergraduate-admission-screening-exercise.
- The official university admissions page currently says admission for the current academic session has not yet commenced: https://fustech.edu.ng/admissions/undergraduate. The previous 2026/2027 merit list was published on 28 November 2026: https://www.fustech.edu.ng/news/fustech-epe-releases-20262027-undergraduate-admission-list. Thus 2026/2027 FUSTECH rules are historical/provisional only; no 2027/2028 opening is asserted.
- The 2026/2027 portal guidelines state the 70% UTME + 30% O'Level scoring method and A1=6, B2=5, B3=4, C4=3, C5=2, C6=1 point scale. A later line says to upload both first and second sitting results, which conflicts with the same page's one-sitting policy and FAQ prohibition on combining results. The university's dated main-site notice and portal's eligibility section both state one sitting. Draft records remain unpublished pending owner review; preserve this source wording caveat in the record notes.
- Found and fixed an admin workflow defect: programme-record GET previously returned only verified-and-published rules, so the newly prepared unpublished starter drafts could not be loaded back into the editor for owner review. Admin retrieval now loads the newest cycle's draft/published rules, while public endpoints continue to require verified and published rules. This is necessary for the owner's planned self-service updates.
- No D1 migration was applied, no Worker deployed, no candidate-facing records published, and no spend occurred.


## 2026-12-24 — FUSTECH starter catalogue expanded

- Expanded the draft-only FUSTECH migration from two to ten programme records: Biotechnology, Nursing Science, Forensic Science, Marine Science, Complementary and Alternative Medicine, Health Information Management, Occupational Therapy, Physiotherapy, Prosthetics and Orthotics, and Public Health.
- Selected only programmes with explicit UTME subject combinations and an exact five-subject O'Level credit list compatible with the current checker. Forensic Science and Marine Science use a supported one-from-Physics/Mathematics UTME alternative group. Programmes requiring O'Level subject alternatives were deliberately excluded rather than flattened into inaccurate fixed lists.
- Every draft uses its own course-specific O'Level subject set and UTME rule, plus the institution's published 70/30 aggregate formula and A1=6 to C6=1 scale. All records remain unpublished and are not yet inserted into remote D1.
- Current FUSTECH 2026/2027 application is closed/previous-cycle only. Draft records must show 2026/2027 provisional guidance, not open application status or 2027/2028 confirmation.


## 2026-12-24 — FUHSI source recheck

- Re-fetched the official FUHSI 2026/2027 admissions page previously used for the Biochemistry aggregate formula; the URL now returns HTTP 404. The current official Biochemistry programme page states a two-sitting O'Level rule and the UTME/O'Level subject requirements, but has no admission-cycle label and no aggregate formula.
- Reclassified FUHSI Biochemistry from a potential provisional starter record to research lead only. Do not seed or calculate from the old search-indexed formula until a reliable official source for that exact session/formula is recovered.


## 2026-12-24 — FUSTECH formula test aligned to production keys

- Updated the FUSTECH aggregate regression test to use the exact O'Level subject keys stored in the draft migration (including the full key "English Language"), rather than shortened test-only labels. This checks the same subject identifiers the candidate-facing calculator will use.
- Migration 0003 currently contains ten unpublished programme drafts, 30 source-linked rule records and 20 aggregate component records. It has not been applied to remote D1.


## 2026-12-24 — Admission-cycle and aggregate empty-state refinements

- Tightened cycle labelling so any cycle other than the expected admission cycle is labelled provisional, including an unexpectedly future-dated cycle. Added a regression test for future-cycle labelling.
- Clarified the aggregate API's unavailable-formula message: it now refers to the programme's latest published admission cycle, rather than implying only a current-cycle formula can be used.
- FUSTECH aggregate regression test now uses exact production subject identifiers, including "English Language".


- Refined the Requirements Checker empty states to explain that missing rule types are not borrowed from another cycle. This avoids implying that a previous-cycle O'Level rule will be mixed into a programme where a newer cycle has only partially published rules.


## 2026-12-24 — Owner data-update guide

- Added `docs/OWNER-DATA-UPDATE-GUIDE.md` and linked it from README. It explains how to add a new academic cycle through the admin dashboard while preserving historical records, using separate official sources per rule type, keeping partial/incomplete data safe, and publishing only evidence-backed rules.
- The guide makes the owner's planned maintenance straightforward: when new institution rules are released, create a new cycle record rather than overwriting the previous session. The public tools automatically select the latest verified/published cycle without mixing rule types.


- Added a migration-integrity test for FUSTECH seed 0003. It checks the ten programme records, 30 source-linked rule rows, 20 formula components, unpublished status, one-sitting/no-combination values and the retained source caveat. This guards the draft seed structure without applying it to remote D1.


## 2026-12-24 — FUSTECH draft migration integrity test accepted

- The first iterations of the new migration-integrity test exposed mismatched test patterns and a missing source-note caveat; these were corrected. No application-code regression was involved.
- GitHub Actions Build check run #301 passed on commit `3a10e950532d6b782274ef2435fc3159d644ec6f`: TypeScript typecheck, all automated tests (including the six FUSTECH migration integrity assertions), and production build succeeded.
- The draft migration now explicitly preserves the one-sitting wording conflict in its source note. Ten FUSTECH programme records, 30 rule rows and 20 formula components remain unpublished and unapplied to remote D1.


## 2026-12-24 — Admin source-caveat preservation

- Added a dedicated optional “Source notes / caveats” field to the programme data editor. When editing a programme, existing source notes are loaded into the field and saved again through both the create and update API payloads.
- This protects important evidence context such as conflicting sitting-policy wording, source scope limits and unresolved interpretation details from being lost during routine owner edits. The Worker admin create/update handlers already persist the source `notes` field.
- This supports the owner's plan to maintain the catalogue through the admin dashboard when new admission-cycle information is released. It does not change public publication rules or automatically publish drafts.


## 2026-12-24 — FUHSI indexed source clarification

- A fresh search-index lookup surfaced the official FUHSI Biochemistry programme page with a 14 December 2026 last-reviewed marker. It specifies UTME English, Physics, Chemistry and Biology; five O'Level credits in English, Mathematics, Physics, Chemistry and Biology; and up to two sittings.
- The official 2026/2027 admissions page remains present in search index with the 70/30 UTME/O'Level formula and A1=8 through C6=3 mapping, but the earlier direct fetch of that admission URL returned 404. The programme page does not itself state an admission cycle or confirm that the formula carries into 2027/2028.
- Kept FUHSI out of the draft migration. The research register records this evidence distinction; no formula or cycle is inferred from an indexed result alone.

 
## 2026-12-24 — FUSTECH live-state and FUMMSA source recheck

- Rechecked the FUSTECH undergraduate portal. It now explicitly reports applications closed for new applicants and no active 2026/2027 session; the 2026/2027 programme requirements page remains available. This reinforces that the ten FUSTECH records are historical/provisional guidance only and must not imply an open application or active 2027/2028 session.
- Rechecked FUMMSA's official 2026/2027 criteria, screening notice and approved cut-off table. The institution states a 200 UTME minimum, first-choice status, age condition, five core O'Level subjects, WAEC/NECO only, programme-group sitting limits, and a 50/50 UTME/O'Level aggregate. It does not publish the O'Level grade conversion/scoring transformation or full programme-level UTME combinations in the retrieved criteria. FUMMSA therefore remains a research lead; no aggregate calculator record is prepared.
- Confirmed GitHub Actions runs #306 and #307 passed, including the admin source-caveat editor change and subsequent documentation commits. Latest checked development HEAD before this update: b6fc4cfcc81bfa13f0c6280d64daf3e96594feb6.
- No D1 migration applied, no deployment, no candidate-facing data published, no spend, and no merge to main.


## 2026-12-24 — FUTMINNA UTME-only starter drafts

- Reviewed the official FUTMINNA 2026/2027 admissions portal and separate screening notice. The portal provides programme-specific UTME core subjects, option subjects and departmental cut-offs; the notice confirms first-choice eligibility and a general minimum of 150 subject to higher course cut-offs.
- Prepared migration 0004 with ten unpublished 2026/2027 UTME-only programme drafts: Nursing Science, Medicine and Surgery, Computer Science, Microbiology, Biochemistry, Doctor of Pharmacy, Computer Engineering, Civil Engineering, Architecture and Software Engineering.
- UTME core subjects and option groups are stored separately in the supported rule format. Course-specific minimum scores are included from the portal's cut-off table.
- Deliberately omitted O'Level rules: the portal's Core/Options subject-pool presentation does not clearly establish the number of required credits and compulsory/alternative logic for every selected programme. Also omitted aggregate rules because no formula or grade conversion is published in the reviewed sources.
- Added migration integrity tests covering programme/rule counts, unpublished state, source caveats, exact cut-off values, and the absence of fabricated O'Level/aggregate rules.
- Migration 0004 and its test are committed on development; not applied to remote D1. Await GitHub Actions validation before treating the draft seed as accepted.
- Source references: https://eportal.futminna.edu.ng/ePortal_V2/utme/index.php ; https://futminna.edu.ng/2026-2027-pre-admission-screening-exercise-2026-utme-de/ ; https://futminna.edu.ng/apply-to-futminna/.
- No deployment, candidate-facing publication, spend or merge to main.


- GitHub Actions Build check run #311 passed on the commit containing migration 0004 and its integrity test (8690e0a50860d1791e0800a8ea9066da7f22a96e): TypeScript typecheck, complete automated test suite, and production build all succeeded. The draft migration remains unapplied to remote D1.


## 2026-12-24 — UNIJOS source-quality recheck and CI closeout

- Rechecked the official UNIJOS 2026/2027 screening notice dated 10 July 2026 and its linked screening PDF. They state first-choice eligibility, a general UTME minimum of 180 subject to programme thresholds, and a July–September 2026 registration window.
- The departmental cut-off table contains an internal cycle-label conflict: the 2026/2027 screening notice is dated for the 2026 UTME exercise, but the cut-off table heading says “UTME 2025/2026 admission”. The notice also supplies no reproducible aggregate formula or complete programme-level UTME subject combinations.
- Decision: UNIJOS remains a research lead only. Do not publish the thresholds as unqualified 2026/2027 rules or create calculator entries until the cycle-label conflict is clarified and course-level IBASS/official formula evidence is complete.
- Research register now records the discrepancy and corrects the previous-cycle fallback instruction: where the current cycle is unpublished, use the latest officially published previous-cycle guidance provisionally when supported, clearly cycle-labelled and caveated; never fabricate missing mechanics or mix cycles.
- GitHub Actions documentation runs #315 and #316 both completed successfully on commits `b0673cc58587f81ad6571882b78608f6935b17ca` and `b41f5af65f995a0edf27ae974aea4bd8c8c887e2`.
- No remote D1 migration, deployment, candidate-facing publication, spend or merge to `main`.


## 2026-12-24 — JAMB general O'Level baseline identified

- Reviewed JAMB's official 2026 Training Manual. Its general 100-level degree baseline is five O'Level credits in English and other relevant subjects within no more than two sittings; Mathematics is mandatory for Science/Technology and Social Science programmes.
- Recorded this only as a possible general-guidance baseline for the Requirements Checker, not as a substitute for course-level IBASS or institution-specific requirements. It cannot supply missing programme subjects, override stricter sitting/grade conditions, or be presented as a 2027/2028 institution rule.
- Research register updated with the source and restrictions. No application code or catalogue records changed.


## 2026-12-24 — UNILORIN and KWASU formula-completeness review

- Rechecked the official UNILORIN 2026/2027 pre-admission notice. It confirms UTME/A'Level 50%, Post-UTME 30%, and five relevant O'Level grades 20%, but does not publish the O'Level grade conversion or scoring transformation. The 2025/2026 official notice repeats the same weights but still does not supply the missing mechanics.
- Decision: no complete UNILORIN aggregate calculator. Do not silently show a score out of 80 as a final aggregate; any partial-component estimator would require an explicit product decision and a clear “not the final aggregate” warning.
- Rechecked the official KWASU 2026/2027 Registrar's notice and undergraduate information page. They confirm UTME/DE 70%, five relevant O'Level grades 30%, five credits at up to two sittings (MBBS one sitting), but neither provides the grade conversion/transformation needed to calculate the O'Level component.
- Decision: no complete KWASU aggregate calculator until official grade mapping and programme-specific scored subjects are verified. Both institutions remain previous-cycle research leads; no rule rows or catalogue migration created.
- Reconfirmed UNIJOS's 2026/2027 notice versus its “UTME 2025/2026 admission” cut-off table heading discrepancy. It remains excluded pending official clarification.
- Research register updated with source links, evidence gaps and explicit non-publication decisions. No application code or database changes.


## 2026-12-24 — FUNAAB and FUOYE prospect assessment

- FUNAAB's official 2026/2027 admission portal and 2026 programme-requirements PDF provide useful programme-level eligibility/subject evidence. Its official Help Desk still hosts a detailed 50:50 UTME/O'Level composite formula, including grade points and transformations, but the article is approximately nine years old and the current 2026/2027 admission portal does not confirm that it remains in force.
- Decision: retain FUNAAB as a strong requirements-data prospect; do not reuse the legacy formula as a 2026/2027 provisional aggregate without current-cycle institutional confirmation.
- FUOYE's official 2026/2027 portal publishes programme-level UTME/O'Level core and optional subject pools and programme minimum scores. The retrieved official material does not establish the widely circulated 60/30/10 scoring method or grade conversion; those details were found only in secondary guides.
- Decision: retain FUOYE as a requirements-data prospect, not an aggregate-calculator candidate. Do not import secondary formula claims. Resolve O'Level optional-subject logic and complete course-level IBASS checks before publication.
- Research register updated with official URLs, cycle caveats and explicit decisions. No catalogue migration or application/database change made.


## 2026-12-24 — FUNAAB requirements draft preparation and CI runner anomaly

- Rechecked the official FUNAAB 2026/2027 admission landing page, UTME candidate information page and programme-requirements PDF. The current admission pages provide course-level UTME combinations and a general O'Level baseline for several programme groups.
- Prepared migration `0005_funaab_utme_drafts.sql` with ten programme records and ten source-linked 2026/2027 UTME rules: Biochemistry, Microbiology, Computer Science, Cyber Security, Data Science, Civil Engineering, Mechanical Engineering, Veterinary Medicine, Public Health and Chemistry.
- All ten programme and rule records are explicitly unpublished. The drafts include only subject combinations supported by the official programme PDF; no programme minimum UTME scores or faculty labels were guessed.
- Deliberately omitted O'Level rule rows: although the official information page states a five-credit baseline and up to two sittings for the relevant programme groups, the complete examination-body/combined-result details required by the current rule schema were not established. Deliberately omitted aggregate rules: the detailed 50:50 Help Desk formula is approximately nine years old and is not confirmed by the current 2026/2027 admission portal or a current-cycle official notice.
- Added `tests/funaab-draft-migration.test.mjs` to check the ten source-linked unpublished drafts, expected subject combinations and absence of unsupported O'Level/aggregate rows.
- Updated `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` with the fresh source set, exact draft scope and exclusions.
- GitHub Actions run #327's failed-job rerun completed with failure and no reported steps; run #328 also failed with no steps. The returned job records have no runner assignment/step data, and the log download returns not found. This establishes only that these attempts failed before producing workflow-step evidence; the underlying cause is not known. Do not count these attempts as code/test/build failures or as passes.
- Earlier run #311 remains a confirmed pass on its exact FUTMINNA code/test commit, but the new FUNAAB migration/test and subsequent documentation commits still require a successful CI run on the latest branch head.
- No migration has been applied to remote D1. No catalogue data has been published. No Worker deployment, Access configuration, spend or merge to `main`.
- Next: complete the release checklist/handoff update, inspect the latest Actions attempt after the final docs commit, and continue source-backed requirements research without adding unsupported formula/O'Level data.


### CI follow-up — latest FUNAAB draft head

- Checked Build check runs #329–#334 for the migration, integrity test and documentation commits. All six completed with failure before any workflow step was reported; job records contain no step list/log URL, and the job-log endpoint has no downloadable log blob.
- Run #334 is associated with the latest checklist commit `b9f6a5cb174591c737d7c97c4aabcdfa27cf94a1`. Its job record is also a pre-step failure, not a reported TypeScript, test or build error.
- This repeated pattern suggests a GitHub Actions execution/runner-stage problem, but the available evidence does not identify its cause. No root cause is asserted. Do not repeatedly rerun the same failed attempts.
- The earlier confirmed run #311 still validates only the exact earlier FUTMINNA commit; it does not validate migration 0005 or the latest branch head.


## 2026-12-24 — FUOYE official portal review and conservative draft preparation

- Rechecked FUOYE's official 2026/2027 screening portal. It explicitly marks the UTME application portal closed and provides programme-level cut-offs plus UTME/O'Level core and option pools.
- The portal does not consistently state how many subjects must be selected from broad option pools. The O'Level option-count logic is similarly ambiguous for the current checker; no fixed five-credit interpretation was invented from the table.
- Prepared migration `0006_fuoye_utme_drafts.sql` with only three programmes whose UTME table has three explicit core subjects and no options: Geophysics, Mathematics and Physics. Each has the published 2026/2027 cut-off of 150, a source-linked UTME rule, compulsory Use of English, and unpublished status.
- No FUOYE O'Level or aggregate rules were created. The official portal does not establish the full optional-credit logic or a complete aggregate formula/grade conversion. The portal's 2026/2027 UTME exercise is closed; these are previous-cycle provisional drafts, not a current open application.
- Added `tests/fuoye-draft-migration.test.mjs` for the three records, source/cycle linkage, cut-offs, subject combinations, unpublished status and explicit absence of unsupported rules.
- Updated `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` with the official portal findings and exclusions.
- Migration 0006 is draft-only and has not been applied to remote D1. No candidate-facing publication, Worker deployment, spend or merge to `main`.


### FUOYE CI follow-up

- Build check runs #337–#340 were triggered by the FUOYE migration, its test and follow-on documentation commits. Runs #337–#339 failed immediately; run #340 briefly queued and then also completed as failure.
- The latest inspected job for run #340 again reported no steps and no downloadable logs. This continues the same pre-step execution/runner-stage failure pattern; no code-level failure or root cause can be established from the available evidence.
- The FUNAAB and FUOYE migrations/tests therefore remain unvalidated by CI on their own commits. Do not apply either migration to remote D1 or publish any of their rows.


## 2026-12-24 — FUTA official screening notice review

- Reviewed FUTA's official Registrar's 2026/2027 screening extension notice: https://portal.futa.edu.ng/home/news/1399.
- It confirms first-choice status, a university-wide UTME screening eligibility minimum of 180, five O'Level credits including English and Mathematics at no more than two sittings, WAEC/NECO/NABTEB or equivalent, and an expired registration deadline of 31 July 2026. The notice says MBBS admission was reinstated for that cycle.
- The notice does not provide course-specific UTME combinations, the remaining three O'Level subjects for each programme, or a complete aggregate formula. The 180 figure is a screening eligibility floor, not a departmental admission cut-off or admission guarantee.
- Decision: no FUTA migration or programme rule rows created. Keep as a research lead until current IBASS and course-specific official evidence are obtained. Do not infer programme subjects or aggregate mechanics.
- Research register updated. No D1 changes, deployment, publication, spend or merge to `main`.


### Batch 2 handoff snapshot — 24 December 2026

- Draft migrations prepared: `0005_funaab_utme_drafts.sql` (10 programmes / 10 UTME rules) and `0006_fuoye_utme_drafts.sql` (3 programmes / 3 UTME rules). Integrity tests were added for both.
- Both migrations deliberately omit unsupported O'Level and aggregate rules. All inserted institution/programme/rule rows are unpublished. Neither migration has been applied to remote D1.
- FUNAAB and FUOYE findings, exclusions and follow-up requirements are in `docs/ADMISSION-DATA-RESEARCH-REGISTER.md`; the consolidated release checklist has matching checkpoints.
- FUTA's 2026/2027 notice is recorded as a research lead only; no FUTA catalogue records were created from a general screening notice.
- Latest checklist commit: `babb32d28af7e26c221bac10c07d56adce3a5af5`. No Actions run was returned for that documentation commit at the time of this check. The most recent observed workflow attempts (#337–#340) failed before any workflow steps and have no downloadable logs; cause remains unknown.
- Earlier confirmed run #311 passed on its exact FUTMINNA test commit only. Do not describe the new FUNAAB/FUOYE migrations or latest branch head as CI-validated.
- Still on `development`; `main` unchanged. No deployment, Access app/secrets, spend or candidate-facing publication.


## 2026-12-26 — 2027/2028 cycle verification and CI runner follow-up

- Rechecked the official JAMB 2027 UTME application notice and activity schedule. JAMB explicitly identifies the 2027 UTME as serving the 2027/2028 admission session; the official schedule gives ePIN sales (3 Dec 2026–15 Jan 2027), registration (7 Dec 2026–17 Jan 2027), mock UTME (20 Feb 2027) and UTME (15–25 Mar 2027).
- Reviewed JAMB's 2026 bi-annual report: institutions were directed to update the 2027 UTME brochure requirements through IBASS, with amendment/addition requests due before 31 Oct 2026; published requirements become binding. The report says collation of the 2027 brochure had commenced.
- Reviewed JAMB Bulletin dated 16 Nov 2026: JAMB reported that 50% of universities had not updated IBASS at that point and extended the update window to 27 Nov 2026. This is only a dated snapshot; no evidence was found in this source set confirming the final completion rate after the extension.
- Decision: 2027/2028 is the target data cycle for 2027 UTME candidates, but do not assume institution-level IBASS completeness. Continue course-specific verification and keep the candidate-facing session selector removed. Preserve exact cycle/source metadata internally and label any previous-cycle fallback as provisional.
- Rechecked GitHub Actions for the latest recorded checklist head babb32d28af7e26c221bac10c07d56adce3a5af5: Build check run #346 completed with failure; its only job record reports steps=null and no logs URL. This is another pre-step/runner-stage failure, not evidence of a source-code, test or build failure. No root cause is established; do not blindly rerun the same run.
- Research register and release checklist updated with the JAMB-wide 2027/2028 evidence and the remaining course-level verification gates. No application code, D1 records, migrations, deployment, Access policies, paid services or main branch changes were made.
- Next: investigate the Actions workflow/runner configuration and obtain a useful diagnostic run; in parallel, carry out exact 2027/2028 IBASS checks for a small institution/programme shortlist. Do not import or publish any draft catalogue rows until the source and CI gates are satisfied.


### GitHub Actions diagnostic inspection — 26 December 2026

- Inspected .github/workflows/build.yml on development. It uses the standard ubuntu-latest hosted runner, checkout@v4, setup-node@v4 with Node 22, then npm install, typecheck, tests and production build. No custom runner labels, container image or unusual workflow-level environment configuration are present.
- Rechecked run #346's job steps: GitHub returned an empty step list. Downloading the job log returned BlobNotFound. Therefore the failure remains upstream of the first workflow step, and the available repository workflow file does not expose a cause.
- The documentation commit that updated the research register, development log and release checklist did not have an associated push workflow run when checked. No claim of fresh CI validation is made.
- Next diagnostic: inspect repository Actions settings/hosted-runner availability and workflow run metadata through the GitHub account UI/API; if the linked integration cannot expose those settings or diagnostics, owner attention may be required. Do not change build commands or downgrade Node without evidence.


## 2026-12-26 — CI failure root cause isolated and test expectations corrected

- Corrected the earlier runner-stage diagnosis after retrieving the complete details for Build check run #351 (job 160369456220). The runner, checkout, Node setup, npm install and TypeScript typecheck all succeeded. The failure occurred in `npm test`; the production build was skipped because the test step failed.
- The test summary was 47 tests total, 45 passed and 2 failed. Both failures were stale textual assertions in the FUNAAB and FUOYE draft-migration tests: they expected older caveat wording, while the migrations already contain updated and more specific source caveats. No runtime logic or data rule failure was reported by those two tests.
- Updated only `tests/funaab-draft-migration.test.mjs` and `tests/fuoye-draft-migration.test.mjs` so assertions match the exact caveats already present in migrations 0005 and 0006. The tests continue to assert that no unsupported O'Level or aggregate rules are encoded; this is not a weakening of validation.
- GitHub Actions runs #352 and #353 were queued for the two sequential test-file commits at the time of this log update. Await their completion before claiming the fix is green; inspect the latest run and full job logs.
- Independently rechecked repository metadata: GitHub currently reports `private: false` / visibility `public`. The original project setup intended a private repository. This is an owner-controlled security setting; no visibility change was made through this session. The repository owner should change it back to private in GitHub Settings → General → Danger Zone → Change repository visibility. Recheck visibility after the owner action.
- The `development` branch head is `13ea38d477f6f3dfc7ab81c8e265509020db5e37`. No deployment, remote D1 migration, publication of draft rows, or changes to `main` were made.
- Next: confirm the latest Actions run after both test edits; if green, inspect and run the full build step. Then resume course-by-course 2027/2028 IBASS verification. Treat all prior-cycle institution drafts as unpublished provisional guidance until current-cycle evidence is verified.


## 2026-12-26 — CI assertion whitespace correction

- The first test wording update still failed because the caveat sentences are line-wrapped across adjacent SQL comment lines; the initial regular expressions expected the phrase on one line. Run #353 confirmed this precisely: the same two tests failed only on those regex matches, while 45/47 tests still passed.
- Corrected both assertions to allow whitespace/newline between the wrapped comment fragments. FUNAAB now checks `O'Level sitting/body\s+details are not encoded here`; FUOYE checks `O'Level option-count logic and the\s+aggregate formula are not inferred`. The assertions still require the exact safety caveats and continue to reject encoded O'Level/aggregate rule rows.
- Final test-file commits are `43592e9ad424b9fe2ea198214ec008a6af13fb72` and `2a98fc964fe634c1f25e19813658e24e90130ed8`. Their new Actions runs are still pending/in progress at the time of this entry. Do not mark CI green until a run on the final branch head completes all steps successfully, including `npm run build`.
- The repository visibility finding remains unresolved: GitHub reports the repository as public. Owner must restore private visibility; no settings mutation was attempted.


## 2026-12-26 — Final adjustment to source-caveat tests

- Run #358 confirmed the earlier whitespace regex still did not account for SQL comment prefixes (`--`) on the wrapped second line. The two test failures remained limited to the same caveat assertions; typecheck passed and 45/47 tests passed.
- Simplified the checks to assert the two required caveat fragments independently rather than assuming comment-line formatting: FUNAAB checks for both `O'Level sitting/body` and `details are not encoded here`; FUOYE checks for both `O'Level option-count logic` and `aggregate formula are not inferred`. Existing negative assertions against O'Level/aggregate rule rows remain.
- Updated tests are committed at `3a38db75ffcaf6b138de46ddc7e2439ff2c7123c` and `418a8e8a8a6e98d7a626f56d7d153a1cb4418730`. Await the final Actions run on the current development head before reporting success.


## 2026-12-26 — CI fully green on documented development head

- Verified GitHub Actions Build check run #362 for commit `922ddecf2556f8d700a9bd758d4edb981f0e9f1a`: job completed successfully and every reported step passed — checkout, Node setup, `npm install`, `npm run typecheck`, `npm test`, and `npm run build`.
- The final FUNAAB and FUOYE migration-test assertions now pass. The repeated failures in runs #352–#360 were stale SQL-comment text expectations; the final independent-fragment assertions resolved them without removing the negative checks against unsupported O'Level or aggregate rule rows.
- The repository is intentionally public by owner decision so the project can continue while the owner's GitHub Actions allowance is exhausted. Do not recommend changing visibility to private as a corrective action. Public visibility is an accepted project setting for now; avoid committing secrets or private candidate data.
- No deployment, remote D1 migration, publication of draft catalogue records, or changes to `main` were made.
- Next: continue current-cycle programme-level IBASS verification. The public JAMB eligibility checker is interactive; static retrieval exposes its input fields but not its result dataset. Record only exact results that can be observed and corroborated. Keep all previous-cycle starter drafts unpublished/provisional.


## 2026-12-26 — JAMB subject-combination engine report reviewed

- Reviewed JAMB Bulletin Vol. 4 No. 114 dated 14 December 2026. Its Education in the Media section reproduces a Punch report dated 6 December describing an enhanced JAMB 2027 UTME subject-combination engine that considers candidate institution/course choices and applicable requirements across first, second and third choices.
- Evidence qualification: the bulletin reproduces press coverage; it is not a technical specification or direct public API announcement. No public integration contract was found. The live JAMB IBASS checker remains the directly observable official eligibility workflow.
- Product decision: preserve an institution/course-aware, source-backed Subject Combination Checker. Do not claim integration with JAMB's engine or depend on an undocumented endpoint. Revisit only if JAMB publishes an official interface or detailed operational guidance.
- Updated the README to reflect the owner's intentional public-repository decision; the repo visibility is not a blocker and must not be changed back to private as a supposed CI fix.


## 2026-12-26 — Official IBASS cross-check link added to Requirements Checker

- Added a direct link from each selected programme's Requirements Checker view to JAMB's official live IBASS eligibility checker: https://eligibility.jamb.gov.ng/.
- The guidance tells candidates to repeat their institution, programme and subject selections in JAMB's checker before finalising registration choices. It explicitly states that JAMB opens separately and no candidate selections are transferred from JAMB Match Hub.
- Added `tests/ibass-guidance-link.test.mjs` to guard the official destination, accessible link wording and no-data-transfer disclosure.
- This is a safe cross-check link, not an integration with JAMB's reported subject-combination engine and not a substitute for course-level source verification in the Hub catalogue.
- Verified GitHub Actions run #370 on code commit `38b58cc2f0b711eb8d22766a5579b2f8073538ba`: install, TypeScript typecheck, all tests (including the new IBASS link regression test) and production build all passed. No deployment or database migration was performed.


## 2026-12-26 — Repository visibility documentation correction

- Corrected the remaining forward-looking roadmap, technology-plan and release-checklist references that still described the repository as private. The owner intentionally made it public while the GitHub Actions allowance is exhausted.
- Earlier development-log entries that record the initial mistaken assumption are retained as historical audit notes; the later correction supersedes them. Do not ask the owner to restore private visibility.


## 2026-12-26 — Local date defaults and first current-cycle JAMB notice

- Fixed date-input defaults in the admission-notice editor and programme/source editor. They now use the browser's local calendar date instead of slicing a UTC ISO timestamp, which could prefill the previous day for Nigerian users during the first hour after local midnight.
- Added `src/lib/local-date.ts` and tests for local date formatting and zero-padding.
- Added migration `0007_jamb_2027_utme_notice.sql` to seed the official JAMB 2027 UTME announcement for the 2027/2028 cycle in Admission Updates. The notice records ePIN vending (3 Dec 2026–15 Jan 2027), candidate registration (7 Dec 2026–17 Jan 2027), UTME (15–25 Mar 2027), mock (20 Feb 2027), and the general age threshold with JAMB's exceptional underage process. Source: https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf
- Added a migration regression test. The seed is source-backed and has a deadline of 17 January 2027 so the existing public-feed query automatically hides it after the registration close unless an administrator rechecks and updates the notice.
- Migration 0007 is committed to the development branch only. It has NOT been applied to remote D1 and has NOT been deployed.
- The previous IBASS link code commit passed Actions run #370. The latest branch now includes additional date and migration changes; wait for the latest full workflow run before considering this batch validated.


## 2026-12-26 — JAMB notice test assertion correction

- The first CI run containing the new JAMB notice migration reached the test suite and exposed one test-only mismatch: the test expected the UTME end date in ISO format, while the candidate-facing summary correctly records the official date range as “15–25 March 2027”.
- Updated the regression test to assert the actual human-readable date range. The migration content itself was correct; no source fact or candidate-facing date was changed.
- Earlier typecheck failures occurred on intermediate commits that updated component imports before the shared local-date module was present in that commit snapshot. The later migration run confirmed typecheck passed with the helper present.
- Await the newest full run for the current branch head before treating the batch as complete.


## 2026-12-26 — FUSTECH status recheck and CI efficiency

- Rechecked FUSTECH's official undergraduate portal and admissions page. The screening portal currently says there is no active 2026/2027 session; the university page says admission has not yet commenced for the current academic session. The detailed screening notice located remains 2026/2027. Kept all FUSTECH formula/cut-off records historical/provisional and did not infer a 2027/2028 rule.
- Updated the Build check workflow with branch-level concurrency and `cancel-in-progress: true`, so newer pushes supersede stale validation runs rather than keeping a queue of obsolete builds. This is an efficiency improvement; the current head still requires its own successful run.
- JAMB 2027/2028 official registration and age guidance is now seeded in migration 0007 for the Admission Updates feed, pending controlled deployment only.


## 2026-12-26 — CI green after JAMB notice/date fixes; public repo check

- GitHub Actions run #392 passed the complete pipeline on commit `271acee15abbe7f38e3822633f38b2985e466678`: install, typecheck, all tests (including the corrected JAMB notice migration assertion) and production build.
- Run #394 also passed the complete pipeline on commit `16f7f76422b8417b495145a644c9318aad1eff14`, including the branch-level concurrency workflow change. Latest documentation-only commits follow this validated code/workflow state; they do not alter application code.
- Added branch-level concurrency to cancel stale branch validation runs when a newer commit arrives.
- Searched the public repository for common private-key, GitHub-token and API-secret patterns; no matches were returned. This is a pattern-based check, not a guarantee that every possible secret is absent. Keep all real credentials in platform environment settings.
- Verified migration 0007's INSERT against a SQLite table matching the `admission_updates` schema; it inserted one current, published 2027/2028 notice with the expected 17 January 2027 deadline. This was a local in-memory validation only; remote D1 remains untouched.


## 2026-12-26 — Requirements Checker product-boundary correction

- Removed the candidate-facing link that sent users from JAMB Match Hub to JAMB's external IBASS eligibility checker. The Requirements Checker must deliver its own subject-combination and O'Level checks; sending candidates elsewhere undermined the purpose of the product.
- IBASS remains an internal official research/reference source for verifying programme rules. It is not a candidate-facing handoff or a claimed integration.
- Replaced the previous link-presence test with a regression test that prevents the external IBASS handoff from returning and confirms the in-site checks and unavailable-data state remain present.
- No admission rules were inferred, no candidate data was transferred, and no D1 records were changed.
- Full CI on the final commit in this correction batch is required before marking the change validated.



## 2026-12-26 — Batch 2 institution evidence review and FUSTECH data-safety correction

- Rechecked FUSTECH's official 2026/2027 screening guidelines and its programme requirements checker. The guideline confirms minimum UTME 185, first-choice requirement, five relevant O'Level credits including English and Mathematics, WAEC/NECO/NABTEB, maximum one sitting, no combination, and a 70/30 UTME/O'Level screening structure with A1–C6 points.
- Corrected the previous interpretation of the CAPS upload reminder: uploading both sitting-result documents to CAPS does not override the explicit one-sitting admission rule; the same page's FAQ says the results cannot be combined.
- The programme-specific checker is interactive and its static page output does not expose each selected programme's full O'Level subject list. The existing generic five-subject mapping therefore cannot safely support every programme's O'Level check or aggregate calculation.
- Updated the FUSTECH draft migration: retained ten 2026/2027 UTME drafts, but set all ten O'Level and all ten dependent aggregate rules to unverified. All records remain unpublished. This prevents the candidate tools from consuming unsupported course-specific O'Level subject assumptions.
- Updated the FUSTECH migration tests to enforce the verification boundary and the correct distinction between uploading result documents and combining results.
- Cross-checked FUTMINNA's official undated programme page and newly approved-programme table. They are useful research leads, but no 2027/2028 cycle label or complete current formula was established; no draft rows were relabelled or added.
- Cross-checked FUNAAB's official 2026/2027 programme PDF and UTME page. Merged course rows and special conditions require careful transcription; the existing UTME-only draft decision remains. A roughly nine-year-old FUNAAB helpdesk article describes 50/50 scoring, but is not accepted as a current formula.
- Checked Prime University's official general requirements and December 2026 programme overview. Its current application portal still labels the session “2026 Session” with a 31 December deadline, so it remains a prospect only rather than a 2027/2028 seed.
- Recorded all findings and decisions in the Admission Data Research Register. No current-cycle programme rule is approved for publication by this pass. No remote D1 migration, candidate data import or deployment was performed.
- Full CI for the final Batch 2 correction commit is required before validation.


### 26 December 2026 — Batch 2 follow-up: CI diagnosis and FUOYE evidence

- Checked the latest Actions run against the exact `development` branch head. Run #414 failed in the FUSTECH migration test after 52/53 tests passed; typecheck passed and build was skipped because tests failed.
- Root cause was a test-only wording mismatch: the migration source note says `Previous-cycle guidance only`, while the assertion expected `Provisional previous-cycle guidance only`. Corrected the assertion to match the source note's actual wording; no admission data was changed by this fix.
- Added a fresh official FUOYE 2026/2027 minimum-score source review to the admission research register. The programme thresholds vary materially, so this table must not be flattened into a single institution-wide cut-off or reused as 2027/2028 data.
- Reconfirmed that FUTMINNA and FUNAAB source pages found in this pass are previous-cycle or cycle-ambiguous; no current-cycle catalogue records were promoted.
- Next: verify the new branch-head CI run, then continue checking source coverage and migration/test consistency. No remote D1 migration or deployment.


### 26 December 2026 — FUOYE programme evidence expanded

- Located and reviewed FUOYE's official university-hosted 2026/2027 admission requirements PDF, which contains programme-level cut-offs and UTME/O'Level core and option subject pools.
- Expanded `migrations/0006_fuoye_utme_drafts.sql` from 3 to 13 programme-level UTME-only drafts. Added ten clear no-option three-subject combinations (including Medicine, Nursing, Medical Laboratory Science, Pharmacy, Computer Science and selected engineering/science programmes). All remain 2026/2027, source-linked, verified as historical evidence, and unpublished.
- Deliberately did not add O'Level or aggregate rules: the PDF's optional O'Level subject pools do not by themselves settle option counts/sittings, and no reproducible aggregate formula was found.
- Expanded the FUOYE migration test to assert 13 programme rows, source linkage, historical dates, selected programme thresholds and the absence of fabricated O'Level/aggregate rows.
- CI must be checked on the latest branch head after these changes; no migration has been applied to remote D1 and no deployment has occurred.


### 26 December 2026 — FUOYE portal cross-check

- Cross-checked the official 2026/2027 FUOYE screening portal and application guide after expanding the programme-level UTME drafts.
- Confirmed the portal states English Language and Mathematics are compulsory O'Level requirements across programmes; the candidate workflow exposes first- and second-sitting fields, supporting up to two sittings for that cycle.
- Kept all FUOYE O'Level rules unencoded because programme-specific optional-subject counts remain unclear in the static source view. No aggregate formula was found. No current-cycle 2027/2028 claim was made.


### 26 December 2026 — FUOYE subject-pool semantics audit

- Re-inspected the official 2026/2027 FUOYE portal table, university-hosted admission requirements PDF and programme minimum-score announcement.
- Confirmed English Language and Mathematics as universal O'Level requirements; the portal distinguishes programme-level O'Level core subjects from optional subject pools.
- Clarified the data-model boundary: an optional pool does not mean every listed subject is required. The source does not consistently state the number of optional credits needed, so no guessed O'Level alternatives/count or aggregate rule was added.
- Kept all 13 FUOYE UTME drafts cycle-labelled 2026/2027 and unpublished. These are historical research records, not current-cycle advice.
- Exact-head Actions run #428 passed installation, typecheck, automated tests and production build before this documentation checkpoint. No application code, remote D1 data or deployment was changed in this pass.


### 26 December 2026 — UTME validator/schema alignment

- Found a mismatch between the candidate UI and server-side UTME rule validator: the candidate form supplies Use of English globally and asks for the remaining three UTME subjects, while the validator previously required English to be repeated inside every institution rule and counted four subject slots there.
- Updated `isValidUtmeRule` so an institution rule may list either the three additional subjects or all four subjects; Use of English remains compulsory in the candidate input, and only three additional subject slots are available for required/alternative subjects.
- Added regression coverage for three-subject rules without a duplicated English entry and rejection of four additional subjects. This makes the existing FUOYE 2026/2027 UTME-only draft schema compatible with the supported checker model without changing its source claims or publication status.
- No admission data was published, and no remote D1 migration or deployment was performed. CI must pass on the exact resulting branch head before this change is treated as verified.


### FUOYE validator integration regression — 26 December 2026

- Added a migration-level regression test that parses all 13 FUOYE UTME rule rows and passes each through the production `isValidUtmeRule` validator. This protects the migration/schema alignment from regressing independently of the lower-level unit tests.
- Exact-head CI is pending; no deployment or remote migration.


### FUSTECH current-session source conflict — 26 December 2026

- Cross-checked the official university undergraduate admissions landing page against its separate applicant screening portal.
- The university landing page says admission has not yet commenced for the current academic session, while the applicant portal still exposes 2026/2027 screening guidelines. These pages do not establish a current 2027/2028 admission rule set.
- Kept all FUSTECH 2026/2027 rows historical, unpublished drafts. No cycle refresh or publication based on the portal alone.


### UTME migration-to-validator audit and optional minimum-score support — 26 December 2026

- Verified exact-head GitHub Actions run #441 on commit `377679d6b4984530be2eb253faebb305b2fccc41`: checkout, Node setup, `npm install`, TypeScript typecheck, all tests and production build completed successfully.
- Audited all 43 existing UTME rule rows across the FUSTECH, FUTMINNA, FUNAAB and FUOYE starter migrations against the production `isValidUtmeRule` validator. FUSTECH (10), FUTMINNA (10) and FUOYE (13) passed. All ten FUNAAB rows failed only because the validator required a minimum UTME score that the official source-backed records do not contain.
- Confirmed the product boundary: a subject-combination rule can be valid even when the institution has not published a minimum score. The admin editor and Worker validator now accept a missing minimum score, while still rejecting an invalid score when one is supplied.
- Preserved Finder safety: the Admission Finder continues to exclude any rule without a numeric published minimum score, because it cannot honestly apply a score threshold that the institution has not supplied. The Requirements Checker can still use a separately verified subject-combination rule once it is published.
- Added unit coverage for scoreless subject rules and invalid supplied scores, plus a migration-level regression that validates all 43 UTME draft rows, checks their verified/unpublished state, and protects the Finder's missing-score exclusion.
- All 43 programme rule records remain unpublished historical drafts. No current-cycle claim was added, no remote D1 migration was applied, and no deployment occurred. Validate the latest branch head with full CI before treating this correction as complete.


- Follow-up UX safeguard: the Requirements Checker now explicitly says when the source does not state a minimum UTME score, and clarifies that the subject-combination check does not establish a score threshold. This prevents a verified subject combination from being mistaken for a complete score-eligibility rule. Added a regression assertion for that disclosure.


### Shanahan University 2027/2028 discovery check — 26 December 2026

- Reviewed Shanahan University's official admissions overview, undergraduate programme list and entry-requirements table. The admissions overview explicitly identifies the 2027/2028 academic session; the programme requirements page is dated 30 October 2026.
- The requirements page provides course-level UTME combinations and O'Level conditions across several faculties, with English compulsory. Some O'Level rules contain flexible subject pools, alternatives and special pass conditions beyond the current checker model.
- No programme-level minimum UTME scores or reproducible aggregate formula were found, and no interactive course-specific IBASS result was captured. Recorded Shanahan as a discovery candidate only; no catalogue rows or migrations were added.

- Final validation: GitHub Actions Build check run #458 passed on commit `efdf4c5e3c6d674da905b55018ad003b602a1bb2`. `npm install`, `npm run typecheck`, `npm test` (including the 43-row cross-migration audit and missing-score UI/editor regressions) and `npm run build` all passed.

 
### O'Level choice-group rule support — 26 December 2026

- Extended the O'Level rule model to support fixed required credits plus one or more explicit optional-credit groups with a stated minimum selection count. This covers patterns such as “English, Mathematics and Physics, plus any two from this named list” without pretending every listed option is compulsory.
- Added shared `isValidOlevelRule` validation and `evaluateOlevelRule` candidate evaluation. Validation rejects empty/duplicate subjects, overlapping required/optional subjects, invalid choice counts, unsupported grade thresholds, invalid sitting limits, duplicate/empty exam bodies and missing combined-result policy.
- Updated the admin editor to load, edit and save O'Level choice groups in the format `minimum | subject 1, subject 2`, one group per line. Updated the candidate Requirements Checker to collect grades for the required and optional subjects and enforce each group's minimum.
- Worker-side admin validation now uses the same shared validator as the candidate UI, avoiding schema drift. Added unit and integration regression tests for valid groups, impossible counts, overlapping subjects, credit selection, insufficient options and mixed exam bodies where combining is prohibited.
- Rechecked Shanahan University's official entry-requirements page. It carries a 2027/2028 admission banner and detailed course rows, but several descriptions remain too open-ended (for example, “any other 2 Science subjects”), some require a pass rather than a credit, and the page does not settle accepted examination bodies or combining results. The new group support does not make those incomplete cases publishable. No Shanahan rules were seeded.
- Latest code head for this batch: `31ba45e3318818465dc6f82480d67572c406ecae`. GitHub Actions run #469 is pending; do not mark this batch green until install, typecheck, tests and build all complete.
- No catalogue publication, remote D1 migration or deployment.

 
- Final CI verification for the O'Level choice-group work: GitHub Actions Build check run #478 passed on exact code commit `4070fe5b2e6f5ac117142b10038b8b0742576320`. Dependency installation, TypeScript typecheck, full automated test suite and production build all completed successfully.
- The final UI/editor guard commits are included in that tested SHA. Documentation-only follow-ups do not alter the tested application code.

- Follow-up migration integrity check: all ten existing FUSTECH O'Level draft rows pass the expanded shared validator and remain explicitly unverified/unpublished. This is now enforced by a migration-level regression test. GitHub Actions Build check run #483 passed on exact code commit `0175fca8399706c38d2f4991e06ebe9d309255f7`: install, typecheck, full test suite and production build all succeeded.
