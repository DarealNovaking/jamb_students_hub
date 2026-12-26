# Completion and Release Checklist

This is the single consolidated remaining-work register for JAMB Match Hub. It supersedes scattered short-term task lists but does not change the approved product scope or the permanent ₦0/$0 spending limit.

## Current truth

- The application and all four candidate-facing sections are implemented on the public `development` branch; repository visibility is intentional.
- GitHub Actions run #191 passed dependency installation, TypeScript type-checking, automated tests and the production build on commit `e12b53cc508d672c164131e3ac50cfc3f8d97c28`.
- D1 database `jamb-match-hub-db` exists, its initial schema is applied, and migration `0002_case_insensitive_catalogue_uniqueness.sql` was applied successfully on 2026-12-24.
- The D1 catalogue intentionally remains empty. No unverified admission data has been inserted.
- The Worker is not deployed. No path-scoped Access application or Worker secrets have been created.
- No paid service, domain, upgrade or trial is permitted.
- `main` is not to be merged or changed without the owner's explicit instruction.

## Remaining work — execution order

### A. Final application and API verification
- [ ] Run the complete current test suite and production build again after any further code changes; require all GitHub Actions checks to pass on the final release candidate commit.
- [ ] Review every public API response and error state: empty catalogue, no match, missing rules, unsupported formula, invalid input, malformed database data, unavailable API and rate/quota failure.
- [ ] Review all admin create/edit/archive flows end-to-end, including validation messages, source attribution, cycle consistency, preview, confirmation and audit records.
- [ ] Verify the WhatsApp updates gate opens the intended channel, discloses its honour-system nature, unlocks only for the current in-memory visit and does not block the three core tools.
- [ ] Verify candidate inputs never enter D1, URLs, analytics, persistent browser storage or application logs.
- [ ] Verify reload/exit clears candidate inputs and the WhatsApp unlock; verify direct section links and browser Back/Forward.
- [ ] Review keyboard navigation, labels, focus visibility, screen-reader announcements, contrast, mobile layout, small-screen overflow and low-end Android performance.
- [ ] Check that all external official-source links open safely and that notices with past deadlines remain hidden pending owner recheck.

### B. Data model and source verification
- [ ] Complete a real course-specific JAMB IBASS check for any proposed pilot programme; the static page extraction is not evidence of a completed result.
- [ ] Complete owner review of every official source, applicable cycle, programme name/campus, UTME subjects, O'Level requirements and aggregate component.
- [ ] Select a small initial set of programmes where the latest officially published cycle's rules are complete and supported by the data model; if it is an older cycle, publish it only as provisional guidance with the original cycle and warning.
- [ ] Do not use FUHSI Biochemistry 2026/2027 as a live current programme: its application portal says that cycle is no longer receiving applications. Its worked example remains an arithmetic regression fixture only.
- [ ] If a new-cycle formula is unavailable, use the latest complete official previous-cycle formula as a provisional estimate, clearly labelled with its original cycle. Never present it as current-cycle confirmed or mix components across cycles.
- [ ] Keep unsupported O'Level cases unpublished: pass-only requirements, subject alternatives, subject-specific grade thresholds and complex sitting/exam-body structures are outside the present checker.
- [ ] Confirm every formula's weights, raw maximums, transformations, exact scored subjects, grade mappings, rounding and worked example before publication.
- [ ] Populate a small verified starter catalogue and test it against the Finder, Requirements Checker and Aggregate Calculator before publishing.
- [ ] Add only genuinely current, source-backed Admission Updates notices; check issuer, publication date, cycle, key date/deadline, source URL and last-checked date.

### C. Cloudflare release configuration
- [ ] Reconfirm the Worker configuration, D1 binding and static asset build output.
- [ ] Build a release candidate from `development`; do not merge to `main` without explicit owner permission.
- [ ] Deploy the Worker to its free `workers.dev` hostname only after A and B are complete.
- [ ] On that exact hostname, create Access protection only for `/admin*` and `/api/admin/*`; allow only the exact authorised administrator email.
- [ ] Configure Worker secrets `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD` and `ADMIN_EMAILS` using the documented values. Never commit secrets.
- [ ] Keep public candidate routes unprotected. Do not apply an account-wide or all-Workers Access rule.
- [ ] If any required step asks for payment details, paid upgrade, subscription or domain purchase, stop. Simplify or defer instead.
- [ ] Check the deployed Worker architecture/bindings and confirm D1 is the intended database.

