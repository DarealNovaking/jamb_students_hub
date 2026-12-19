# JAMB Match Hub — Website Structure and UX Plan

**Stage:** 3 — Website structure and user experience  
**Status:** Initial mobile-first UX plan drafted 2026-12-19  
**Purpose:** Turn the approved four-section product into a clear, low-friction candidate experience before choosing a visual design or writing application code.

## 1. UX principles

1. Mobile-first. Assume many candidates arrive from WhatsApp on an Android phone, with limited data, small screens and inconsistent network quality.
2. Make the main task obvious immediately. Admission Finder is the primary entry point.
3. No candidate account, registration, profile or sign-in.
4. Never ask candidates to choose an admission session. Use the latest applicable verified cycle and show the cycle label beside time-sensitive information.
5. Ask only for information needed for the current task. Reuse candidate inputs across tools during the current visit where helpful.
6. Keep eligibility checks separate from aggregate calculations and from any historical cut-off comparison.
7. Do not hide uncertainty. If a requirement or formula is missing, explain exactly what is not verified.
8. No admission guarantee, probability score, or misleading “chance” badge.
9. Keep the site fast, readable, accessible and usable without decorative animation or heavy assets.
10. JAMB Match Hub remains separate from ÑØVÃ ACE JAMB.

## 2. Site map and navigation

Primary navigation:
- Home
- Admission Finder
- Aggregate Calculator
- Requirements Checker
- Admission Updates

Persistent utility links:
- About / How it works
- Contact / Report incorrect information
- Join the official WhatsApp Channel

Keep the navigation compact on mobile. Use a simple menu or bottom navigation only if testing shows it improves access; do not add extra product sections for functions already included in the four approved sections.

The homepage should lead with Admission Finder, while making the other three sections immediately discoverable.

## 3. Homepage structure

Recommended order:

1. **Header:** JAMB Match Hub wordmark, compact menu, clear WhatsApp channel link.
2. **Hero / primary action:** plain-language promise such as “Find courses and schools that match your UTME details.” Primary button opens Admission Finder. Avoid exaggerated claims.
3. **Admission Finder quick-start:** score and four UTME subject inputs with a choice to search by preferred course or explore options. Do not make candidates fill the same details twice.
4. **Three supporting tool links:** Aggregate Calculator, Requirements Checker, Admission Updates. Use short descriptions that explain their distinct jobs.
5. **Latest verified Admission Updates:** show only a few current items, with issuer, date, cycle and deadline where relevant. No endless news feed.
6. **Trust / accuracy note:** explain that results depend on current official requirements and that an aggregate is not an admission guarantee.
7. **WhatsApp invitation:** explain the real value of joining (timely verified notices and useful admission guidance); do not interrupt the core task.
8. **Footer:** About, contact/correction route, privacy notice, official WhatsApp channel and source/accuracy note.

Do not put a large registration form, profile prompt, countdown, shareable result card, or separate news portal on the homepage.

## 4. Admission Finder

### Entry choice

Offer two clearly labelled paths:
- **I have a course in mind** — candidate enters JAMB score and four UTME subjects, then searches/selects a preferred course.
- **Help me explore courses** — candidate enters JAMB score and four UTME subjects; the system finds programmes whose verified subject requirements match and whose published minimum UTME score is met.

The order should avoid forcing candidates to choose a course before they know their options. For both paths, collect score and subjects once, then collect course preference only for the first path.

### Matching rules

- Compare all four UTME subjects, including English Language, against the verified programme combination and accepted alternatives.
- Apply institution/course-specific minimum UTME scores and other eligibility conditions.
- Distinguish exact match, possible match requiring a check, and not eligible based on a verified rule. Avoid implying that a match means admission is likely.
- If data is missing or outdated, show “not verified” and do not silently include the programme as a confirmed match.
- Show the cycle/year used and a short explanation of why each programme matched or did not match.

### Result screen

