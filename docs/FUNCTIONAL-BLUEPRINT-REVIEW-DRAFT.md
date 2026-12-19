# JAMB Match Hub — Functional Blueprint

> **Status: FUNCTIONAL BLUEPRINT SECTIONS REVIEWED — Product-wide principles, four main candidate-facing sections, shared data approach, Minimal Admin Interface, supporting website features and cross-feature flows approved; final consolidated blueprint review remains**
>
> This document consolidates proposed behaviour for all four agreed candidate-facing sections and the supporting website functions. It is intended to make one complete review possible. Suggestions in this document are not product decisions merely because they are written here. The project owner may accept, reject, amend or defer any item.
>
> Existing confirmed scope and decisions remain authoritative. In particular, the Admission Finder supports both agreed workflows, the Aggregate Calculator follows a staged evidence-led approach, and the four main candidate-facing sections remain separate tools that reuse shared verified data where appropriate.

## 1. Product-wide principles

**Review status: APPROVED WITH OWNER CORRECTIONS (2026-12-19).** The owner approved the section with these changes: no candidate-facing admission-session selection; automatically use the latest applicable verified information; WhatsApp channel integration is important and selected features/resources will be gated behind joining the channel (exact gates and verification method to be defined); no registration, login or user profiles. All other proposals in this section were approved.

- Keep the website lightweight, mobile-friendly, clear and useful to Nigerian UTME candidates.
- Use plain language and explain why a result was produced.
- Do not invent institution requirements, cut-offs, aggregate scores, dates or subject combinations.
- Every requirement or admission update should retain its source, applicable cycle/year and last-checked date. The owner verifies information before adding or changing it; no elaborate internal verification-status workflow is required.
- Distinguish official current requirements from historical information, estimates and unverified reports.
- Missing or conflicting data must be shown as unknown or requiring verification, never silently treated as a pass.
- Do not imply that matching a requirement or receiving a favourable assessment guarantees admission.
- Do not require user registration, login or account/profile creation. Some features or resources may be gated behind joining the official WhatsApp channel; the exact gated items and access-verification method will be defined in the relevant feature reviews.
- Avoid collecting personal information that is not necessary to perform the requested check.
- Reuse one central institution, course and requirements dataset rather than separately maintaining the same facts in multiple tools.

## 2. Admission Finder

**Purpose:** Help candidates discover institutions and courses that may fit their UTME profile.

### Agreed workflows

**A. Search by preferred course**
- Candidate chooses or searches for a preferred course.
- Candidate enters their JAMB score and all four UTME subjects.
- The tool returns institutions offering that course where the candidate's supplied UTME profile appears to meet the verified criteria being checked.

**B. Explore options**
- Candidate enters their JAMB score and all four UTME subjects without choosing a course first.
- The tool explores courses and institutions that may fit the profile.

### Proposed inputs

- JAMB score.
- Four UTME subjects.
- Preferred course (Workflow A only).
- Optional filters: institution type (federal, state or private), state, and a preferred institution or location.

The optional filters should narrow results, not change eligibility rules. Confirm whether all filters are useful before implementation. The candidate must not be asked to select an admission session; Admission Finder automatically uses the latest applicable verified information.

### Proposed processing

1. Validate the score and ensure four UTME subjects have been supplied.
2. Check that the course is offered by the institution for the latest applicable verified admission cycle.
3. Compare the score with the institution/course's published minimum where a current, credible value exists.
4. Compare the four UTME subjects with the applicable official subject requirements.
5. Check any other mandatory UTME-stage criteria that are explicitly part of the dataset.
6. Keep O'Level and other admission stages clearly separate unless the candidate opens the relevant checker or the product owner later approves a combined workflow.
7. Do not create a match from missing or unverified requirements.

### Result categories

- **Aggregate calculated:** show the institution-specific aggregate and its breakdown.
- **Eligibility requirement not met:** a verified mandatory requirement is not satisfied; explain this separately from the aggregate.
- **Additional input required:** the candidate has not supplied a component required by the institution's method.
- **Formula unavailable or unverified:** no reliable calculation can be made yet.

### Proposed result details

