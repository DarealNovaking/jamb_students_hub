# Planning Roadmap

JAMB Match Hub is being planned before implementation. Keep it lightweight, mobile-friendly and focused on helping Nigerian UTME candidates find suitable options, check requirements, calculate institution-specific aggregates and follow verified admission updates.

## Stage 1 — Functional blueprint

**Status: COMPLETE — approved 2026-12-19.**

The candidate-facing product has four sections:

1. **Admission Finder** — discover suitable courses and institutions using JAMB score and four UTME subjects, either by searching a preferred course or exploring possible options.
2. **Aggregate Calculator** — calculate the aggregate using the selected institution's actual, latest applicable verified admission formula. Screening-based institutions request the JAMB, UTME and O'Level information their formula requires. Post-UTME institutions request JAMB, Post-UTME and any other required components. Eligibility requirements are distinct from aggregate components. Never invent formulas or admission probabilities.
3. **Requirements Checker** — combines two functions: UTME subject-combination checking and O'Level result checking. It can be used independently or reached from Admission Finder and Aggregate Calculator.
4. **Admission Updates** — a small curated section for verified JAMB and institution announcements, screening/Post-UTME notices, admission lists and deadlines. The owner directs and oversees its editorial content.

The sections reuse one central institution/course/requirements dataset rather than maintaining duplicate requirements. No candidate registration, login or profiles. No candidate-facing admission-session selection; automatically use the latest applicable verified information. Relevant candidate inputs may carry across sections during one visit only and must be cleared on exit.

Supporting decisions: simple private admin area; owner verifies information before adding/changing it; friendly value-led WhatsApp invitation with selected gates to be decided later; basic aggregate/privacy-conscious analytics; mobile-first homepage. JAMB Match Hub remains fully separate from ÑØVÃ ACE JAMB.

## Stage 2 — Data sources, requirements and maintenance (current)

Define the data foundation before design or coding:
- Institution and course catalogue: official names, campuses/variants, locations and course availability.
- UTME subject combinations: JAMB guidance and institution-specific official requirements.
- O'Level requirements: required subjects, grades/credits, accepted examination bodies and sitting combinations.
- Admission methods: identify whether each institution/course uses screening, Post-UTME or another method.
- Aggregate formulas: exact components, weightings, scoring scales, rounding rules and any course-specific variations.
- Minimum UTME scores and other mandatory eligibility conditions, kept separate from aggregate components.
- Admission notices: authoritative issuer, original link, dates, deadlines and current/expired/corrected status.
- Source hierarchy, applicable cycle/year, date checked, update triggers and a lightweight correction process.

The owner verifies information before adding or changing it. Retain source references and applicable cycle/year, but do not create an elaborate verification-status workflow. When a formula or requirement cannot be verified, mark it unavailable for calculation rather than guessing.

Initial research confirms JAMB IBASS as the starting point for general programme eligibility, O'Level and UTME subject-combination guidance. JAMB's published guidance also confirms that there is no uniform national institutional cut-off. Current institution notices demonstrate different aggregate methods; formulas must be collected and implemented individually.

The shared logical data model and formula schema are now documented in `docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md`. It covers institution/programme/cycle/source records, reusable requirement rules, formula versions and components, Admission Updates, source precedence, formula execution safeguards, five representative institution cases and pilot activation rules. The source/governance plan now includes practical conflict examples, an admin source-capture/test process and a manageable owner review rhythm (monthly outside active admission periods; weekly or twice-weekly during active periods). FUSTECH is a useful formula test case, but its portal currently shows no active 2026/2027 session, so no live calculator launch candidate has yet been approved.

## Stage 3 — Website structure and user experience

**Status: COMPLETE — UX planning baseline documented 2026-12-19.**

The complete mobile-first UX plan is in `docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md`. It defines the homepage and compact navigation; both Admission Finder journeys; institution-specific Aggregate Calculator inputs, outputs and failure states; independent UTME and O'Level checker flows; curated Admission Updates; session-only candidate input continuity; non-obstructive WhatsApp invitations and honest self-confirmation gates; and the minimal private admin experience.

The plan also specifies low-end Android/slow-network requirements, accessibility, data freshness, empty/error states, reset behaviour, privacy constraints and 23 UX acceptance checks. Visual styling and detailed mockups are deferred; they are not prerequisites for choosing the technology architecture.

The FUHSI IBASS cross-check remains a Stage 2 data-verification dependency and does not block completion of the UX baseline. No programme is live-calculator approved until that check and owner source review are completed.

