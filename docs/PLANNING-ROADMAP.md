# Planning Roadmap

JAMB Match Hub is being planned before implementation. Keep it lightweight, mobile-friendly and focused on helping Nigerian UTME candidates find suitable options, check requirements, calculate institution-specific aggregates and follow verified admission updates.

## Stage 1 — Functional blueprint

**Status: COMPLETE — approved 2026-12-19.**

The approved candidate-facing product has four sections:

1. **Admission Finder** — discover suitable courses and institutions using JAMB score and four UTME subjects, either by searching a preferred course or exploring possible options.
2. **Aggregate Calculator** — calculate the aggregate using the selected institution's actual, latest applicable verified admission formula. Screening-based institutions request the inputs their formula requires; Post-UTME institutions request their actual scoring components. Eligibility requirements are distinct from aggregate components. Never invent formulas or admission probabilities.
3. **Requirements Checker** — two independently usable functions: UTME subject-combination checking and O'Level result checking.
4. **Admission Updates** — a small curated section for verified JAMB and institution announcements, screening/Post-UTME notices, admission lists and deadlines. The owner directs and oversees its editorial content.

The sections reuse one central institution/course/requirements dataset rather than maintaining duplicate requirements. No candidate registration, login or profiles. No candidate-facing admission-session selection; automatically use the latest applicable verified information. Relevant candidate inputs may carry across sections during one visit only and must be cleared on exit.

Supporting decisions: simple private admin area; owner verifies information before adding/changing it; friendly value-led WhatsApp invitation with selected gates only for additional resources; basic aggregate/privacy-conscious analytics; mobile-first homepage. JAMB Match Hub remains fully separate from ÑØVÃ ACE JAMB.

## Stage 2 — Data sources, requirements and maintenance

**Status: IN PROGRESS — one pilot verification and launch-data decisions remain.**

The shared logical data model and formula schema are documented in `docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md`. The source hierarchy, conflict handling, admin source-capture process and owner update rhythm are documented in `docs/DATA-SOURCES-AND-GOVERNANCE-PLAN.md`.

Key rules:
- JAMB IBASS is the starting point for national/programme-level eligibility, O'Level and UTME subject-combination guidance.
- Current institution-specific official notices and admissions portals establish institution-specific requirements and aggregate formulas.
- Secondary websites and social posts can help discover a notice but cannot be the sole source for a current rule or formula.
- No uniform national institutional cut-off or aggregate formula is assumed.
- Minimum UTME scores, O'Level credits, sitting limits and other eligibility conditions are stored separately from aggregate scoring components.
- Never carry a formula into a new cycle without current confirmation. If a required component, scoring scale or transformation is missing, do not calculate a guessed aggregate.
- Owner verifies information before adding/changing it. Keep source, cycle and checked-date evidence without an elaborate review bureaucracy.
- Begin with a small, carefully verified programme set and expand gradually.

**Pilot candidate:** FUHSI B.Sc. Biochemistry, 2026/2027. FUHSI's official admissions page publishes a reproducible 70/30 UTME/O'Level formula, grade points, five scored O'Level subjects and a worked example. The programme's requirements are also documented. However, the interactive JAMB IBASS cross-check has not been completed and owner source review remains outstanding. This is a formula-complete candidate, not yet an approved live calculator programme.

The FUHSI application portal's current status is time-sensitive. A previous check found it displaying 2026/2027 registration instructions; recheck the live portal and its official notices before publishing any claim that registration is open or closed. Do not confuse a published formula/cut-off reference with an open application or admission guarantee.

Remaining Stage 2 work:
- Complete the actual IBASS selection/check for the FUHSI Biochemistry programme, or explicitly document the limitation and exclude the programme from launch until independently resolved.
- Owner reviews the source evidence and worked formula test.
- Settle the small initial institution/programme dataset and the owner correction/update routine.
- Ensure every launch record has source, applicable cycle and checked date.

## Stage 3 — Website structure and user experience

**Status: COMPLETE — UX planning baseline documented 2026-12-19.**

The complete mobile-first UX plan is in `docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md`. It defines the homepage and compact navigation; both Admission Finder journeys; institution-specific Aggregate Calculator inputs, outputs and failure states; independent UTME and O'Level checker flows; curated Admission Updates; session-only candidate input continuity; non-obstructive WhatsApp invitations and honest self-confirmation gates; and the minimal private admin experience.

The plan also specifies low-end Android/slow-network requirements, accessibility, data freshness, empty/error states, reset behaviour, privacy constraints and 23 UX acceptance checks. Visual styling and detailed mockups are deferred until implementation planning is complete.

The FUHSI IBASS cross-check is a Stage 2 data-verification dependency and does not block completion of the UX baseline. No programme is live-calculator approved until its own verification and owner review are complete.

## Stage 4 — Technology and operations

**Status: IN PROGRESS — architecture recommendation and security/operations baseline documented.**

