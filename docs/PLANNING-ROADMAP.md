# Planning Roadmap

The project is intentionally being planned before implementation. Work through these stages in order.

## Stage 1 — Functional blueprint (current)

Define each of the five core tools in practical terms:
- Candidate inputs.
- Validation and decision rules.
- Data the tool needs.
- Processing and matching logic.
- Results shown to the candidate.
- Explanations, warnings and edge cases.

The Course & Institution Matcher has been worked through as the first feature. Its two supported workflows are agreed:
- Search using a preferred course, JAMB score and four UTME subjects.
- Explore possible courses and institutions using JAMB score and four UTME subjects, without choosing a course first.

The Admission Chances Calculator, O'Level Checker, Subject Combination Checker, Admission News, shared central database approach, minimal admin interface, supporting website features and cross-feature flows have now been reviewed and approved, including their proposed inputs, processing, result categories/details and safeguards. Admission News will remain a small curated section, with the owner responsible for editorial direction and oversight, verification, accurate summaries and monitoring updates. The Subject Combination Checker must consider both JAMB's general guidance and the selected institution's official requirements, clearly distinguishing general guidance from institution-confirmed rules. Its agreed direction is staged: begin with verified eligibility checks and aggregate calculations where an institution publishes a verifiable formula; add historical competitiveness context only when credible, dated data is available.

Product-wide corrections approved during review: candidates will not select an admission session; the website will automatically use the latest applicable verified information. No user registration, login or profiles will be required. WhatsApp channel integration is important, and selected features/resources will be gated behind joining the channel. Invitations must explain genuine benefits in a friendly, value-led way and must not feel forced; exact gates and membership verification remain to be defined. Basic analytics should be aggregate and privacy-conscious. Cross-feature selections may carry over temporarily during one website visit/session only; exiting clears the temporary information, and a later visit starts fresh.

## Stage 2 — Data requirements and governance

For every required data field, define:
- Source and authority.
- Whether the value is official, historical or estimated.
- Applicable academic/admission year.
- Verification method.
- Update frequency and responsible admin workflow.
- How missing, conflicting or outdated information is handled.

Design one central institution/course/admission-requirements database so the same records power multiple tools. Keep data governance lightweight: the owner verifies information before adding or changing it, with basic source and applicable year/session details retained where relevant. Do not build an elaborate verification-status workflow.

## Stage 3 — Website structure and user experience

Agree:
- Homepage structure.
- Navigation and tool entry points.
- Mobile-first layouts.
- Input and result screens.
- Admission News presentation.
- Optional WhatsApp link placement.
- Minimal admin/data-management experience.

## Stage 4 — Technology and operations

Only after the product, data and experience are sufficiently defined, discuss:
- Frontend/backend approach.
- Database and content management.
- Security and admin access.
- Hosting, domain and deployment.
- Costs, maintenance, backups and monitoring.

No hosting or deployment choice is finalized.

## Stage 5 — Development and testing

Begin implementation only after the preceding planning stages are discussed and approved.

Testing should cover:
- Correctness of course/institution matching.
- UTME subject validation.
- O'Level rule handling.
- Admission-chance explanations and safeguards.
- Data freshness and source traceability.
- Mobile usability, accessibility and performance.
- Admin publishing and data-update workflows.

## Current checkpoint

**Completed:** Initial concept scope and major product boundaries recorded; Course & Institution Matcher workflows agreed; Admission Chances Calculator, O'Level Checker, Subject Combination Checker and Admission News functional blueprints approved; central shared database approach approved with simplified owner-led verification; minimal admin interface, supporting website features and cross-feature flows approved; temporary cross-tool carry-over is limited to one website visit/session and clears on exit; product-wide principles reviewed and approved with corrections.  
**In progress:** Final consolidated functional blueprint review and confirmation before moving to Stage 2.  
**Not started:** Hosting/deployment selection and application development.
