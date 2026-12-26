# Planning Roadmap

JAMB Match Hub is a lightweight, mobile-first admission-guidance website for Nigerian UTME candidates. It helps candidates discover suitable programmes, check current requirements, calculate institution-specific aggregates and follow verified admission updates.

## Stage 1 — Functional blueprint

**Status: COMPLETE — approved 2026-12-19.**

The approved product has four candidate-facing sections:

1. **Admission Finder** — discover suitable courses and institutions using JAMB score and four UTME subjects, either with a preferred course or by exploring options.
2. **Aggregate Calculator** — calculate an institution's actual latest applicable verified formula. Eligibility rules are separate from scoring components. Never invent formulas or admission probabilities.
3. **Requirements Checker** — independently check UTME subject combinations and O'Level requirements.
4. **Admission Updates** — a small curated feed of verified JAMB and institution announcements, screening notices, admission lists and deadlines.

All three admission tools reuse one institution/programme/requirements dataset. There are no candidate accounts, profiles or registration. Candidate inputs stay in memory for one visit and are cleared on reload/exit. Candidates never select an admission session; the site uses the latest applicable verified data.

JAMB Match Hub is fully separate from ÑØVÃ ACE JAMB. The WhatsApp channel integration remains important; invitations should be value-led and selected extra resources may be gated without obstructing the core tools.

## Stage 2 — Data sources, requirements and maintenance

**Status: IN PROGRESS — pilot cross-check and launch dataset remain open.**

Source hierarchy:
- JAMB IBASS and JAMB official guidance are internal research/reference sources for national/programme-level eligibility, UTME subjects and O'Level requirements. Candidates use JAMB Match Hub's own checkers; do not send them to IBASS as a substitute for our product.
- Current institution-specific official notices, prospectuses, admissions portals and dated admissions-office clarifications for institutional requirements and aggregate formulas.
- Secondary websites and social posts may help discover information but cannot be the sole source for a current rule or formula.

Data rules:
- No uniform national institutional cut-off or aggregate formula is assumed.
- Minimum UTME scores, O'Level requirements and other eligibility conditions are separate from aggregate scoring components.
- Never present an old-cycle formula as current-cycle confirmed. If the new cycle is unpublished, use the latest complete official previous-cycle formula only as explicitly labelled provisional guidance.
- If a required component, scoring scale, subject, grade mapping or transformation is missing, do not calculate a guessed aggregate.
- Every published rule needs its source, applicable cycle and checked date. Owner verifies the source before publication.
- Begin with a small, reliable programme set and expand gradually.

**FUSTECH provisional drafts:** Ten 2026/2027 programme-specific UTME drafts remain unpublished. The official guideline confirms the general 70/30 screening structure and one-sitting/no-combination policy, but the static programme checker does not expose each programme's exact five O'Level subjects. All ten O'Level rules and their dependent aggregate rules are therefore explicitly unverified and blocked from candidate use until the exact programme-level subject sets are captured. The earlier claim of a sitting-policy contradiction has been corrected: the instruction to upload both result documents to CAPS does not permit combining them.

**FUHSI status:** Biochemistry is research lead only. Its previously cited 2026/2027 admissions page now returns 404; the current programme page does not state an admission cycle or aggregate formula. Do not seed FUHSI or use its search-indexed historical formula until a reliable official source is recovered.

The current O'Level checker deliberately supports a narrower, explicit rule shape: required credits with a single minimum credit grade (C6 or better), accepted examination bodies, maximum one or two sittings, and an explicit yes/no rule for combining bodies. Pass-only requirements, subject alternatives, subject-specific grade thresholds and more complex body/sitting combinations are not yet supported. Do not publish rules that need those unsupported structures as if they were fully checked.

## Stage 3 — Website structure and user experience

**Status: COMPLETE — baseline documented 2026-12-19.**

The mobile-first UX plan is documented in `docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md`. It covers both Finder journeys; formula-driven calculator inputs and failure states; independent requirements checks; curated updates; temporary shared candidate inputs; WhatsApp invitations/gates; the private admin experience; low-end Android/slow-network support; accessibility; and privacy.

## Stage 4 — Technology and operations

**Status: ARCHITECTURE SELECTED; admin security setup remains open.**