### D. Live acceptance and security tests
- [ ] Confirm the homepage and all public sections load over the deployed `workers.dev` hostname.
- [ ] Confirm Finder, Requirements Checker and Aggregate Calculator work with the verified pilot records.
- [ ] Confirm the Admission Updates feed displays only owner-published notices and hides past-deadline notices pending recheck.
- [ ] Confirm the authorised administrator can authenticate and use the admin dashboard.
- [ ] Confirm unauthorised email, missing JWT, invalid signature, wrong audience, expired token and non-allowlisted valid Access identity are denied.
- [ ] Confirm direct requests to every admin API route are denied without valid Access identity.
- [ ] Confirm cross-origin admin writes are rejected.
- [ ] Confirm public candidate routes remain accessible without login.
- [ ] Confirm no secrets or candidate data are exposed in source, responses, URLs or logs.
- [ ] Test on an Android phone and at least one desktop browser; record any acceptable limitations.
- [ ] Check Cloudflare free-tier limits and ensure no paid usage/upgrade is enabled.

### E. Launch and handoff
- [ ] Confirm the public catalogue is not empty and every published record has current official evidence.
- [ ] Confirm privacy wording, no-admission-guarantee disclaimer, formula explanation, source links and WhatsApp gate disclosure.
- [ ] Confirm no placeholder, test fixture or expired-cycle record appears as current candidate guidance.
- [ ] Publish the final release notes and update README, roadmap and development log with the actual deployment URL and test evidence.
- [x] Keep the intentionally public repository and `development`/release history intact; do not commit secrets or private candidate data. Merge to `main` only with explicit permission.
- [ ] Hand over the admin URL, Access sign-in instructions, editing workflow and safe data-update rules.
- [ ] After launch, no recurring owner maintenance is assumed. The site must fail closed when current verified data is absent; owner can return only when they choose to edit admin records.

## Owner attention required

The only non-technical gates that cannot be responsibly invented or delegated are:
1. Complete/confirm the course-specific IBASS result for any pilot record.
2. Review and approve the official evidence for the starter catalogue and current-cycle formulas.
3. Complete the Cloudflare Access sign-in/configuration step if Cloudflare presents an interactive identity or policy confirmation that only the account owner can perform.

Everything else above is engineering, verification, testing or release preparation. No candidate-facing launch should happen until the relevant gates pass.


## Batch 1 review checkpoint — 2026-12-24

- Static review completed for the four candidate-facing sections, shared session/navigation state, WhatsApp gate, admin dashboard/editor and Worker API route structure.
- Added accessible pressed-state announcements to Finder and Requirements Checker subject selectors.
- Tightened O'Level grade-grid sizing for narrow 320px-class screens.
- Latest code checkpoint: 88020459558c7936a19ed6d8b8dccacc7efcb0a8.
- CI run #203 was queued when this checkpoint was written; confirm its final result before treating these changes as validated.
- Live browser/device and real-record acceptance remain pending because there is no deployed Worker and the D1 catalogue is intentionally empty. Do not mark those items complete based on static review.


## Batch 1 follow-up — Aggregate search feedback

- Aggregate Calculator now displays a clear empty state after a search returns no published programmes.
- Code commit: a6f22780797c127bfdbc28fc28aa6965901395a3.
- GitHub Actions run #206 completed successfully on the exact code commit; install, typecheck, automated tests and production build all passed.
- Browser/device and live API acceptance remain assigned to the deployed acceptance batch, because the Worker is not deployed and D1 has no verified catalogue rows yet.


## Batch 1 closeout — 2026-12-24

- Batch 1 engineering/code-hardening is complete on code commit a6f22780797c127bfdbc28fc28aa6965901395a3.
- CI run #206 passed dependency installation, TypeScript typecheck, automated tests and production build.
- Static review of all four candidate-facing sections, admin workflows, shared state, navigation, WhatsApp gate and Worker API boundaries is complete.
- Live browser/device acceptance, real-record journeys and Access sign-in remain in Batch 5; they cannot be claimed complete before verified records and a deployed environment exist.


## Batch 2 research checkpoint — 2026-12-24

