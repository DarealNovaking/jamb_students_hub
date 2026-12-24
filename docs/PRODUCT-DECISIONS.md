# Product Decisions Log

This file records decisions made during JAMB Match Hub idea refinement. New decisions should be appended with a date and should supersede earlier decisions explicitly when the product direction changes.

## Project identity and boundaries

- The GitHub repository is named **JAMB Student Hub** (repository slug: jamb_students_hub).
- The product concept is currently referred to as **JAMB Match Hub**. Repository naming and product naming are separate; do not assume one renames the other.
- JAMB Match Hub is a completely separate project from **ÑØVÃ ACE JAMB**. Never merge, integrate or position it as an extension of ACE.
- The project should remain simple, lightweight, mobile-friendly and highly effective — not a large platform.

## Confirmed feature decisions

- **Admission Finder:** Option C was selected. Support both searching by a preferred course and exploring matching courses/institutions from score and UTME subjects.
- **Aggregate Calculator:** included. Use a staged, evidence-led approach (see below).
- **Requirements Checker (O'Level):** included.
- **Requirements Checker (UTME subject combination):** included.
- **Admission News:** included as a small, curated section. The owner is responsible for its editorial direction and oversight, including verification, accurate summaries, source links and keeping time-sensitive updates current.

## Aggregate Calculator — scope decision

- The Aggregate Calculator calculates institution-specific admission aggregates using the selected institution's actual, current and verified formula. It is not an admission-probability predictor.
- For screening-based institutions, collect JAMB score and the relevant UTME/O'Level information required by that institution's method. For Post-UTME institutions, collect JAMB score, Post-UTME score and any other components required by that institution's formula.
- Do not introduce generic admission probability estimates. Eligibility requirements must be distinguished from aggregate components.
- Each institution's formula and required inputs must be maintained separately. If the applicable formula cannot be verified, do not calculate or invent an aggregate.
- Do not manufacture formulas, weights, component values or aggregate scores.
- Clearly distinguish eligibility checks from aggregate calculations. A calculated aggregate is not an admission guarantee.
- The calculator may use the shared O'Level and UTME requirements data; the standalone Requirements Checker (O'Level) remains an independently useful feature.
- The Aggregate Calculator supersedes the previously proposed Admission Chances Calculator. It uses institution-specific screening or Post-UTME formulas and requests only the inputs required by the selected institution.
- The owner approved the Requirements Checker O'Level function on 2026-12-19, including both proposed checking modes, WAEC/NECO/NABTEB support, one/two-sitting handling, subject-by-subject entry, validation, outputs and safeguards.
- The owner approved the Requirements Checker UTME subject-combination function on 2026-12-19. It must consider both JAMB's general subject-combination guidance and the selected institution's officially published requirements. Institution-specific requirements may differ, but the checker must not assume that every institution differs or that all institutions are identical. If institution-specific information cannot be verified, any general guidance must be clearly labelled as general and not institution-confirmed.
- The owner approved the Admission News blueprint on 2026-12-19. It will be a small curated section, not a separate news portal. The owner is in charge of its editorial direction and oversight; announcements must be verified, accurately summarized, linked to their original sources and monitored for changes or expired deadlines.

## Confirmed exclusions

- Shareable result cards: removed entirely.
- CAPS Status Explainer: removed.
- Countdown feature: excluded.
- Separate heavy news portal: excluded.
- Unnecessary accounts, sign-in requirements and oversized dashboards: avoid.
- WhatsApp channel integration is an important part of the platform's access strategy. Selected features/resources will be gated behind joining the official channel; exact gates and membership-verification method remain to be defined.

## Supporting functionality

- Important WhatsApp channel integration, including channel-join gates for selected features/resources. The owner approved a friendly, value-led approach on 2026-12-19: explain genuine reasons and benefits for joining; do not make the invitation feel forced, aggressive, guilt-driven or deceptive. Keep ungated website tools accessible.
- Minimal admin/data-management interface, approved on 2026-12-19: a private area focused on shared database management and Admission News management, with clear sections, simple forms, search, deletion confirmation and news preview. Only authorised administrators may access it; exact access arrangements will be decided during technical planning.
- Basic website analytics, using aggregate and privacy-conscious usage metrics without collecting candidate names, JAMB numbers or O'Level results for analytics.
- Cross-feature flows approved on 2026-12-19: tools may pass relevant selections and inputs to one another as optional conveniences. Carry-over is temporary for the current website visit/session only. When the candidate exits, this temporary information is cleared; the next visit starts fresh. No candidate accounts, profiles or persistent personal records.
- Supporting website features approved on 2026-12-19: basic analytics and a homepage that gives prominence to the Matcher, clear access to the other tools, a small Admission Updates section, a simple footer and a visible but friendly/value-led WhatsApp invitation.