- Institution name, type and location.
- Course name.
- Published minimum score, if verified.
- Candidate's score and comparison.
- UTME subject-combination assessment.
- Applicable session/year.
- Short explanation of why the result appears in that category.
- Source and last-verified date.
- Any important requirement the Matcher did not assess.

### Edge cases and safeguards

- If a course is not offered, do not show it as a match.
- If a course's requirements differ by campus or programme variant, identify the correct variant or ask the candidate to clarify.
- If a cut-off is missing or old, do not reuse it as a current requirement without clearly labelling its year and status.
- If no results match, explain why and let the candidate adjust their score, course or filters.
- Never label a UTME-only match as an admission offer or guarantee.

## 3. Aggregate Calculator

**Review status: APPROVED (2026-12-19).** The owner approved all proposals in this section, including the staged evidence-led approach, proposed inputs, processing stages, result categories, result details and safeguards. Apply the product-wide corrections in Section 1: no candidate-facing session selection and no user accounts/profiles.

**Purpose:** Give candidates a careful assessment of their admission profile for a selected institution and course.

### Confirmed product direction

This feature should launch as a reliable admission assessment tool, not a comprehensive prediction engine. Begin with verified eligibility checks and aggregate calculations where an institution publishes a verifiable formula. Add historical competitiveness context gradually when credible, relevant and dated data is available. Do not manufacture probabilities or allow missing historical data to block useful checks.

### Inputs and institution-specific methods

- Institution and course.
- **Screening-based institutions:** JAMB score, required UTME subject information where the institution's formula uses it, and required O'Level subjects/grades/credits and sitting details where applicable.
- **Post-UTME institutions:** JAMB score, Post-UTME score and any other inputs explicitly required by that institution's published formula.
- The interface must identify the institution's method and request only the information needed for that formula. Do not ask every candidate for Post-UTME scores when the institution does not use them, or request O'Level grades as aggregate components when they are only eligibility requirements.

Do not request name, phone number, email, JAMB registration number or date of birth.

### Calculation process

1. Identify the latest applicable verified admission method for the selected institution and course.
2. Determine whether the institution uses screening, Post-UTME or another officially documented method.
3. Request only the components required by that institution's formula.
4. Check mandatory eligibility requirements separately from aggregate components. A requirement may determine eligibility without contributing points to the aggregate.
5. Apply the institution's verified formula and show the component breakdown and calculation.
6. If the formula or a required component is unavailable or unverified, do not calculate an invented aggregate. Explain what is missing.
7. Clearly identify candidate-entered scores and do not imply that an unofficial/candidate-supplied value has been institutionally verified.

### Proposed result categories

- **Requirement not met:** at least one verified mandatory requirement is not satisfied.
- **Basic requirements appear to be met:** all mandatory requirements checked are satisfied, but this does not mean admission is assured.
- **Aggregate calculated:** show the calculated score and formula; this may appear alongside an eligibility category.
- **Historical comparison available:** provide dated context and limitations, not a promise.
- **Unable to complete assessment:** essential information or verified rules are missing.

Avoid a single unexplained percentage such as “87% chance”. Do not use labels such as “safe admission” unless a clearly defined and evidence-backed meaning is agreed; preferably avoid that phrase entirely.

### Proposed result details

- Overall assessment and what it does/does not mean.
- Requirements met, not met and awaiting verification.
- JAMB score comparison.
- UTME subject assessment.
- O'Level assessment.
- Aggregate score and calculation breakdown, if available.
- Specific next steps or missing information.
- Sources, session/year and last-verified dates.

### Edge cases and safeguards

- Never use one universal aggregate formula for all institutions.
- Do not confuse eligibility requirements with aggregate-score components.
- Do not invent missing formulas, weights, cut-offs or component values.
- Keep candidate-supplied scores clearly identified.
- A calculated aggregate is not an admission guarantee.

## 4. Requirements Checker — O'Level

**Review status: APPROVED (2026-12-19).** The owner approved all proposals in this section, including course/institution-specific and general checking modes, WAEC/NECO/NABTEB support, one/two-sitting handling, subject-by-subject result entry, validation, result categories/details and safeguards. Apply the product-wide corrections in Section 1: no candidate-facing admission-session selection and no user accounts/profiles.

**Purpose:** Let candidates independently check whether their O'Level results satisfy the requirements for a course and, where selected, a particular institution.