See `docs/TECHNOLOGY-AND-OPERATIONS-PLAN.md`.

Recommended starting stack:
- React + TypeScript + Vite frontend.
- Supabase Postgres for the shared relational admissions dataset.
- Supabase Auth for invited/authorised admins only; no candidate accounts.
- Netlify static hosting connected to the private GitHub repository.
- Dedicated JAMB Match Hub domain.

The technology plan now includes public-read/admin-write boundaries, RLS and least-privilege requirements, candidate-input privacy, a security threat-control matrix, admin accountability, environment separation, deployment checks and backup/recovery policy.

Current provider check (2026-12-19): Supabase Free is suitable for development/testing but pauses inactive projects and does not include automatic backups. Supabase Pro currently starts at US$25/month and includes daily backups retained for seven days. Netlify currently lists a $0 Free plan with deploy previews and custom-domain support. Recheck exact quotas, pricing and terms before provisioning. Do not mistake a free development setup for a production recovery plan.

Stage 4 exit criteria:
- Owner confirms the recommended stack or selects an alternative.
- Public-read/admin-write access design is reviewed and database security tests are defined.
- Admin invitation, revocation and account-protection procedure is agreed.
- Backup/restore and deployment rollback are practical and tested.
- Current provider pricing/limits and domain costs are checked.
- Production privacy and candidate-input rules are included in implementation tests.
- Stage 2 pilot verification is complete, or the initial release explicitly withholds calculator results for unverified programmes.

No services have been provisioned and no application code is authorised yet.

## Stage 5 — Development and testing

Begin implementation only after the preceding planning is sufficiently complete. Test institutional formula accuracy, source freshness, course matching, UTME/O'Level rules, missing/conflicting data handling, privacy/session clearing, admin workflows, database access controls, mobile usability, accessibility, backup restoration and performance.

## Current checkpoint — 2026-12-19

**Completed:** Stage 1 functional blueprint; Stage 3 UX baseline.

**Active:** Stage 2 data verification and Stage 4 technology/operations planning can proceed in parallel. Stage 2's FUHSI IBASS cross-check, owner source review and launch dataset remain open. Stage 4's recommended stack, security model, provider cost/backup comparison and operational controls are documented but not owner-approved.

**Not started:** Infrastructure provisioning, application development and deployment.

**Next:** Complete the Stage 4 security and recovery design, then present only the few genuine owner decisions: technology stack, domain and initial authorised admin list. Keep the FUHSI IBASS verification as an explicit gate before enabling its calculator.


## Owner's permanent zero-spend decision — 2026-12-19

**This decision supersedes every earlier suggestion that assumed a paid production plan or custom domain.**

- JAMB Match Hub has a permanent **₦0/$0 total-spend ceiling**. No current or future payment, subscription, renewal, paid tier, domain purchase, paid integration or upgrade is allowed.
- The technical architecture must be selected from sustainable free services only. Free trials and promotional credits do not qualify.
- A provider-issued free subdomain is acceptable and is the default unless the owner already has a domain available at no cost.
- The owner plans to launch the site and then leave it running, returning to the admin page only when they personally decide to make edits. The solution must minimise recurring owner tasks and must not depend on paid upkeep.
- The previous Supabase Pro recommendation and any paid production upgrade path are withdrawn. Supabase Free and Netlify Free are not automatically approved either; their pause behaviour, quotas, auth support, backups and unattended availability must be checked against this constraint.
- Data freshness safeguards become more important under this operating model: show last-checked dates, do not label stale notices as current, and suppress claims whose validity cannot be maintained.
- Development remains blocked until a free-only architecture and recovery approach are selected. Do not ask the owner to approve a paid alternative; paid alternatives are outside the project.

## Development commencement correction — 2026-12-19

The owner confirmed that implementation should begin. Stage 5 is now **IN PROGRESS**. This supersedes earlier wording in this planning record that said no code was authorised or that development remained blocked.

Initial work completed on the `development` branch:
- Created a React + TypeScript + Vite application foundation and responsive first homepage.
- Added the four section entry points and the first Admission Finder input shell.
- Added a Cloudflare Worker API shell and Workers Static Assets configuration.
- Created the Cloudflare D1 database `jamb-match-hub-db` and applied the initial shared-data schema.
- Committed the initial code foundation to the private GitHub repository's `development` branch.

The selected implementation direction is Cloudflare Workers + Workers Static Assets + D1, with a free provider-issued `workers.dev` address. No paid domain or service is permitted. The Worker has not yet been deployed; the website is not yet production-ready.

Stage 2 remains an independent data-quality gate: any programme without fully verified current requirements/formula stays unavailable for definitive calculation. This does not block development of the rest of the product.

Next implementation priorities: validate the build, complete the shared data access layer and requirement-matching engine, implement the formula engine with tests, connect Admission Updates, then implement and security-test the private admin workflow before deployment.