The owner's permanent **₦0/$0 total-spend ceiling** rules out paid plans, subscriptions, upgrades, domains and paid integrations. Free trials and temporary credits do not qualify.

Selected stack:
- React + TypeScript + Vite.
- Cloudflare Workers + Workers Static Assets.
- Cloudflare D1 for the shared admissions dataset.
- Cloudflare Access for private admin access.
- Public GitHub repository by owner decision; development work stays on the `development` branch. Never commit secrets or private candidate data.
- Free provider-issued `workers.dev` address; no purchased domain.

The D1 database `jamb-match-hub-db` has been created and the initial schema applied. The owner has completed Cloudflare Zero Trust onboarding. Confirmed team domain: `lami-lakes.cloudflareaccess.com`; sole authorised admin email: `oluwafemimayowa480@gmail.com`. The JAMB Match Hub Worker is not deployed, so path-scoped Access policies and Worker secrets are intentionally deferred until the actual Worker hostname exists. Public candidate routes must remain unprotected. See `docs/ADMIN-ACCESS-SETUP.md`.

## Stage 5 — Development and testing

**Status: IN PROGRESS.**

Implemented on `development`:
- Responsive application foundation and four-section homepage.
- Admission Finder using only published, verified latest UTME rules.
- Requirements Checker with UTME alternatives and O'Level credit/sitting checks.
- Institution-specific aggregate engine and regression tests.
- Curated Admission Updates feed.
- Private admin workflows for notices and programme data entry, editing and archiving.
- Worker-side Cloudflare Access JWT verification, same-origin write checks and audit records.
- Session-only shared candidate inputs; no candidate scores or grades are written to D1, URLs or persistent browser storage.

Recent hardening:
- O'Level admin validation now rejects duplicate credit subjects, pass-grade thresholds (D7/E8/F9), invalid sitting limits, empty exam-body lists and missing combination-policy values.
- The public checker fails closed on legacy or unsupported pass-only thresholds instead of treating them as valid credit requirements.
- The admin editor states the current O'Level rule limitations so unsupported programme structures are not accidentally published.

GitHub Actions validates dependency installation, TypeScript type-checking, automated tests and the production build. The latest branch head must be checked after each batch of changes.

## Current checkpoint — 2026-12-20

**Completed:** functional blueprint, UX baseline, architecture selection, D1 schema, application foundation and the first candidate/admin workflows.

**Active:** application hardening, Stage 2 pilot verification and launch-data planning.

**Not done:** path-scoped Cloudflare Access applications/policies, Worker secrets, Worker deployment, production smoke tests, initial verified programme population and public launch. Zero Trust onboarding and the administrator email confirmation are complete.

No Worker has been deployed. No candidate or admission records have been inserted into D1. No paid service or domain has been purchased.

**Next:** continue code/data-safety review; complete owner review of the ten FUSTECH provisional drafts and continue source research for additional institutions; deploy only when the application is ready; then create path-scoped Access applications on the actual Worker hostname, configure secrets and run security/mobile smoke tests. Keep all work on `development`; do not merge to `main` without explicit authorisation.


## Current checkpoint — 2026-12-20 (continued)

- GitHub Actions run #102 passed dependency installation, TypeScript type-checking, automated tests and production build on the code checkpoint.
- The Worker review confirmed admin endpoints require Access-backed authentication; admin writes also require same-origin requests. Forty prepared SQL statements were inspected and no request-derived SQL interpolation was found.
- Public direct programme-rule APIs require the programme and institution to be published and the programme to be currently offered.
- The D1 database remains empty by design; no unverified admission data has been imported.
- The old Supabase/Netlify recommendation has been marked historical. Cloudflare Workers + D1 + Access is the active architecture.
- The official JAMB IBASS page was rechecked. It is an interactive eligibility checker requiring entry mode, institution type/category, institution, programme, O'Level credits/passes and UTME subjects. The page's readable public content does not expose the selected FUHSI Biochemistry result. No paid browser automation will be used because it would violate the owner's zero-spend rule.
- FUSTECH has ten unpublished 2026/2027 provisional draft programmes in migration 0003; owner review and later remote D1 import/publication remain outstanding. FUHSI Biochemistry is research lead only because its prior official admissions URL now returns 404.
- The Worker remains undeployed. Live Access tests, production smoke tests and initial dataset publication remain blocked until release readiness is met.