Each result should show:
- Institution and programme.
- Location/state.
- Candidate's JAMB score against the published minimum score, where verified.
- UTME subject-combination result.
- O'Level summary status only if the candidate supplied it or the checker has it.
- Data cycle and last-checked date.
- Clear actions: Check full requirements; Calculate aggregate (only if current formula is activated); open official admission page.

Provide filters only when the result volume warrants them (e.g. state, institution type, course). Do not start with a complex filter panel.

## 5. Aggregate Calculator

### Entry

Candidate selects institution and programme, or arrives from an Admission Finder result. Display the applicable admission cycle automatically.

Before asking for marks, show:
- The institution's documented assessment method.
- Whether the formula is currently verified and calculator-enabled.
- The components used and any eligibility gates that are separate from the aggregate.

If the formula is unavailable/incomplete, explain this before collecting unnecessary inputs and provide the official source link.

### Input flow

For the FUHSI Biochemistry pilot example, the form should request:
- UTME score (0–400).
- O'Level grades for English Language, Mathematics, Physics, Chemistry and Biology.
- Examination body and sitting count only if needed for eligibility checking; these do not change the published aggregate formula unless the institution says so.

Do not request a Post-UTME score for this formula because the published FUHSI formula uses UTME and O'Level only.

### Result

Show:
- Final aggregate out of 100, to two displayed decimal places.
- UTME contribution and arithmetic.
- O'Level grade points by subject, total points and contribution.
- The exact formula and applicable cycle.
- Separate eligibility notes (minimum UTME score, required credits, first-choice status, sitting rules).
- If available, a separately labelled current-cycle departmental cut-off reference, not a prediction or guarantee.
- Original official source links and last-checked date.

Do not use a green “qualified” badge merely because the aggregate exceeds a departmental cut-off. If the comparison is shown, use neutral wording such as “above/below the published 2026/2027 reference cut-off”; explain that final admission also depends on official selection and other applicable rules.

### Error and incomplete states

- Out-of-range score: explain valid range and prevent calculation.
- Missing required O'Level grade: identify the missing subject.
- Grade not accepted by the published formula: explain the accepted grade range.
- Eligibility failure: show the failed condition separately; still explain whether the aggregate arithmetic can be calculated, if the user supplied all formula inputs.
- Formula not verified: no calculated number; show why and link to source.

## 6. Requirements Checker

One landing page, two independent tools:

### UTME subject combination
- Select institution and programme, or choose a general JAMB guidance check where institution is not yet known.
- Enter/select the four UTME subjects.
- Report each required subject, missing subject, extra/incorrect subject and accepted alternative.
- Clearly label general JAMB guidance versus institution-confirmed rules.
- Link to Admission Finder when a candidate wants matching programmes.

### O'Level checker
- Select institution and programme for institution-specific checking, or choose general programme guidance where available.
- Select exam body (WAEC, NECO, NABTEB).
- Enter subjects and grades, then select one or two sittings.
- Compare required credits, accepted grades, sitting limits and any official exam-body combination rule.
- Report missing credits, insufficient grades, unsupported combinations and unverified rules separately.
- Do not collect candidate names, exam numbers, scratch-card details or upload result images.

Both tools should allow the candidate to continue to Admission Finder or Aggregate Calculator without re-entering already supplied information.

## 7. Admission Updates

Keep this section curated and scannable:
- Small list of latest current notices.
- Filters limited to issuer/institution and notice type if volume requires them.
- Each item shows headline, issuer, summary, publication date, applicable cycle, deadline/key date, last checked and current/updated/expired/withdrawn label.
- Open the original official notice prominently.
- Expired notices should leave the current feed but remain accessible in an archive if useful.
- Corrections and extensions should visibly identify what changed.
- No unverified forwarded claims or copied social-media rumours.

## 8. Session-only continuity and privacy