### Proposed ways to use it

- **Course/institution check:** candidate selects institution and course, then checks results against the relevant requirements.
- **General result check:** candidate checks basic credit requirements without selecting a particular course/institution, with a clear note that general checks cannot replace institution-specific assessment.

The general result-check mode is approved. It must clearly explain that a general check does not establish eligibility for a particular institution or course.

### Proposed inputs

- Examination body: WAEC, NECO or NABTEB.
- Examination sitting(s): one or two, with the actual subjects and grades entered for each sitting.
- Subject and grade for each result.
- Institution and course for a specific eligibility check (optional only if a general-check mode is approved).
- Examination year if needed to apply a published rule.

**Suggested entry method:** subject-by-subject entry for each sitting. This is more flexible than asking only for the subjects required by one selected course, because the candidate may want to check different courses or institutions using the same results.

### Proposed processing

1. Read the candidate's subject-grade list for each sitting.
2. Apply the relevant grade equivalence and minimum-credit rules from verified data.
3. Check English Language and Mathematics where required.
4. Check course-specific required subjects and minimum grades.
5. Check institution-specific requirements.
6. Check whether one or two sittings are accepted for that course/institution and whether the candidate's examination-body combination is accepted.
7. Identify missing subjects, insufficient grades, unsupported combinations or unknown rules.

### Proposed result categories

- **Requirements met:** the entered results satisfy the verified O'Level rules checked.
- **Requirements not met:** one or more verified requirements are missing or below the required grade.
- **Needs verification:** the applicable rule is unknown, ambiguous or not confirmed.
- **Incomplete result entry:** the candidate has not entered enough information to check.

### Proposed result details

- Course and institution checked, if selected.
- Required subjects and grades.
- Candidate's matching subjects and grades.
- Missing or insufficient subjects.
- Sitting/combination assessment.
- Plain-language explanation and possible next step.
- Source, applicable cycle/year and last-verified date.

### Edge cases and safeguards

- Do not assume every institution accepts the same examination-body combinations or number of sittings.
- Do not silently treat a missing subject as a pass.
- Avoid assuming two sittings are accepted unless the relevant rule confirms it.
- Handle equivalent subject names carefully and preserve the original subject label where useful.
- If no institution/course is selected, do not claim that the result qualifies the candidate for a particular programme.

## 5. Requirements Checker — UTME Subject Combination

**Review status: APPROVED (2026-12-19).** The owner approved the proposed workflow, including checking both JAMB's general subject-combination guidance and the selected institution's officially published requirements. Institution-specific requirements may differ; the checker must not assume every institution has a different combination, nor assume they are all identical. Where institution-specific information cannot be verified, clearly label any available guidance as general rather than institution-confirmed.

**Purpose:** Give candidates the correct UTME subject combination for a selected course and institution, including differences between institutions where they exist.

### Proposed inputs

- Course.
- Institution.
- No candidate-facing session selection. Use the latest applicable verified requirements automatically; show the applicable cycle/year as information where useful.
- Optional campus/programme variant if the institution has materially different versions of the course.

### Proposed processing

1. Find the course/institution requirement record.
2. Retrieve the required UTME subjects from a verified source.
3. Compare the required subjects with the official subject-combination guidance applicable to the selected course.
4. Identify institution-specific differences and explain them.
5. If the source records conflict or the rule is unclear, show that verification is needed rather than selecting one arbitrarily.

### Proposed result details

- Course and institution selected.
- Required UTME subjects, clearly listed.
- Any accepted alternative or institution-specific condition, if officially documented.
- Source and applicable cycle/year.
- A short explanation of any important caveat.

### Edge cases and safeguards

- Do not assume the same course name always has the same combination at every institution.
- Do not present an unofficial internet list as an authoritative requirement.
- If the institution-specific rule is unavailable, show the best-supported general guidance only if clearly labelled as general and not institution-confirmed.
- Keep this checker useful as a standalone tool; it should not require the candidate to use the Matcher first.

## 6. Admission News

**Review status: APPROVED (2026-12-19).** The owner approved the complete Admission News blueprint. The owner is in charge of this section's editorial direction and oversight, including ensuring announcements are verified, accurately summarized, sourced and kept up to date. The agreed scope is a small curated news section, not a separate heavy news portal.