- Added official-source evidence register: `docs/ADMISSION-DATA-RESEARCH-REGISTER.md`.
- Confirmed JAMB's 2027 UTME notice applies to 2027/2028 admission; institution-specific 2026/2027 formulas must not be carried forward automatically.
- Recorded JAMB's November 2026 warning that half of universities had not updated IBASS as of 16 November; post-deadline completion status remains unconfirmed.
- Course-specific IBASS results, 2027/2028 institution requirements/formulas and owner evidence approval remain outstanding. No catalogue rows have been imported; D1 remains empty by design.


- Additional 2027/2028 prospect checks: Prime University Abuja retained for follow-up only (course-level IBASS and formula missing); UNIZIK page rejected pending correction because its displayed 2027/2028 calendar uses 2026 dates. Details are in `docs/ADMISSION-DATA-RESEARCH-REGISTER.md`.
undefined

## Provisional starter-data checkpoint — 24 December 2026

- [x] Prepare a source-backed, previous-cycle provisional starter migration for ten FUSTECH programmes with exact supported UTME and O'Level requirements.
- [x] Keep all draft institution/programme/rule rows unpublished in the migration.
- [x] Add the published 70/30 formula and FUSTECH grade-point mapping regression test using exact production subject keys.
- [x] Display provisional previous-cycle status in Admission Finder, Requirements Checker and Aggregate Calculator.
- [ ] Owner review the ten FUSTECH draft records and documented sitting-policy wording conflict before publishing.
- [ ] Apply the draft seed migration to remote D1 only after the database/data checkpoint is ready; keep records unpublished until owner approval.
- [ ] Confirm the latest documentation CI run and continue with the next verified institution prospects.


- [ ] Review FUTMINNA's ten 2026/2027 UTME-only draft records in migration 0004; keep unpublished until owner review.
- [ ] Obtain clear official FUTMINNA O'Level credit/alternative rules before adding O'Level records.
- [ ] Obtain an official FUTMINNA aggregate formula and grade conversion before enabling its Aggregate Calculator.


## Batch 2 — UNIJOS evidence follow-up

- [ ] Obtain a corrected official UNIJOS cut-off schedule or written clarification of why the 2026/2027 screening notice's cut-off table is labelled “UTME 2025/2026 admission”.
- [ ] Verify selected UNIJOS programmes individually in current JAMB IBASS and compare the exact UTME/O'Level requirements with current official university sources.
- [ ] Obtain the complete official UNIJOS aggregate formula and scoring mechanics before enabling any calculator.
- [ ] If current-cycle details remain unpublished, apply the approved previous-cycle provisional fallback only to complete, officially sourced rule types; label the original cycle and do not invent missing details or mix cycles.


- [ ] Review whether the JAMB 2026 Training Manual's general five-credit/two-sitting baseline should appear as separately labelled general guidance in the Requirements Checker; do not treat it as course-specific or current-cycle evidence.


## Batch 2 — formula completeness follow-up

- [ ] Obtain official UNILORIN O'Level grade-to-point conversion and scoring transformation; until then do not present its 50/30/20 weights as a complete calculator.
- [ ] Obtain official KWASU O'Level grade conversion/transformation and exact programme-specific scored subjects; until then do not calculate the 30% O'Level component.
- [ ] Obtain UNIJOS clarification/corrected cut-off schedule resolving the “UTME 2025/2026 admission” heading in its 2026/2027 screening notice.


## Batch 2 — FUNAAB and FUOYE source follow-up

- [ ] Obtain a current official FUNAAB confirmation that its legacy Help Desk 50:50 formula and grade conversion still apply to the relevant admission cycle; do not infer continuity from the old article.
- [ ] Verify selected FUNAAB programmes in current IBASS and reconcile the official 2026 programme-requirements PDF.
- [ ] Verify selected FUOYE programmes in current IBASS and resolve the official portal's O'Level core/optional-subject logic.
- [ ] Obtain official FUOYE screening score mechanics and grade/sitting conversion; do not use secondary 60/30/10 formula claims.


## Batch 2 — FUNAAB draft checkpoint — 24 December 2026