- Reuse entered score, subjects, institution/course selection and O'Level inputs between tools only when relevant.
- Never place candidate marks or O'Level grades in shareable URLs.
- Do not save candidate inputs to the central admissions database, analytics or admin records.
- Clear temporary candidate data when the visit ends; a fresh visit starts clean.
- Do not request candidate name, phone number, JAMB registration number or email for ordinary tool use.
- Explain briefly that entered academic details are used to run the requested checks, not to create an account.

## 9. WhatsApp channel integration and gates

Keep core Admission Finder, Aggregate Calculator, Requirements Checker and public Admission Updates accessible without joining the channel. The channel invitation should be visible but not obstructive.

Recommended gate policy:
- Gate only a genuinely additional resource that has continuing value (for example, a curated downloadable admission guide or a detailed resource pack), not the core eligibility or calculation tools.
- Before a gate, explain exactly what the resource contains and why joining the channel is useful.
- Provide a direct official channel join link and a clear “I've joined — continue” action.
- With no candidate accounts and no reliable channel-membership verification integration, treat this as an honest self-confirmation gate, not verified membership enforcement. Do not claim the site has confirmed membership.
- Keep the gate limited and avoid repeatedly blocking candidates who already completed the step during the current visit.
- Exact gated resource and channel URL remain owner-controlled configuration for later implementation planning.

## 10. Minimal admin experience

Private admin access only; no public sign-up.

Keep the admin home to two primary work areas:
1. **Admissions Data:** search institutions/programmes; add/edit requirements, subject combinations, eligibility rules and aggregate formulas; attach official source and cycle; preview candidate-facing result; test formula with a known example.
2. **Admission Updates:** create/edit/publish/withdraw notices; add original source, issuer, date, cycle, deadline and last-checked date; preview before publishing.

Admin safeguards:
- Require confirmation before destructive deletion; prefer archive/deactivate for records already referenced by candidate results.
- Do not allow a formula to be activated without required source, cycle, components, inputs and a successful test case.
- Show clear warnings for missing source or outdated cycle.
- Keep permissions simple: owner/admin roles only as needed; detailed role model belongs to Stage 4.

## 11. Content and interaction language

Use plain Nigerian English, short instructions and familiar academic terms. Avoid jargon where a short explanation works. Explain “aggregate” and “eligibility” distinctly. Do not use fear-based copy, false urgency or claims like “secure admission”.

## 12. Initial usability acceptance checks

Before visual design or development is approved, the planned experience should pass these walkthroughs:
1. A candidate with a preferred course can find matching institutions without entering score/subjects twice.
2. A candidate without a preferred course can discover eligible programme options from score and subjects.
3. A candidate can check subject combination without running the full Admission Finder.
4. A candidate can check O'Level requirements independently.
5. A candidate can move from a matched programme to aggregate calculation without re-entering relevant inputs.
6. A programme with no verified formula never produces a guessed aggregate.
7. A candidate can understand why a result matched, failed or is unverified.
8. A candidate can use all core tools without login or channel membership.
9. Candidate inputs do not appear in URLs, analytics or persistent admin records.
10. A candidate can distinguish current notices from expired or corrected ones.

## 13. Items intentionally left for later stages

- Visual identity, colours, typography, illustrations and final component styling.
- Exact technology stack, database provider, hosting, domain and deployment.
- Detailed admin authentication, authorisation, database policies, backups and operational cost.
- Final selection of gated resource(s) and any technically verifiable membership mechanism.
- Final institution coverage and launch data size.


## 14. Low-end Android, slow-network and accessibility requirements

Treat a modest Android phone and an inconsistent mobile connection as the baseline, not an edge case.