**Purpose:** Provide a small, curated stream of useful and verified admission updates without becoming a large news portal.

### Proposed news categories

- JAMB-wide announcements.
- Institution admission announcements.
- Post-UTME registration and screening notices.
- Admission list releases.
- Application opening/closing dates and deadlines.
- Other directly relevant admission notices.

### Proposed information shown on each item

- Clear headline.
- Institution or issuing body.
- News category.
- Short factual summary.
- Original source link.
- Publication/announcement date.
- Relevant session.
- Deadline or key date, when applicable.
- Date last checked.
- Status such as current, updated, expired or withdrawn, where useful.

### Proposed publishing and verification process

1. Admin finds an announcement from the issuing institution or an authoritative source.
2. Admin checks that the notice is genuine and relevant.
3. Admin records the source, publication date, applicable session and any deadline.
4. Admin publishes a concise summary that does not change the meaning of the original notice.
5. Admin revisits time-sensitive notices and marks them updated, expired or withdrawn when necessary.

### Proposed presentation

- A small “Latest Admission Updates” section on the homepage.
- A simple news listing with category/institution filters only if the volume justifies them.
- Each item links to the original notice.
- Avoid comments, user submissions, complex news categories or a separate editorial portal unless later approved.

### Edge cases and safeguards

- Do not publish screenshots or forwarded messages as confirmed news without tracing them to a credible source.
- Do not leave expired deadlines presented as current. Internally retain the relevant session/year and review dates, but do not ask candidates to choose an admission session.
- If an announcement is corrected, show that it was updated and link to the correction.
- If a claim cannot be verified, do not publish it as confirmed news.

## 7. Shared data and requirements records

**Review status: APPROVED WITH SIMPLIFICATION (2026-12-19).** The owner approved the central database approach: one shared set of institution, course and admission-requirement records reused by the relevant tools. The proposed multi-level data-quality status system and elaborate verification workflow were rejected as unnecessary. The owner will personally verify information before adding or changing it. Keep record-keeping practical and lightweight, retaining the source and applicable cycle/year where relevant.

### Proposed record groups

- Institutions: official name, institution type, location and official website/source references.
- Courses/programmes: official course name, institution, campus/variant if relevant, and whether currently offered.
- UTME requirements: required subjects and any approved alternatives.
- O'Level requirements: required subjects, grades, credits and accepted sittings/examination combinations.
- UTME score requirements: minimum score, applicable course/institution and session.
- Aggregate rules: formula, components and applicable session.
- Historical competitiveness records: value/measure, course, institution, year, source and limitations.
- Source details: source URL or document reference, source type, date checked and applicable cycle/year.

## 8. Minimal admin and data-management interface

**Review status: APPROVED (2026-12-19).** The owner approved the proposed minimal admin structure: a private area for managing the shared institution/course/requirements database and Admission News, with straightforward record-management tools and authorised administrator access only. Exact administrator access arrangements will be decided during technical planning.

**Purpose:** Maintain the shared requirements data and publish Admission News without creating an oversized dashboard.

### Admin responsibilities

**A. Database management**
- Add, edit or remove institution records.
- Add courses and connect them to institutions.
- Add or update UTME subject requirements.
- Add or update O'Level requirements.
- Update published minimum JAMB score requirements.
- Add or update official screening aggregate formulas.
- Maintain historical admission information when its collection and use are defined.

**B. News management**
- Create, edit, publish and remove Admission News posts.

### Interface behaviour

- Show a clear overview of available records.
- Keep institutions, courses, requirements and news in separate, understandable sections.
- Provide straightforward forms for adding and editing records.
- Make it easy to search existing records.
- Ask for confirmation before deleting important records to reduce accidental deletion.
- Allow a news item to be previewed before publication.
- Keep the interface focused: no complicated charts, unnecessary statistics or oversized management tools.

### Access and practical behaviour

- Only authorised administrators can enter the admin area.
- No public registration or student accounts.
- Admin access remains separate from the public website; the exact access arrangement will be decided during technical planning.
- Updating an institution's requirements updates the shared database used by all relevant tools.
- News can be edited through the admin area without manually editing website pages.
- Make it straightforward to correct outdated information.