## 2026-12-20 — UTME subject integrity and free-tier review

- JAMB IBASS currently states that English Language is already selected by default in its UTME subject selector. This matches the compulsory Use of English structure in JAMB's official UTME examination manual.
- Added a shared subject-normalisation helper, locked compulsory Use of English into the candidate-facing selectors, required English among the four subjects in the Finder API, and rejected admin UTME rules that omit it.
- Added unit tests for English/Use of English alias handling and compulsory-subject detection. A fresh CI run has not yet been confirmed for these latest code commits; do not treat the earlier #102 run as validating them.
- Reviewed current Cloudflare free limits: Workers Free allows 100,000 requests/day and 10 ms CPU/request; D1 Free allows 5 million rows read/day and 100,000 rows written/day, with a 500 MB per-database cap. Quota exhaustion can make queries fail until reset, so the design must degrade safely rather than upgrade.
- No deployment or paid configuration was made.

- **Latest code validation:** GitHub Actions Build check #122 passed install, typecheck, tests and production build on the compulsory-English/UTME-validator code checkpoint (`99893d682dff67e4f316462a9d27f5e95154231c`). The subsequent changes in this batch were documentation-only.

- **Latest navigation validation:** GitHub Actions Build check #128 passed install, typecheck, tests and production build on `64d783bcd21dc1c0ad775aab5bc6d87158f561cf`. Browser back/forward and direct section URL handling are included in the validated build.


## 2026-12-20 — Cross-tool admission-cycle consistency

- Hardened public rule resolution so Admission Finder, Requirements Checker and Aggregate Calculator all use one latest published, verified programme cycle across the complete rule set. They no longer independently select the latest UTME, O'Level and aggregate rule, which could mix different admission cycles or accidentally reuse an older aggregate formula after a newer cycle is published.
- If a newer cycle has only some rule types published, missing rule types now remain unavailable instead of silently falling back to older-cycle rules.
- The admin record loader now uses one latest programme cycle when preparing a record for editing.
- Removed the prefilled 2026/2027 cycle from the programme editor. The owner must enter the applicable cycle from the current official source rather than accidentally carrying a stale default into a later admission exercise.
- This is a fail-closed data-integrity change. It does not add records to D1 or publish any programme.


## 2026-12-20 — Admin input and public-notice safeguards

- Admin API now validates ISO calendar dates and consecutive YYYY/YYYY admission-cycle labels before saving programme sources or admission notices.
- Removed the prefilled 2026/2027 cycle from the Admission Updates editor as well as the programme editor; the owner must enter the cycle shown by the official notice.
- The notice date field is labelled Deadline / key date, so the system does not automatically expire every item after that date. The owner must set a notice to expired or withdrawn when its meaning and source justify that change; only current/updated statuses appear publicly.
- Requirements Checker now shows an explicit Not verified state for missing UTME or O'Level rules instead of silently omitting that part of the check. Its API returns only those two rule types; aggregate formulas remain in the separate calculator.
- Added date/cycle validation tests. These changes do not populate or publish D1 records.


## 2026-12-20 — Programme admin workflow integrity

- Programme editing now preserves the campus/variant value, rather than silently clearing it when an existing record is saved.
- The admin editor now exposes whether a programme is currently offered. An archived programme can be deliberately restored by marking it currently offered and republishing its verified rules.
- The admin list shows published/draft and currently-offered/archived state.
- Create and edit APIs reject duplicate institution + programme + campus-variant records case-insensitively. Institution matching is also case-insensitive, avoiding duplicate records caused only by name casing.
- This version explicitly limits programme entry mode to UTME; Direct Entry records are not supported by the current Finder and cannot be silently converted during editing.


## 2026-12-20 — Latest data-integrity and admin checkpoint

- Public tools now resolve the newest cycle present in the programme record, including a newer draft cycle. A draft for a newer session blocks older published rules from being presented as current; only verified and published rules within that newest cycle are returned.
- Programme and institution search now includes case-insensitive aliases as well as official names.
- Programme admin records preserve campus/variant identity and current-offering state. Archived records can be deliberately restored and republished after re-verification.
- Duplicate institution/course/campus-variant records are rejected case-insensitively. This release supports UTME entry mode only; Direct Entry workflows remain out of scope.
- The programme editor now supports a shared default source plus separate official source overrides for UTME, O'Level and aggregate rules, preserving source provenance when evidence comes from different official documents. JAMB IBASS references are attributed to JAMB rather than the institution.
- GitHub Actions run #161 passed dependency installation, TypeScript type-checking, automated tests and production build after the per-rule source implementation and Worker changes. Documentation follow-up run #163 also completed all build, type-check, test and production-build steps successfully.