## Stage 4 — Technology and operations

After product, data and UX planning, choose the frontend/backend, database, admin access/security, hosting/domain, backups, monitoring, maintenance and costs. No hosting or deployment choice is finalized.

## Stage 5 — Development and testing

Begin implementation only after the preceding planning is sufficiently complete. Test institutional formula accuracy, source freshness, course matching, UTME/O'Level rules, missing/conflicting data handling, privacy/session clearing, admin workflows, mobile usability, accessibility and performance.

## Current checkpoint

**Completed:** Product scope and boundaries; consolidated four-section functional blueprint; institution-specific Aggregate Calculator direction; central shared data approach; no-account/session-only candidate experience; supporting admin, WhatsApp, analytics and Admission Updates direction.

**Current:** Stage 2 — source hierarchy, shared logical data model, aggregate formula schema, representative formula translations, pilot candidate set, conflict handling and admin source-capture/test process are documented in `docs/DATA-SOURCES-AND-GOVERNANCE-PLAN.md` and `docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md`. FUHSI B.Sc. Biochemistry is the strongest formula-complete pilot candidate, but the interactive JAMB IBASS cross-check and owner source review remain outstanding. Stage 2 also requires finalising the small launch programme list and operational update/correction routine.

**Completed:** Functional blueprint and UX planning baseline.

**Current:** Stage 4 — initial technology and operations recommendation documented in `docs/TECHNOLOGY-AND-OPERATIONS-PLAN.md`. The proposed baseline is React + TypeScript + Vite, Supabase Postgres/Auth for shared admissions data and private admin access, and Netlify static hosting. This remains a recommendation pending owner confirmation, security design review and current provider-plan checks.\n\n**Not started:** Application development and deployment.


### Follow-up research checkpoint — 2026-12-19

A fresh official-source re-check found that FUSTECH's undergraduate portal exposes programme-level UTME/O'Level requirements for 34 programmes, but its one-sitting rule conflicts with a reminder in its guidelines about uploading first and second sitting results. Its portal also reports no active 2026/2027 session. KWASU's 2026/2027 notice confirms 70/30 but omits the grade conversion and exact scored-subject selection. UNILORIN's 2026/2027 notice confirms 50/30/20 and some programme-specific one-sitting conditions, but not all transformations needed to reproduce the aggregate. These findings are recorded in the source/governance plan. No live calculator programme is approved yet; do not guess missing scoring details.


### New pilot candidate identified — 2026-12-19

FUHSI's official 2026/2027 admissions page publishes a fully reproducible 70/30 UTME/O'Level formula, explicit grade points, the five O'Level subjects counted and a worked calculation. Its official B.Sc. Biochemistry programme page independently confirms the matching UTME and O'Level requirements. This is now the strongest first pilot candidate, pending a JAMB IBASS cross-check and owner verification. Its 2026/2027 application portal is closed to new applications, so any displayed formula and 50.3% Biochemistry cut-off must be clearly labelled as 2026/2027 reference information, not an open application notice or admission guarantee. Full evidence and test case are recorded in the source/governance plan and formula schema.


## Stage 3 — Website structure and user experience (completed 2026-12-19)

Stage 3 UX planning is complete while the final FUHSI IBASS cross-check remains open. The FUHSI 2026/2027 formula and programme requirements are sufficiently documented to design realistic screens and calculation flows, but the programme must not be activated in a live calculator until the IBASS check is completed and owner source review is recorded.

The initial UX plan is documented in `docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md`. It defines the mobile-first homepage, four-section navigation, both Admission Finder journeys, the institution-specific Aggregate Calculator flow, the independent Requirements Checker functions, curated Admission Updates, session-only carry-over, the minimal admin experience, and safe WhatsApp gate behaviour.

**Current:** Stage 4 technology and operations planning is now active. The initial architecture recommendation is documented in `docs/TECHNOLOGY-AND-OPERATIONS-PLAN.md`; it is not yet owner-approved and no services have been provisioned. Stage 2 remains an open data-verification dependency: complete the FUHSI IBASS cross-check and owner source review before activating that programme's calculator, and settle the small launch dataset and update/correction routine. Stage 3 UX is complete.

**Next:** Finish the security/access-control design, backup/restore and cost checks. Then present only the genuine owner decisions (stack/domain/admin access) before any provisioning or coding. No coding or deployment yet.