## Data and trust principles

- Prefer a central institution/course requirements dataset reused across relevant tools.
- Avoid entering and maintaining the same requirement independently in multiple features.
- Separate hard eligibility rules from historical competitiveness estimates.
- Never promise admission or present an estimate as a guarantee.
- Use credible, verifiable and dated sources. Identify the source year and limitations of historical data.
- If a requirement cannot be verified, say so rather than inventing an answer.

## Product-wide access and freshness decisions

- Candidates must not be asked to select an admission session. The website should automatically use the latest applicable verified admission information and identify the applicable cycle/year in results where useful.
- Do not require user registration, login or user profiles. Information entered into a tool is only for performing that check, not for creating a profile.
- WhatsApp channel membership will be required for access to selected features/resources. The exact gated items and verification mechanism remain to be decided during the relevant feature reviews.

## Process decisions

- Current stage is idea refinement and product definition.
- First define each tool's inputs, processing and outputs.
- Next define data sources, verification, maintenance and update procedures.
- Then agree website structure and design.
- Discuss technology, hosting and deployment only after product planning.
- Begin development only after those discussions and decisions.
- Do not start coding or deployment prematurely.

## Open questions

These are not decisions yet and must not be treated as settled:
- Exact input fields, validation and result layouts for each tool.
- Which official and institution-level sources will be accepted for each data field.
- How historical admission information will be collected, dated and evaluated.
- How often data and admission news will be reviewed and updated.
- Exact admin permissions and workflow.
- Final homepage layout and visual identity.
- Exact features/resources that will be gated behind WhatsApp channel membership and how membership will be verified.
- Remaining Stage 5 readiness checks and initial verified dataset approval (see the current roadmap and technology plan).

## Change log

- 2026-12-17 — Initial repository documentation created from the decisions established during product refinement.
- 2026-12-17 — Confirmed a staged approach for the Aggregate Calculator: start with verified eligibility and published aggregate formulas; add historical competitiveness assessment only when credible data is available.