## 2026-12-20 — Aggregate grade-scale safety

- A deeper formula review identified that the previous validator accepted grade-point tables that could award more points for a lower grade or omit one of the supported credit grades.
- The calculation engine and Worker admin API now require explicit A1-C6 mappings in non-increasing grade order and validate the maximum against the A1 value and number of scored subjects.
- Added regression tests for reversed grade scales and missing grade mappings. No database records were added or published.


## 2026-12-20 — Database-level catalogue uniqueness

- Added migration `0002_case_insensitive_catalogue_uniqueness.sql` to enforce case-insensitive, whitespace-normalized uniqueness for institution names and institution/programme/campus-variant identities.
- This complements the API pre-checks and closes the concurrent-write race that could otherwise create duplicate catalogue records.
- The migration is committed but has not been applied to the D1 database. Apply it before importing any starter records. D1 remains empty.


## Admission Updates release safeguard — 2026-12-24

- Publicly published notices with a stated deadline are automatically hidden once that deadline is earlier than the current Nigeria calendar date (UTC+1), unless the owner has rechecked and updated the record.
- A passed deadline is not treated as proof that the notice is expired; an extension or replacement may exist. The feed tells candidates to check the original official source.
- Notices without a stated deadline continue to rely on the owner's explicit status and last-checked date. They must not be treated as indefinitely current when the information is no longer reliable.


## 2026-12-24 — Consolidated release checkpoint

- Created `docs/COMPLETION-AND-RELEASE-CHECKLIST.md` as the single ordered register of every remaining engineering, data, security, acceptance and launch task.
- Applied migration `0002_case_insensitive_catalogue_uniqueness.sql` successfully to the live `jamb-match-hub-db` D1 database. Both normalized unique indexes are now active. The database remains free of candidate and admission catalogue records.
- Verified GitHub Actions run #191 for development commit `e12b53cc508d672c164131e3ac50cfc3f8d97c28`: install, TypeScript typecheck, automated tests and production build all completed successfully.
- The application is still not launch-ready: current-cycle pilot verification and owner source review, verified starter data, final live acceptance, path-scoped Cloudflare Access configuration, Worker secrets and deployment remain outstanding.
- No Worker deployment, Access application, paid service or domain was created. Keep work on `development`; do not merge to `main` without explicit owner authorisation.


## 2026-12-24 — Batched release-readiness checkpoint

- Confirmed the latest development head is e12b53cc508d672c164131e3ac50cfc3f8d97c28; the preceding GitHub Actions run #191 completed successfully for dependency installation, TypeScript typecheck, automated tests and production build.
- Inspected the live D1 database jamb-match-hub-db. The initial schema is present; the institution and programme catalogue uniqueness indexes from migration 0002 were already present in the live schema. The migration ledger, however, contained only migration 0001.
- Re-applied both migration 0002 index statements idempotently and inserted the missing 0002_case_insensitive_catalogue_uniqueness.sql ledger entry. D1 now records both migrations. The catalogue remains intentionally empty: institutions 0, programmes 0, admission rules 0, admission updates 0 and admin audit rows 0.
- This resolves the database migration prerequisite before starter-data import. It does not publish any candidate-facing records or deploy the Worker.
- Added a consolidated release checklist documenting the remaining verification, data, security, deployment and live-acceptance gates. The FUHSI Biochemistry pilot remains blocked from publication pending the actual IBASS course-specific cross-check and owner review of the source evidence; its old 2026/27 application window is closed, so its formula must not be presented as a current live-cycle formula.
- The Worker remains undeployed. Cloudflare Access applications and secrets remain correctly deferred until the real Worker hostname exists. No workers.dev deployment, Access policy, secret, merge to main, paid service or domain purchase was made in this batch.


## 2026-12-24 — Batch 1 engineering review progress

