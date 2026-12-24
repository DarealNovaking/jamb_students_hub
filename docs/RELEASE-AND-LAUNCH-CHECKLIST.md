# Release and Launch Checklist

This checklist is the single release gate for JAMB Match Hub. It is intentionally conservative: no candidate-facing admission data is published unless its current-cycle source and calculation rules have been checked. The permanent project budget is ₦0/$0.

## Current verified position — 2026-12-24

- [x] Product scope, four candidate tools, no-account policy, session-only candidate state and one-visit WhatsApp Updates gate implemented.
- [x] React/TypeScript/Vite app, Cloudflare Worker API, D1 schema and private admin workflows implemented on development.
- [x] Worker-side Access JWT validation, admin email allowlist, same-origin write checks and audit logging implemented in code.
- [x] Latest recorded CI run #191 passed dependency installation, typecheck, automated tests and production build on the then-current development head.
- [x] D1 initial schema and case-insensitive institution/programme uniqueness indexes verified in the live database.
- [x] D1 migration ledger reconciled: migrations 0001 and 0002 are recorded.
- [x] D1 catalogue confirmed empty (0 institutions, 0 programmes, 0 rules, 0 updates, 0 audit rows); no unverified data has been exposed.
- [x] Zero-spend constraint preserved; no paid plan, domain, subscription or paid automation used.
- [x] CI rerun after the documentation batch: GitHub Actions run #198 passed install, typecheck, tests and production build on commit 50e22d34c1c1404c1e7f1715898aec2efb184924.

## 1. Data and source verification — blocking

- [ ] Complete the actual JAMB IBASS selection for FUHSI → Biochemistry → UTME and record the exact result for the programme's UTME subjects and O'Level requirements.
- [ ] Owner reviews the original FUHSI admissions and programme sources and confirms the evidence is acceptable. Do not treat the arithmetic fixture as approval to publish.
- [ ] Do not publish FUHSI's 2026/2027 formula as a current live-cycle formula: the 2026/2027 application portal is closed. Wait for a new official cycle notice/formula before populating a live record.
- [ ] Identify a small initial set of programmes whose current-cycle UTME, O'Level and aggregate rules are all supported by the app and independently confirmed from official sources.
- [ ] For every programme, verify institution identity, official course name/aliases, campus/variant, currently offered status, minimum UTME score, exact four UTME subjects, O'Level credit subjects, accepted exam bodies, sitting/body-combination policy, admission cycle and source publication/checked dates.
- [ ] For every aggregate formula, verify all components, weights, maximum scores, transformations, exact O'Level subjects counted, grade mapping, sitting treatment, rounding and eligibility gates separately. If any part is missing, do not publish a formula.
- [ ] Exclude any rule shape not supported by the current O'Level checker (pass-only requirements, subject alternatives, subject-specific thresholds or complex exam-body/sitting combinations) until the code supports it.
- [ ] Add only records the owner has personally reviewed in the admin interface. Keep the catalogue intentionally small rather than padding it with uncertain institutions.

## 2. Application and admin acceptance — blocking

- [ ] Run a complete candidate journey on a real mobile browser: homepage → Finder with/without course → matched programme → Requirements Checker → Aggregate Calculator.
- [ ] Verify English is compulsory and exactly four distinct UTME subjects are required; test aliases, duplicate subjects, invalid scores and no-match states.
- [ ] Verify O'Level checks for one sitting, two sittings, one populated sitting, both populated sittings, best-grade selection, actual exam-body attribution, mixed-body allowed/blocked and missing/invalid grades.
- [ ] Verify aggregate calculations against at least two independently calculated fixtures for every supported formula type; test missing inputs, invalid scores, missing grades and formula-not-verified states.
- [ ] Verify Finder, Requirements and Aggregate resolve one consistent latest cycle and never fall back to older rules when the newest cycle is incomplete.
- [ ] Verify notice dates, deadlines, expired/withdrawn status, source links and passed-deadline suppression. Confirm that a possible extension is not assumed without checking the official source.
- [ ] Verify WhatsApp gate only blocks Admission Updates, clearly explains its honour-system nature, unlocks after the visitor returns, and resets after reload. Core tools must remain open.
- [ ] Verify candidate inputs stay out of D1, URLs, local/session storage, analytics and logs; verify a reload clears all in-memory candidate inputs.
- [ ] Verify direct section URLs and browser Back/Forward, narrow screens, Android keyboard behavior, empty/loading/error states, keyboard navigation, labels, focus visibility and screen-reader announcements.
- [ ] Verify admin can create, edit, preview, archive and restore intended records; verify source provenance, cycle, dates and campus variants survive edits.
- [ ] Verify unauthorized users cannot load admin data or call admin APIs; only the exact administrator email can pass Access; verify same-origin checks and audit entries for successful writes.
- [ ] Verify duplicate institution/course identities are rejected even under case/whitespace variants.