- [x] Prepare ten source-linked, unpublished 2026/2027 UTME-only drafts from FUNAAB's official programme-requirements PDF.
- [x] Add migration integrity tests for programme/rule counts, source/cycle linkage, exact supported subject combinations and unpublished state.
- [x] Record why no O'Level rules or aggregate formula were added: examination-body/combined-result details are incomplete for the current O'Level schema, and the 50:50 formula is from a legacy Help Desk article not confirmed by the current admission portal.
- [ ] Complete current-cycle IBASS checks for the ten selected programmes before considering any record for candidate-facing publication.
- [ ] Owner review the previous-cycle source records and approve any future publication; the 2026/2027 drafts must remain clearly labelled provisional if used while 2027/2028 details are unpublished.
- [ ] Obtain authoritative current/previous-cycle O'Level exam-body and combined-result details before adding FUNAAB O'Level rules.
- [ ] Obtain current-cycle official confirmation of the aggregate formula and its scoring mechanics before enabling the FUNAAB Aggregate Calculator.
- [ ] Confirm a successful GitHub Actions run on the latest development branch head. Runs #327 (including failed-job rerun) and #328 failed before producing workflow steps; no root cause has been established. Do not treat them as code-test failures or passes.
- [ ] Keep migration 0005 unapplied to remote D1 and all draft records unpublished until the data-readiness gates are met.


### CI status update — 24 December 2026

- Latest branch-head documentation commit at the time of this check: `488886f7e73c6e8bb4b3dc568d5439ad4ef557c2`.
- Build check runs #329–#334 all failed before any workflow steps were reported. The job records have no steps or downloadable log blob, so there is no evidence of a TypeScript/test/build failure and no confirmed explanation for the runner-stage failures.
- Run #334 on the prior checklist head also failed before steps. The confirmed #311 pass applies only to its exact earlier commit, not to the new FUNAAB migration or latest branch head.
- [ ] Resolve/observe a successful Actions execution on a later commit before treating the new FUNAAB migration/test or release candidate as CI-validated. Do not repeatedly rerun identical pre-step failures without new diagnostic evidence.


## Batch 2 — FUOYE conservative draft checkpoint — 24 December 2026

- [x] Prepare three source-linked, unpublished 2026/2027 UTME-only drafts for Geophysics, Mathematics and Physics, where the official portal explicitly lists three core subjects and no options.
- [x] Include the official 2026/2027 cut-off of 150 for each of the three programmes and add a migration integrity test.
- [x] Exclude programmes with unclear UTME option counts; exclude all O'Level rules because optional-credit selection logic is not sufficiently explicit; exclude aggregate rules because no complete official scoring method is published.
- [ ] Complete course-specific current IBASS checks for the three selected programmes before publication.
- [ ] Keep the 2026/2027 drafts labelled provisional previous-cycle guidance; the official portal says the 2026/2027 UTME portal is closed.
- [ ] Obtain explicit official O'Level option-count/credit rules and full aggregate scoring mechanics before adding those rule types.
- [ ] Keep migration 0006 unapplied to remote D1 and all rows unpublished until the source/data readiness gates are met.


### Latest CI observation — FUOYE commits

- Runs #337–#340 also failed before reporting any workflow steps; run #340 briefly queued before the same result. No job logs are available, so the cause remains unknown.
- Both new migrations and their tests remain unvalidated on their own commits. [ ] Obtain a successful CI run on the latest branch head before applying migrations or considering the drafts accepted.


## Batch 2 — FUTA source review — 24 December 2026

- [x] Review the official 2026/2027 Registrar's screening extension notice and record its university-wide 180 UTME eligibility floor, first-choice condition, and general five-credit O'Level baseline.
- [x] Record the distinction that 180 is a screening eligibility threshold, not a programme-specific admission cut-off or guarantee.
- [ ] Obtain current IBASS results and complete programme-specific UTME/O'Level subject requirements before adding FUTA catalogue records.
- [ ] Obtain a complete official aggregate formula and scoring mechanics before enabling any FUTA calculator.
- [ ] Do not present the 2026/2027 screening exercise as open; the official notice's registration deadline was 31 July 2026.


## Batch 2 — JAMB 2027/2028 cycle verification — 26 December 2026

- [x] Confirm from JAMB's official 2027 UTME application notice that the 2027 UTME is for the 2027/2028 academic session.
- [x] Record JAMB's official 2027 UTME registration and examination schedule.
- [x] Record the 2027 UTME brochure/IBASS update policy: institution updates through IBASS, 31 October 2026 amendment/addition deadline, and published requirements become binding.
- [x] Record JAMB's 16 November 2026 report that 50% of universities had not updated IBASS at that time and that the update window was extended to 27 November 2026; do not infer final completion after that dated snapshot.
- [ ] Verify individual institution/programme entries in current 2027/2028 IBASS and cross-check the institution's official programme/admission material.
- [ ] Keep 2026/2027 FUNAAB, FUOYE, FUTMINNA and other draft records unpublished/provisional; do not promote old-cycle rules to current-cycle status.
- [ ] Record exact IBASS check date, campus, course, UTME subjects, O'Level requirements and source evidence for every candidate-facing programme.