- Use responsive layouts that work at narrow phone widths without horizontal scrolling.
- Keep pages lightweight: avoid autoplay video, large hero imagery, heavy animation, unnecessary charting libraries and oversized downloads.
- Load the core tool interface before optional news imagery or decorative content.
- Use compressed images, sensible caching and pagination or small result batches where needed.
- Keep forms short and divide longer O'Level entry into clear, labelled steps.
- Use native-feeling controls with visible labels; do not rely on placeholder text alone.
- Ensure keyboard navigation, visible focus, readable contrast, scalable text and screen-reader labels.
- Never communicate match/eligibility status by colour alone; pair status text with a clear explanation.
- Provide useful loading feedback for searches, but do not make a local calculation wait on a network request when all required data is already available.
- Preserve entered values during a recoverable network interruption within the current visit; do not promise persistence after the visit ends.

## 15. Data freshness, empty states and failure handling

Every candidate-facing result must make the data's scope and freshness understandable.

- Show the applicable admission cycle and last-checked date for requirements, minimum scores and formulas.
- If the latest cycle has not been verified, do not silently present an older cycle as current. Label historical information clearly or withhold the current-cycle result.
- If a source link is unavailable, a record conflicts with another official source, or a critical field is missing, show that the result cannot be confirmed and provide the best available official contact/source route.
- If no programmes match, explain whether this is because no verified match was found, the candidate failed a published condition, or the dataset does not yet cover the requested course/institution.
- Distinguish “no match found in our current verified records” from “no institution offers this course”.
- If the institution or programme is not in the dataset, say so plainly and invite the candidate to check the institution's official admissions source; do not fabricate a result.
- If a notice expires, is withdrawn or is superseded, remove it from the current feed and retain its historical status in the archive where appropriate.
- If a deadline date/time or application status has not been rechecked, do not show a live countdown or “currently open” claim.
- If the network fails, show a retry action and keep already displayed verified information visible with its cycle/date context. Never replace failed live data with unlabelled stale data.

## 16. Session lifecycle and form behaviour

- Candidate inputs are held only in temporary browser-session state for cross-tool continuity.
- A normal navigation between the four sections should preserve relevant inputs; an explicit “Start over / Clear my details” action should clear them immediately.
- A new browser visit must begin with a clean candidate state. Do not use a persistent account, profile, database row or long-lived local storage to remember candidate marks.
- Avoid putting marks, grades or subject choices in query strings, analytics events, browser titles or shareable links.
- If a candidate opens an external official portal, explain that they are leaving JAMB Match Hub; do not attempt to pass private marks into the external URL.
- If a session expires or the page is reloaded into a fresh session, explain that the candidate may need to re-enter details rather than implying their data was saved.
- Provide a clear reset control on multi-step forms and a confirmation only when clearing would discard substantial entered work.

## 17. Expanded UX acceptance checklist

The initial ten walkthroughs remain required. Add these release checks:

11. All primary journeys work at a 320 CSS-pixel-wide viewport without horizontal scrolling.
12. Core tools remain usable on a low-end Android device and a slow mobile connection.
13. Forms have visible labels, keyboard focus, accessible status text and no colour-only instructions.
14. An expired or unverified cycle cannot be mistaken for the current cycle.
15. An incomplete or stale formula produces no aggregate number.
16. “No match found” is clearly distinguished from “course/institution does not exist”.
17. Network failure does not silently substitute stale information or erase recoverable current-visit inputs.
18. “Start over / Clear my details” removes temporary candidate inputs from the current visit.
19. A fresh visit does not restore a previous candidate's marks or O'Level grades.
20. No candidate academic details appear in URLs, analytics events or persistent records.
21. Admission Updates never displays an unverified forwarded claim as an official current notice.
22. Every calculator result can be traced to the exact formula cycle, source and displayed arithmetic.
23. Every external admissions action clearly opens the institution's official source/portal.

## 18. Stage 3 completion boundary

The UX plan is considered complete when the above journeys, states, privacy rules and acceptance checks are reflected in the implementation brief. Visual styling and component-level mockups are intentionally deferred. The remaining pilot IBASS check is a Stage 2 data-verification dependency; it does not prevent completion of the product's UX plan.