## 3. Cloudflare release setup — blocked until a safe release candidate exists

- [ ] Confirm the Worker is built from the intended development commit and D1 binding points to jamb-match-hub-db.
- [ ] Confirm the real deployed Worker hostname. Do not guess or pre-create Access applications against a placeholder hostname.
- [ ] Deploy only after a verified starter dataset and all pre-deployment checks are complete.
- [ ] Create Access applications scoped only to /admin* and /api/admin/* on the JAMB Match Hub hostname. Do not protect public candidate routes or any other Worker.
- [ ] Add a single allow policy for the confirmed administrator email oluwafemimayowa480@gmail.com.
- [ ] Configure Worker secrets ACCESS_TEAM_DOMAIN, ACCESS_AUD and ADMIN_EMAILS from the actual Access application details. Never commit secrets.
- [ ] Confirm no Cloudflare paid usage, paid subscription or billing upgrade is required. Stop if the free route is unavailable; simplify rather than spend.

## 4. Live smoke tests — blocking before public launch

- [ ] Test GET /api/health and all public API endpoints on the deployed hostname.
- [ ] Test Finder, requirements and aggregate endpoints against only the verified starter records.
- [ ] Test Admission Updates with current, updated, expired, withdrawn, deadline-passed and no-deadline examples.
- [ ] Test Access login, allowed admin email, denied other email, unauthenticated API calls, same-origin write enforcement and audit writes.
- [ ] Confirm static assets, SPA routes, refresh, direct links, HTTPS and mobile performance work on a low-end Android device and a slow connection.
- [ ] Confirm error handling when D1 is unavailable or daily free-tier quotas are exhausted; do not suggest an upgrade.
- [ ] Confirm no debug endpoints, secrets, stack traces or candidate input values are exposed.

## 5. Release decision

- [ ] Owner confirms the initial live records and public-facing admission information are accurate.
- [ ] Confirm the public disclaimer makes clear that matches and aggregates are guidance, not admission offers or guarantees; candidates must follow official institution/JAMB instructions.
- [ ] Confirm Privacy notice explains temporary processing, no accounts, no candidate-record retention, limited aggregate analytics and the WhatsApp gate's honour-system behavior.
- [ ] Re-run GitHub Actions on the final release candidate and require install, typecheck, tests and production build to pass.
- [ ] Keep all work on development until the owner explicitly authorises merging to main.
- [ ] Publish only after every blocking item above is checked. Announce the site with its actual Worker URL and official-source caveat.

## 6. After launch

- [ ] Check official sources before adding or changing a programme, formula or notice.
- [ ] Recheck dates and deadlines; hide notices that have passed until extensions/replacements are verified.
- [ ] Do not automatically roll admission rules or formulas into a new cycle.
- [ ] Monitor free-tier usage and failures. Reduce query load or disable nonessential features if needed; never upgrade or spend.
- [ ] Owner returns only when an admin edit is needed; do not create recurring maintenance obligations or candidate accounts.

## Explicitly not authorised

- No merge to main without the owner's explicit instruction.
- No public deployment before data, security and acceptance gates pass.
- No publishing unverified or historical-cycle admission data as current.
- No paid service, domain, upgrade, subscription, trial or paid browser automation.
- No JAMB Match Hub integration into ÑØVÃ ACE JAMB.