- Completed static review of the four candidate-facing sections, shared candidate state, navigation, WhatsApp gate, admin dashboard/editor and Worker API route structure.
- Improved accessible selected-state announcements for UTME subject buttons and narrowed the O'Level grade grid for small screens.
- Added explicit empty-search feedback to Aggregate Calculator.
- Latest code fix: a6f22780797c127bfdbc28fc28aa6965901395a3; GitHub Actions run #206 passed install, typecheck, automated tests and production build.
- The Batch 1 engineering/code-hardening work is nearing completion. Live browser/device acceptance, real catalogue workflows and Access authentication must be performed after deployment in the dedicated live acceptance batch; these are not being falsely marked passed while the Worker and verified catalogue are absent.


## 2026-12-24 — Batch 1 engineering complete

- Batch 1 code review and hardening is complete on a6f22780797c127bfdbc28fc28aa6965901395a3; GitHub Actions run #206 passed all required CI steps.
- Live browser/device acceptance and real-data/admin Access journeys are reserved for Batch 5, once verified catalogue data and deployment are ready. This avoids pretending that an undeployed Worker or empty database has passed live acceptance.
- Proceed to Batch 2: current official source and course-specific IBASS verification, then owner evidence approval before any starter catalogue publication.


## 2026-12-24 — Batch 2 official-source research checkpoint

- Confirmed JAMB's 2027 UTME notice is for the 2027/2028 admission session. The official notice lists UTME registration from 7 December 2026 to 17 January 2027, with e-PIN vending from 3 December 2026 to 15 January 2027.
- Rechecked the official JAMB IBASS Eligibility Checker and brochure-by-institution interface. Both require interactive programme selection; static page extraction does not prove a course-specific eligibility result or provide a reliable bulk export.
- JAMB's 16 November 2026 Bulletin reported that 50% of universities had not updated their IBASS records at that point, with an extended deadline of 27 November 2026. No post-deadline official completion figure was located; programme-level checks remain mandatory.
- Added `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` with official sources, per-institution evidence, conflicts and activation decisions.
- No 2027/2028 institution/programme aggregate formula has yet passed the full source gate. 2026/2027 examples (FUHSI, FUMMSA, FUSTECH, UNILORIN, KWASU, UNILAG, FUTA, FUOYE, UNN and LASU) are historical evidence only and are not being loaded as current candidate rules.
- Batch 2 remains in progress. Next: check for new 2027/2028 institutional notices as they appear, perform actual course-specific IBASS checks for any proposed pilot, and prepare the smallest complete source-backed catalogue. Owner review is required before D1 publication.


## 2026-12-24 — Additional 2027/2028 institution checks

- Prime University Abuja is a possible future pilot, but its official page contains only general entry guidance; course-level IBASS rules and a current aggregate method are missing.
- UNIZIK's page labelled 2027/2028 contains calendar dates from 2026 and is not accepted as current-cycle evidence without a corrected official notice.
- Both decisions are documented in `docs/ADMISSION-DATA-RESEARCH-REGISTER.md`. No institution record has passed the complete current-cycle source gate yet.


- JAMB's 2026 Policy Meeting guidelines also specify end-of-2026 admission exercise deadlines (public universities 31 October; private universities 30 November; other institutions 31 December). The first two deadlines have passed as of 24 December 2026. A generic homepage “2026/2027 admissions open” banner is not proof of a live institution application; verify any extension on the institution's own dated notice. This is recorded in the admission-data research register.


## 2026-12-24 — Admission-cycle fallback implementation

- Updated public rule resolution to select the newest cycle containing verified and published rules, rather than allowing a newer unpublished draft to suppress the previous published cycle.
- Kept programme rule resolution cycle-consistent: UTME, O'Level and aggregate rules are not independently mixed across cycles. If a newer cycle is only partially published, missing rule types remain unavailable.
- Added a shared expected-cycle helper and automated tests. December UTME registration maps to the following academic session; the older official cycle is identified as provisional.
- Added explicit provisional labelling to the Requirements Checker, Aggregate Calculator and Admission Finder response/UI. Aggregate outputs based on a previous cycle are labelled provisional estimates, not confirmed current-session aggregates.
- Owner will update the catalogue via the admin dashboard when current-cycle institutional rules are released. Publishing the new verified cycle automatically supersedes provisional previous-cycle guidance; old records remain retained.
- No D1 data has been inserted yet. This change enables safe fallback but does not make incomplete or ambiguous old-cycle data publishable. Batch 2 continues with the source-completeness gate.