- 2026-12-19 — Approved the Aggregate Calculator functional blueprint. Confirmed no candidate-facing admission-session selection, no user accounts/profiles, and WhatsApp channel gating for selected features/resources.
- 2026-12-19 — Approved the Requirements Checker (O'Level) functional blueprint in full.
- 2026-12-19 — Approved the Requirements Checker (UTME subject combination) functional blueprint, including cross-checking JAMB guidance against institution-specific official requirements and clearly labelling unverified institution-specific information.
- 2026-12-19 — Approved the Admission News blueprint. Confirmed the owner is in charge of its editorial direction and oversight, with source verification, accurate summaries and ongoing review of time-sensitive announcements.
- 2026-12-19 — Approved one central shared database for institution, course and admission requirements. Simplified data governance: the owner personally verifies information before adding or changing it; no elaborate multi-status verification workflow. Keep basic source and applicable year/session details where relevant.
- 2026-12-19 — Approved the minimal admin interface: separate database-management and news-management responsibilities, straightforward forms and search, confirmation before deleting important records, news preview, and authorised-administrator-only access. Exact admin access arrangements will be decided during technical planning.
- 2026-12-19 — Approved supporting website features, basic privacy-conscious analytics and the proposed homepage direction. Clarified that WhatsApp channel invitations must communicate genuine benefits in a friendly, value-led way and must not feel forced or coercive. Selected resources/features may remain gated; exact gates and membership verification are still open.
- 2026-12-19 — Approved optional cross-feature navigation and temporary carry-over of relevant candidate inputs between tools during one website visit/session. Candidate-entered information must be cleared when the candidate exits; a later visit starts fresh. No accounts, profiles or persistent candidate records.


## Product consolidation decision — 2026-12-19

- The candidate-facing product is consolidated into four sections: **Admission Finder**, **Aggregate Calculator**, **Requirements Checker** and **Admission Updates**.
- Admission Finder combines the previously named Course & Institution Matcher discovery workflows.
- Aggregate Calculator replaces Admission Chances Calculator. It calculates the aggregate using the selected institution's actual verified screening or Post-UTME formula. Screening institutions request the relevant JAMB, UTME and O'Level information required by their formula; Post-UTME institutions request JAMB, Post-UTME and any other required components. Eligibility checks are kept distinct from aggregate components. No generic admission probabilities or invented formulas.
- Requirements Checker combines the O'Level Checker and Subject Combination Checker as two functions within one section. Both remain usable independently and share the central requirements data.
- Admission Updates remains a small curated information section.
- All sections reuse one central institution/course/requirements dataset. Candidate information can carry across tools only during the current visit and is cleared on exit.


## Stage 2 data planning decisions and working rules — 2026-12-19

- Use JAMB IBASS as the primary starting point for general programme eligibility, O'Level requirements and UTME subject combinations; institution-specific current official notices and portals determine additional institution rules and aggregate methods.
- Secondary websites and social posts may help discover a notice but cannot be the sole source for a current requirement or aggregate formula.
- No uniform national cut-off or aggregate formula is assumed. Each institution/course/cycle must have its own verified method and components.
- Aggregate eligibility requirements must be stored separately from aggregate-score components. A required credit or minimum score does not automatically contribute points to the aggregate.
- The formula engine must represent component weights, scales, transformations, grade mappings, counted subjects, sitting bonuses/penalties, course variations and rounding rules when officially specified.
- Never carry a formula into a new admission cycle without current confirmation. If a current formula is unavailable or conflicting, do not calculate a guessed aggregate.
- The owner verifies information before adding or changing it. Retain source and applicable cycle/year metadata without building an elaborate verification workflow.
- Initial data coverage should be a manageable, carefully verified pilot and expand gradually rather than chasing a large institution count.
- Detailed working plan: `docs/DATA-SOURCES-AND-GOVERNANCE-PLAN.md`.


## Shared data model and formula schema checkpoint — 2026-12-19

- Defined one logical data model for institutions, programmes, admission cycles, source records, requirement rules, UTME subject combinations, aggregate formula versions/components and Admission Updates.
- Requirement rules and aggregate formula components are separate records. Minimum UTME scores, O'Level credits, sitting limits, first-choice conditions and CAPS upload rules do not contribute points unless the official formula explicitly says they do.
- Formula versions are scoped to institution/programme/cycle. A previous-cycle formula is historical and cannot power a current-cycle calculator without current confirmation.
- Formula records must include each input scale, component weight/points, transformation, O'Level grade mapping, exact subjects scored, sitting treatment and rounding/output scale where applicable.
- A formula is not calculator-ready merely because a notice publishes component weights. All scoring scales and transformations needed to reproduce the total must be known.
- Source conflicts are resolved by checking programme/campus/cycle scope, issuing authority, explicit corrections and direct clarification. Conflicts inside one official document are also recorded; do not silently choose a convenient interpretation.
- Pilot candidates for data-model testing: FUSTECH Epe, KWASU, UNILORIN, FUTA and UNILAG. This is not a claim that all five are ready for live calculators. FUSTECH is a promising first formula candidate after programme-level subject requirements and the sitting-rule ambiguity are checked; KWASU and UNILORIN need their complete O'Level scoring mappings confirmed; FUTA and UNILAG demonstrate unavailable/current-cycle formula safeguards.
- Live calculator activation requires a complete current-cycle formula and verified programme-level inputs. If not complete, show formula unavailable/incomplete and do not calculate.
- Detailed schema: `docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md`. Updated source/conflict and maintenance plan: `docs/DATA-SOURCES-AND-GOVERNANCE-PLAN.md`.
- Stage 2 remains in progress. Do not begin UX planning until at least one candidate launch programme's full current-cycle data is verified and the practical update rhythm is documented.


## Data maintenance cadence and pilot guardrails — 2026-12-19

- Owner review rhythm: monthly official-source sweep outside active admission periods; one or two checks weekly for pilot institutions during active screening periods; weekly review of published time-sensitive Admission Updates; immediate recheck when an official correction/extension/withdrawal is reported.
- A passed deadline does not automatically mean a notice is expired; check whether an official extension or replacement exists.
- FUSTECH Epe is a useful formula and programme-requirement schema test case, but its undergraduate portal currently displays no active 2026/2027 session. Do not treat it as a live current-cycle calculator launch until an active applicable cycle is confirmed.
- No institution is yet approved as a live calculator launch candidate solely from the research examples. A live calculator requires a complete current-cycle formula, verified programme-specific scored subjects and eligibility rules, and a reproducible test calculation.


## UX and technology planning checkpoint — 2026-12-19

- Stage 3 UX baseline is complete and documented in `docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md`. It includes low-end Android/slow-network behaviour, accessibility, freshness and error states, session-only input handling and 23 acceptance checks.
- Stage 3 completion does not depend on completing the external JAMB IBASS pilot cross-check. That check remains a Stage 2 data activation dependency.
- Historical note: the initial Stage 4 recommendation was React + TypeScript + Vite with Supabase Postgres/Auth and Netlify. This recommendation was superseded by the owner's permanent zero-spend decision and the later Cloudflare architecture selection documented below. It is not the active architecture.


## Owner's permanent zero-spend decision — 2026-12-19

- **Permanent zero-spend rule:** The owner will not spend any money on JAMB Match Hub, now or in the future. This applies to development, hosting, database, authentication, domain, email, analytics, backups, integrations and maintenance. No paid plan, subscription, renewal, temporary credit or future upgrade may be assumed.
- **Launch-and-leave operating model:** The owner intends to build and launch the website, then leave it running. The owner may return to the private admin page for edits only when they personally choose to. The product must not depend on a recurring paid service or routine owner activity to remain available.
- **Free address:** Use a provider-issued free subdomain unless a suitable domain is already available to the owner at no cost. Purchasing or renewing a custom domain is out of scope.
- **Freshness honesty:** Since the owner does not intend to maintain a frequent update schedule, current-cycle claims and Admission Updates must display their last-checked/source dates and must not remain labelled current after their validity is uncertain. Where freshness cannot be established, show a clear limitation or suppress the item.
- **Feature trade-off:** Any feature that cannot be operated safely within permanent free allowances and the low-maintenance model must be simplified, deferred or removed rather than introducing a cost.


## Superseding architecture decision — 2026-12-20

- The Supabase/Netlify recommendation above is historical and no longer applies. The selected architecture is React + TypeScript + Vite, Cloudflare Workers with Workers Static Assets, Cloudflare D1, and Cloudflare Access for path-scoped admin protection.
- The project remains permanently ₦0/$0. Use the provider-issued `workers.dev` address; no custom domain, paid upgrade, subscription or paid integration is permitted.
- The D1 database and initial schema have been created/applied. Cloudflare Zero Trust onboarding is complete. The Worker is not deployed yet, so Access applications and Worker secrets are intentionally deferred until the real Worker hostname exists.
- The private `development` branch contains the implementation. Continue development and security testing there; do not merge to `main` without explicit owner authorisation.
- Admin access is limited to the sole authorised email recorded in `docs/ADMIN-ACCESS-SETUP.md`. Only `/admin*` and `/api/admin/*` should be protected; public candidate routes remain public.
- Current implementation and deployment status are maintained in `docs/PLANNING-ROADMAP.md`, `docs/TECHNOLOGY-AND-OPERATIONS-PLAN.md` and `docs/DEVELOPMENT-LOG.md`.


## WhatsApp gate decision — 2026-12-24

- The **Admission Updates** feed is the only candidate-facing section gated by the WhatsApp channel invitation. Admission Finder, Aggregate Calculator and Requirements Checker remain available without joining.
- The gate opens the official channel in a new tab and then offers an explicit “I've joined — continue” action. Unlock state exists only in application memory for the current visit; reload/closing the tab resets it. No account, phone number, candidate identity or persistent browser storage is used.
- This is an **honour-system, one-visit gate**, not verified membership. The website must say so plainly. Do not claim that a visitor's follow status has been checked or use unofficial scraping, device fingerprinting, WhatsApp login collection or paid third-party verification.
- Rationale: WhatsApp Channels are a public broadcast surface and the ordinary channel link does not return a trustworthy membership confirmation to this website. The owner prioritises zero spend and no candidate accounts, so a genuine automatic verification integration is not assumed. Official WhatsApp channel information: https://faq.whatsapp.com/1170535238421230/?helpref=hc_fnav.
- This gate is a gentle channel-growth step, not a security boundary. Public notice data must not be treated as confidential or protected by the gate.