## 9. Supporting website features

**Review status: APPROVED WITH OWNER DIRECTION (2026-12-19).** The owner approved the supporting website features, basic analytics and proposed homepage structure. Important WhatsApp clarification: channel promotion and gated access must not feel forced or coercive. Explain the genuine benefits and useful reasons to join in a friendly, appealing way. Keep the invitation positive and value-led rather than presenting it as an ultimatum. Selected features/resources may still require channel membership; the exact gates and a workable membership-verification method remain open.

### WhatsApp channel integration
- WhatsApp channel integration is an important part of the platform's access and engagement strategy.
- Some selected features or resources will be available to candidates who join the official WhatsApp channel.
- Explain why joining is worthwhile, using clear and genuine benefits such as useful admission updates, important reminders and relevant opportunities shared through the channel. Do not promise benefits that the channel does not actually provide.
- Use friendly, natural invitations and explain the value of joining. Avoid aggressive wording, guilt, pressure, deceptive prompts or making the whole website feel locked behind the channel.
- Keep ordinary, ungated website tools accessible without requiring a channel join.
- The exact gated features/resources and a workable method for verifying channel membership remain to be decided.
- Do not introduce user accounts or login as an alternative access requirement.

### Basic analytics
- Measure general usage such as visits and which tools are used.
- Prefer aggregate, privacy-conscious metrics.
- Do not collect candidate names, JAMB numbers or O'Level results for analytics.
- Do not add tracking complexity that harms mobile performance.

### Agreed homepage direction
1. Clear JAMB Match Hub identity and short explanation.
2. Prominent entry to Admission Finder.
3. Direct access to Aggregate Calculator.
4. Direct access to Requirements Checker.
5. Requirements Checker includes both O'Level and UTME subject-combination checks.
6. Small Latest Admission Updates section.
7. Visible WhatsApp channel invitation that communicates genuine value without pressure.
8. Simple footer with contact/help and important disclaimers if needed.

Keep the Matcher as the main entry point. The other tools, news and WhatsApp invitation should be easy to find without overwhelming the homepage.

## 10. Cross-feature flows

**Review status: APPROVED WITH SESSION-LIFETIME CLARIFICATION (2026-12-19).** The owner approved the proposed optional cross-feature links and confirmed that relevant candidate selections and entered information may carry forward during one website visit/session. Once the candidate exits the website, that temporary information should be cleared; on a later visit, they start again. No accounts, profiles or persistent candidate records are to be created for this convenience.

These are optional convenience links, not forced steps:

- From Admission Finder results, offer “Check requirements” for the selected course/institution.
- From the Requirements Checker, offer to use the same course/institution in Admission Finder.
- From the Requirements Checker, offer to continue to the Aggregate Calculator for the same course/institution.
- From the Aggregate Calculator, offer to inspect unmet O'Level or UTME requirements in the relevant part of the Requirements Checker.

Where useful, carry forward relevant selections and inputs between tools during the current visit so candidates do not need to re-enter the same information. This is temporary session-only convenience. When the candidate exits the website, the carried-over information should be cleared, and the next visit starts fresh. Do not require registration, login or user profiles, and do not retain sensitive candidate data beyond the current visit for this purpose.

## 11. Review checklist for the project owner

For each proposed item, decide whether to:
- **Accept** — include it in the agreed blueprint.
- **Change** — revise the behaviour or wording.
- **Reject** — leave it out.
- **Defer** — keep it for a later phase.

Priority review areas:
1. Matcher inputs, filters and result categories.
2. Whether the Aggregate Calculator should collect full O'Level results and which optional institution-specific inputs it should request.
3. Whether the Requirements Checker (O'Level) should offer both general and course/institution-specific checks.
4. O'Level entry method and one/two-sitting handling.
5. How the Requirements Checker (UTME subject combination) handles unavailable or conflicting institution-specific information.
6. News item fields and publishing rules.
7. Scope of the admin interface, analytics, homepage and cross-feature convenience links.

**No implementation should begin from this draft alone.** Once the project owner reviews it, accepted changes should be reflected in the approved feature blueprints and decision log before the project moves to detailed data-source planning.