## 2026-12-26 — CI and research continuation checkpoint

- The latest documented code commit `922ddecf2556f8d700a9bd758d4edb981f0e9f1a` passed the complete GitHub Actions build job: dependency install, TypeScript typecheck, all automated tests and production build.
- The repository is intentionally public by owner decision while the GitHub Actions allowance is exhausted. Keep this as the accepted operating choice; never place credentials, secrets or private candidate data in the public repository.
- Batch 2 remains the active phase. The next blocking work is programme-level 2027/2028 IBASS verification and a small owner-reviewable catalogue, not deployment or bulk insertion of prior-cycle drafts.
- Static search can confirm the official checker workflow and expose its form fields, but it cannot provide the dynamic programme-level result. No course-specific current-cycle rule is to be marked verified until the live result is actually observed and corroborated.


### Candidate-facing verification boundary

JAMB IBASS is an internal official source used during admission-data research. It is not a candidate-facing destination, and JAMB Match Hub does not claim an integration with JAMB. The Requirements Checker must perform its own supported UTME-subject and O'Level checks using verified records. Where evidence is incomplete or the data model cannot safely represent a rule, show a clear unavailable/not-verified state rather than redirecting candidates away or guessing.


## 2026-12-26 — Batch 2 source-review checkpoint

- FUSTECH: 10 UTME drafts retained; 10 O'Level and 10 dependent aggregate rules now unverified because programme-specific scored subjects are not visible in the static official checker output.
- FUTMINNA: official undated programme pages provide useful course data, but no current-cycle relabelling or formula import is allowed without a dated 2027/2028 source.
- FUNAAB: official 2026/2027 programme and O'Level information supports the existing UTME-only draft scope; a nine-year-old helpdesk formula is not accepted as current.
- FUOYE: three 2026/2027 UTME drafts remain historical/provisional.
- Prime University: prospect only; its general 2027/2028 messaging and 2026-session application portal need a dated cycle clarification.
- Batch 2 remains IN PROGRESS. No institution-specific 2027/2028 rule is approved for publication from this pass. No D1 data import or deployment.


### Batch 2 checkpoint — 26 December 2026