### CI runner follow-up — resolved 26 December 2026

- [x] Historical run #346 had no usable step logs; later diagnostic run #351 started normally and exposed two stale migration-test assertions (not a runner-startup problem).
- [x] Corrected the FUNAAB/FUOYE assertions without weakening the safety checks.
- [x] Confirmed complete pipeline success on run #362 and subsequent code validation on run #394 (install, typecheck, tests and production build).
- [x] Added branch-level concurrency so newer pushes supersede stale validation runs.


### CI validation checkpoint — 26 December 2026

- [x] Confirm GitHub Actions run #362 on development commit `922ddecf2556f8d700a9bd758d4edb981f0e9f1a` completed successfully.
- [x] Confirm `npm install`, `npm run typecheck`, `npm test`, and `npm run build` all passed in the same successful job.
- [x] Resolve the earlier FUNAAB/FUOYE migration-test assertion failures without weakening checks for unsupported O'Level or aggregate rows.
- [x] Record that repository visibility is intentionally public by owner decision while GitHub Actions allowance is exhausted; do not request a visibility change.
- [ ] Continue 2027/2028 IBASS course-level verification; do not publish old-cycle drafts or apply their migrations until source/data review is complete.
- [ ] Keep the successful CI result tied to its exact commit. Any later code changes require a new successful run before release.


### Official IBASS cross-check UX

- [x] Add a direct official JAMB IBASS eligibility-checker link to the selected-programme Requirements Checker view.
- [x] Make clear that the candidate must repeat selections on JAMB's site and that no data is transferred from JAMB Match Hub.
- [x] Add an automated regression test for the link and disclosure.
- [x] Confirm GitHub Actions run #370 on code commit `38b58cc2f0b711eb8d22766a5579b2f8073538ba` passed install, typecheck, all tests and production build.

### 2026-12-26 — Date handling and JAMB current-cycle notice

- [x] Replace UTC-derived date-input defaults with browser-local calendar dates in both admin editors.
- [x] Add unit tests for local date formatting.
- [x] Add an official JAMB 2027 UTME / 2027/2028 admission-cycle notice seed with its source and registration deadline.
- [x] Add regression tests for the notice migration.
- [x] Confirm GitHub Actions run #392 passed install, typecheck, all tests (including the JAMB notice and local-date regressions) and production build.
- [ ] Apply migration 0007 only as part of the planned controlled deployment after all release gates are met; do not run it against remote D1 now.

- [x] Re-run the migration regression suite after correcting its expected human-readable UTME date range; run #392 passed all tests and the production build.


### Public-repository safety check — 26 December 2026

- [x] Searched the public repository for common private-key, GitHub-token and API-secret patterns; no matches were returned by the repository code searches.
- [x] Keep credentials in Cloudflare/GitHub environment settings only; never commit secret values or candidate personal data.
- [ ] Re-run a secret scan before any public release or major repository import.

 
### O'Level optional-credit groups — engineering progress (26 December 2026)

- [x] Add a structured optional-credit group schema with a minimum number of subjects to choose.
- [x] Apply the same O'Level validation rules in the Worker admin API and candidate checker.
- [x] Update the admin editor to load, save and edit optional-credit groups.
- [x] Update candidate O'Level evaluation to enforce required credits and minimum choices from each group.
- [x] Add automated tests for valid/invalid groups, credit selection, and combined-exam-body restrictions.
- [ ] Confirm GitHub Actions run #469 succeeds on the exact development head.
- [ ] Do not seed Shanahan O'Level rules until accepted exam bodies, combination policy and every course's exact subject/pool/pass requirements are source-confirmed.

 
- [x] GitHub Actions run #478 passed for code commit `4070fe5b2e6f5ac117142b10038b8b0742576320` (install, typecheck, tests, build).

- [x] Verify all ten existing FUSTECH O'Level draft rows against the expanded shared validator and assert they remain unverified/unpublished.
- [x] GitHub Actions run #483 passed install, typecheck, full tests and production build on code commit `0175fca8399706c38d2f4991e06ebe9d309255f7`.