- **FUOYE:** added official 2026/2027 programme-level minimum-score evidence to the research register. Keep it historical; no 2027/2028 thresholds or aggregate formula inferred.
- **FUSTECH:** retained the conservative verification gate (programme UTME drafts verified as previous-cycle source-backed; O'Level and dependent aggregate rules unverified and unpublished). Corrected a failing test assertion whose expected source-note wording did not match the migration text.
- **FUTMINNA / FUNAAB:** source pages remain cycle-limited; no unsupported O'Level/aggregate records promoted.
- **Release gate:** confirm CI on the latest `development` head. Do not apply remote D1 migrations or deploy during research.


### FUOYE evidence expansion — 26 December 2026

- Official 2026/2027 candidate requirements PDF reviewed. FUOYE's unpublished historical UTME draft set is expanded from 3 to 13 programmes, each with an explicit three-subject UTME core and programme-specific minimum score.
- O'Level rules remain absent because optional-subject count and sitting logic are not established safely from the source extraction. Aggregate rules remain absent because no reproducible formula is documented.
- All 13 programme records remain unpublished and cycle-labelled 2026/2027; they are not presented as 2027/2028 data.


### FUOYE O'Level evidence cross-check — 26 December 2026

- Official 2026/2027 portal confirms English Language and Mathematics are universal O'Level requirements and the application guide exposes first- and second-sitting fields.
- Programme-specific O'Level option counts remain unresolved, so O'Level checker rules and aggregate rules remain unseeded. Recheck all conditions against 2027/2028 official sources before activation.


### FUOYE subject-pool semantics audit — 26 December 2026

- Re-inspected the official 2026/2027 FUOYE portal table alongside its university-hosted requirements PDF and minimum-score announcement.
- Confirmed English Language and Mathematics as universal O'Level requirements; programme-specific tables distinguish core subjects from optional subject pools.
- Clarified that an optional pool is not an instruction to require every listed subject. Since the static evidence does not consistently state the number of optional credits required, the current O'Level schema must not encode a guessed count.
- Retained the 13 unpublished 2026/2027 UTME drafts only. No O'Level/aggregate rules or 2027/2028 thresholds were added. Batch 2 remains IN PROGRESS.


### UTME rule validation alignment — 26 December 2026

- Corrected the server-side rule validator to match the candidate form: Use of English is a globally enforced compulsory subject, while institution rules specify up to three additional subjects and/or alternative groups.
- The validator now accepts rules with three additional programme subjects without duplicating English and rejects rules that require four additional subjects. This resolves a mismatch that would otherwise block the existing FUOYE draft rules from future admin verification.
- Regression tests added. Await exact-head CI result; no catalogue records were published.


### FUSTECH source conflict — 26 December 2026

- Added a cross-check between the official university admissions landing page (which says current-session admission has not commenced) and the separate applicant portal (which still displays 2026/2027 guidelines).
- Existing FUSTECH rules remain unpublished historical drafts. No 2027/2028 rules are inferred from a stale or cycle-ambiguous portal page.


### UTME minimum-score independence correction — 26 December 2026

- Audited 43 UTME draft rows across FUSTECH, FUTMINNA, FUNAAB and FUOYE against the production validator. The ten FUNAAB subject-combination rows had no published minimum score and were incorrectly rejected by the admin validation path.
- Updated the rule schema/editor so a source-verified subject combination may be stored without a minimum UTME score. Any score that is supplied must still be a valid 0–400 integer.
- Kept Admission Finder conservative: it excludes records with no numeric minimum score rather than treating an unknown threshold as zero. The Requirements Checker remains independently capable of checking the subject combination.
- Added cross-migration regression coverage for all 43 records. All remain unpublished historical drafts; no remote D1 import or deployment.


### UTME minimum-score independence correction — 26 December 2026

- Audited 43 UTME draft rows across FUSTECH, FUTMINNA, FUNAAB and FUOYE against the production validator. The ten FUNAAB subject-combination rows had no published minimum score and were incorrectly rejected by the admin validation path.
- Updated the rule schema/editor so a source-verified subject combination may be stored without a minimum UTME score. Any score that is supplied must still be a valid 0–400 integer.
- Kept Admission Finder conservative: it excludes records with no numeric minimum score rather than treating an unknown threshold as zero. The Requirements Checker remains independently capable of checking the subject combination.
- Added cross-migration regression coverage for all 43 records. All remain unpublished historical drafts; no remote D1 import or deployment.


### Shanahan University prospect review — 26 December 2026

- Identified an official 2027/2028 admission statement and a dated (30 October 2026) programme-level entry-requirements table for Shanahan University, Onitsha.
- The table contains explicit UTME combinations and O'Level requirements across several faculties, but includes flexible subject groups and special O'Level conditions not fully represented by the current checker.
- No programme-level minimum UTME scores or reproducible aggregate formula were found in the reviewed pages; no IBASS course-specific result was captured.
- Added Shanahan to the research queue only. No migration rows were seeded and no rule was promoted to verified/published catalogue status.

- **Validation:** Build check run #458 passed on the completed UTME score-independence correction commit. Install, typecheck, full test suite and production build all succeeded.

 
### O'Level rule-model expansion — 26 December 2026

- Added support for explicit optional-credit groups with a minimum selection count, alongside fixed required credits. The admin editor, shared validation, Worker API and candidate checker now use the same rule shape.
- Added automated coverage for group validation and candidate evaluation, including minimum counts and exam-body combination restrictions.
- This makes the model more expressive but does not justify guessing unspecified subject pools, pass-only conditions, or examination-body policies. Shanahan remains research-only pending IBASS and source completeness.
- Await full CI on commit `31ba45e3318818465dc6f82480d67572c406ecae` (run #469 pending at the time of this entry).

 
- **O'Level choice-group validation:** complete on code commit `4070fe5b2e6f5ac117142b10038b8b0742576320`; GitHub Actions run #478 passed install, typecheck, all tests and production build.

- **Migration regression:** all ten existing FUSTECH O'Level drafts pass the expanded validator while retaining unverified/unpublished flags. Run #483 passed the full build check on code commit `0175fca8399706c38d2f4991e06ebe9d309255f7`.
