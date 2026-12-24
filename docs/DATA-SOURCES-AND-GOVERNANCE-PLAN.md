# JAMB Match Hub — Data Sources and Governance Plan

**Stage:** 2 — Data sources, requirements and maintenance  
**Status:** Initial research and operating model drafted  
**Product boundary:** Four candidate-facing sections — Admission Finder, Aggregate Calculator, Requirements Checker and Admission Updates.

## 1. Operating principles

1. Use the latest applicable admission-cycle information. Candidates never choose an admission session.
2. Use official primary sources for requirements, eligibility rules and aggregate formulas.
3. Store the source, applicable cycle/year and date checked for every time-sensitive rule.
4. The project owner verifies information before adding or changing it. Keep the workflow lightweight; do not build a multi-stage approval or data-status bureaucracy.
5. Never infer a current formula from an old admission cycle, another institution, an unofficial blog or a commonly used Nigerian formula.
6. Separate eligibility conditions from aggregate-score components. A condition can disqualify a candidate without contributing points to the aggregate.
7. If an essential current rule or formula cannot be confirmed, show that it is unavailable and do not calculate a guessed result.
8. No candidate accounts, profiles or persistent candidate records. Inputs may be shared between tools only during the current visit and cleared on exit.

## 2. Source hierarchy

### Tier 1 — Official national sources

- JAMB Integrated Brochure and Syllabus System (IBASS): primary starting point for programme-specific general eligibility, UTME subject combinations and O'Level requirements.
  - https://eligibility.jamb.gov.ng/
- JAMB official website, current admission guidelines, policy announcements and official bulletins.
  - https://www.jamb.gov.ng/

Use these sources for JAMB-level guidance and to cross-check programme requirements. IBASS is an interactive eligibility checker; do not assume it provides a bulk data export or a supported API. Use it as a reference/checking source and retain the exact official brochure or notice reference used for each stored requirement. JAMB guidance does not replace a current institution-specific admission notice where the institution publishes additional conditions or a different process.

### Tier 2 — Official institution sources

Use the institution's own current-cycle sources for institution-specific information, in this order where available:

1. Current admission or Post-UTME screening notice issued by the institution.
2. Current official admission portal instructions and programme-specific requirements.
3. Current official prospectus, admissions handbook or registrar's circular.
4. Direct written clarification from the institution's admissions office/registrar, retained as a dated source record.

Examples located during initial research:
- University of Ilorin 2026/2027 pre-admission screening notice: https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf
- Kwara State University 2026/2027 Post-UTME/screening notice: https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf
- Federal University of Science and Technology, Epe admission guidelines: https://admissions.fustech.edu.ng/applicant/guidelines
- University of Lagos Admissions Office Standard Operating Procedure (use as background unless a current-cycle notice confirms the applicable rule): https://unilag.edu.ng/wp-content/uploads/2025/05/Standard-Operating-Procedure-of-Admissions.pdf

### Tier 3 — Secondary sources (discovery only)

Education news sites, blogs, social media posts, forums and forwarded messages may help discover a notice or identify a question to investigate. They must not be the sole evidence for a current requirement, cut-off or aggregate formula. Trace claims back to Tier 1 or Tier 2 before entering them as usable data.

## 3. What the central data store needs

The database should be organised around reusable records, not separate copies for each tool.

### Institution
- Stable internal ID
- Official institution name and aliases
- Institution type (university, polytechnic, college, etc.)
- State/location
- Official website and admissions portal
- Active/inactive listing flag

### Course/programme
- Stable internal ID
- Institution ID
- Official programme name and aliases
- Faculty/department where useful
- Campus or programme variant where requirements differ
- Whether currently offered
- Applicable cycle/year and source

### Requirements
Keep distinct records for:
- UTME subject combination and accepted alternatives
- O'Level required subjects and minimum grades
- Accepted examination bodies
- Number of sittings and accepted combinations
- Minimum JAMB score / programme cut-off
- First-choice or change-of-institution conditions
- Other mandatory eligibility conditions

Each requirement record needs its institution/course scope, applicable cycle/year, source reference, date checked and plain-language notes. Do not collapse institution-specific requirements into one national rule.

### Admission method
For each institution/course/cycle, identify the documented method and the actual assessment format:
- Online/credential screening using submitted JAMB and O'Level information
- A separately sat Post-UTME examination, combined with JAMB and/or O'Level components
- Another explicitly documented assessment method
- Method not yet confirmed

Important: institutions sometimes use “Post-UTME screening” as the name of the overall admission exercise. That wording alone does not prove that candidates sit a Post-UTME examination or that a particular aggregate formula applies. Read the actual instructions and identify the score components. Record the method and formula separately.

### Aggregate formula
Store the formula as structured data, not a paragraph alone:
- Institution and course scope
- Applicable admission cycle/year
- Formula/source document
- Component list (e.g. UTME, Post-UTME, O'Level)
- Weight or points assigned to each component
- Maximum/minimum score and scale for each component
- Component transformation (e.g. score divided by 400 then multiplied by weight)
- O'Level grade-to-point mapping, if used
- Exact subjects counted for O'Level points
- Sitting-related bonus or penalty, if officially specified
- Any course-specific variation
- Rounding/decimal rules, if specified
- Formula notes and worked official example, if available
- Date checked

The formula engine must support different component combinations and scoring methods. It must not assume every formula is a simple weighted percentage.

### Admission news
Store issuer, headline, summary, original source, publication date, applicable cycle/year, key deadline, date last checked and whether the notice is current, updated, expired or withdrawn.

## 4. Aggregate Calculator rules

1. Candidate selects an institution and course.
2. System retrieves the latest applicable verified admission method and formula.
3. System identifies the institution's actual components and requests only the necessary candidate inputs.
4. For screening-based methods, inputs may include JAMB score and the UTME/O'Level details actually used by that institution's formula.
5. For Post-UTME methods, inputs may include JAMB score, Post-UTME score and any other officially specified components.
6. Mandatory eligibility checks (such as required credits, accepted sittings or minimum UTME score) run separately from the aggregate calculation.
7. Show the formula, component values, calculations and final aggregate in understandable language.
8. If a required score is not yet available, explain that the calculation is incomplete. Do not substitute zero unless the institution's official formula explicitly says to do so.
9. If the current formula is unavailable, outdated or ambiguous, do not calculate. Explain that the institution's current formula has not been verified.
10. A calculated aggregate is not an admission guarantee or a prediction of admission.

## 5. Important formula-engine safeguards

- Never copy a formula from one institution to another.
- Never automatically carry a formula into a new cycle because the institution used it last year.
- Do not confuse an eligibility requirement with a scored aggregate component.
- Do not assume all five O'Level credits are scored, or that the five subjects used for eligibility are necessarily the subjects used for aggregate points.
- Do not assume one or two sittings are accepted or rewarded identically across institutions.
- Preserve the institution's grade scale, point mapping, bonus rules, component weights and rounding method exactly as published.
- If an official notice gives a worked example, use it as a test case for the implementation.
- Keep the original source document/link with the structured formula so an administrator can re-check it.

## 6. Update and maintenance process

Keep the owner's workload manageable.

### Routine update cycle
- At the start of a new admission cycle, check JAMB's current IBASS/brochure guidance and each institution's new admission notice/portal.
- Update only records for which a new official source exists or an existing rule has changed.
- Recheck time-sensitive notices and deadlines while they remain active.
- When a new cycle has not yet published a rule, do not silently present last cycle's formula as current. It may be shown as clearly labelled historical information only if that is useful; it must not power a current-cycle calculation.

### Practical review rhythm

Keep the routine realistic for one owner:
- **Outside active admission periods:** one monthly sweep of the official JAMB source and the pilot institutions' admissions pages.
- **At the start of a new cycle:** check the current JAMB/IBASS guidance and each pilot institution's new official admission notice before activating cycle-specific records.
- **During active admission/screening periods:** check the pilot institutions' official notice pages once or twice a week; check published deadline notices again before the deadline where practical.
- **Admission Updates:** review every currently published time-sensitive item at least weekly while it remains active. Recheck immediately when a correction, extension or withdrawal is reported.
- **Before publishing any deadline-sensitive item:** open the original official notice, confirm the deadline and current status, and record the check date.
- A deadline passing does not by itself prove that a notice is expired if the institution may have extended or replaced it; check for an official update before changing its status.

### Event-triggered checks
Recheck affected records when:
- JAMB publishes a new brochure, eligibility guidance or admission policy.
- An institution publishes a new screening/Post-UTME notice.
- An institution corrects or withdraws a notice.
- A programme is introduced, suspended, renamed or changes requirements.
- A candidate-facing report or official clarification reveals a possible error.

### Simple admin workflow
1. Find the official notice/source.
2. Confirm institution, course, admission cycle and publication date.
3. Compare it with the existing record.
4. Update the affected requirements/formula/news record.
5. Save the source and date checked.
6. Test the formula with the institution's worked example or a manually checked example where possible.

No reviewer queues, multi-level verification statuses or elaborate approval workflow are required. The owner verifies before editing.

## 7. Handling missing, conflicting or outdated information

- Missing: label the relevant result “not available / not verified”; do not infer.
- Conflicting: prefer neither automatically. First confirm that the sources refer to the same course, campus, candidate type and cycle. Then check which authority is competent to set the rule, whether the newer document explicitly replaces the older one, and whether an official correction or clarification exists. If unresolved, do not use the disputed field for a definitive match or aggregate calculation.
- JAMB IBASS is the national baseline for programme eligibility and UTME subject guidance. A current institution notice may add institution-specific conditions or explain its own process, but an apparent conflict on a core subject/qualification rule must be checked rather than silently overwritten.
- Conflicting statements inside one institution document are also conflicts. Record the exact passages and ask the admissions office for clarification where the ambiguity changes eligibility or scoring. Until clarified, use the safer non-permissive interpretation for candidate guidance and do not calculate a score that depends on the disputed rule.
- Outdated: retain the historical record with its cycle/year, but do not use it as the current rule.
- Course-specific exception: apply it only to the relevant course/campus/variant.
- Formula changed during a cycle: retain the earlier version for audit context and clearly apply the corrected official version from its stated effective date.
- Source unavailable later: keep the source metadata already captured, but flag internally for owner re-check before reusing it in a later cycle.

### Practical conflict examples

- **Old formula vs new cycle:** UNILAG's official Admissions Office material contains a 2025/2026 formula, while its 2026/2027 notice confirms the screening exercise but the located notice does not confirm the formula. Keep the 2025/2026 record as historical; do not power a 2026/2027 calculator with it.
- **Exercise name vs actual method:** FUTA's 2026/2027 notice calls the process “Post-UTME screening”, but the located notice does not give the scoring components. Do not assume that the phrase means a separately sat test or establishes a formula.
- **Conflicting wording in one guideline:** FUSTECH's 2026/2027 guideline states a one-sitting maximum and its FAQ says results from different bodies cannot be combined, while another passage refers to uploading first and second sitting results. Do not infer permission to combine results from that passage; seek clarification before encoding any exception. The scoring section specifies UTME /400 × 70 and five O'Level subject points (A1=6 through C6=1), giving a maximum of 30 points for five subjects. Programme-specific scored subjects still need confirmation. In addition, the undergraduate portal currently displays “No Active Session 2026/2027 Academic Session”, so this is not a live calculator launch approval until the currently applicable active cycle is confirmed. Sources: https://admissions.fustech.edu.ng/applicant/guidelines and https://admissions.fustech.edu.ng/undergraduate.

## 8. Initial build priority for data coverage

Do not attempt to populate every Nigerian institution before the product is useful. Build a reliable, expandable dataset.

Recommended sequence:
1. Define a clean institution and programme catalogue.
2. Choose a manageable first group of institutions and programmes for a pilot.
3. Collect current UTME/O'Level requirements and subject combinations.
4. Confirm each pilot institution's admission method.
5. Collect and test current-cycle aggregate formulas.
6. Add institutions only when their key records can be supported by reliable sources.

Coverage should expand based on verified records, not on a headline number of institutions.

## 9. Initial research findings and cautions

- JAMB's IBASS eligibility checker is an appropriate primary starting point for institution/programme eligibility, O'Level and UTME subject combinations.
- JAMB has stated that there is no uniform national UTME cut-off for all institutions; institutions set their own requirements. JAMB also explains that aggregate rankings may combine UTME, Post-UTME/Post-A'Level and O'Level components.
- Official institution notices demonstrate material differences in formulas. For example, University of Ilorin's 2026/2027 notice describes UTME/A'Level, Post-UTME and O'Level components; KWASU's 2026/2027 notice describes UTME and relevant O'Level grades; FUSTECH's published guidelines describe a UTME/O'Level screening calculation.
- These examples are evidence that formulas differ, not reusable templates for other institutions. Each institution's current notice must be collected and interpreted separately.
- FUTA's 2026/2027 notice calls its exercise a “Post-UTME screening exercise” and specifies eligibility and registration conditions, but the notice located in this research does not publish an aggregate formula or establish the scoring components. Do not infer a formula from the label “Post-UTME screening”. Until the official formula and actual scoring method are located, FUTA's aggregate calculation must remain unavailable. Source: https://futa.edu.ng/news/1399-extension-of-registration-for-screening-exercise-for-utme-and-direct-entry-candidates-for-the-2026-2027-undergraduate-admissions
- UNILAG's 2026/2027 notice confirms an online Post-UTME screening exercise and eligibility conditions. A separate official Admission Office page lists a 50% JAMB, 20% O'Level and 30% Post-UTME modality for 2025/2026. That older formula must not be carried into 2026/2027 without a current-cycle confirmation. Sources: https://unilag.edu.ng/important-notice-on-2026-2027-post-utme-screening-exercise/ and https://counselling.unilag.edu.ng/notices.html

## 10. Representative formula cases for designing and testing the engine

These are research cases to validate that the data model can represent different methods. They are not blanket approvals to publish live calculators until each current formula and all course-level details are verified.

- **Hybrid JAMB + Post-UTME + O'Level:** University of Ilorin 2026/2027 notice explicitly states 50% UTME/A'Level, 30% Post-UTME screening and 20% for five relevant O'Level grades.
- **Credential-screening aggregate:** KWASU 2026/2027 notice states 70% UTME/DE and 30% for five relevant O'Level grades, with a one-sitting exception for MBBS.
- **Grade-point credential screening:** FUSTECH 2026/2027 guidelines describe 70% UTME and 30% from five relevant O'Level subjects, with an explicit grade-point mapping and one-sitting rule.
- **Post-UTME test method with cycle-specific formula caution:** UNILAG's current 2026/2027 notice confirms an online Post-UTME screening exercise. Its Admission Office page currently surfaced a 2025/2026 50/20/30 modality; that previous-cycle formula is not valid for 2026/2027 unless a current notice confirms it.
- **Ambiguous method / formula not located:** FUTA's 2026/2027 notice uses the phrase “Post-UTME screening exercise” but the located notice does not specify the aggregate formula or components. The calculator must show formula unavailable until official scoring details are confirmed.

These cases provide coverage for hybrid, screening, grade-point and Post-UTME workflows, plus the critical “do not calculate when unknown” state.

## 11. Stage 2 progress and remaining work

Completed in the planning documents:
- Shared logical data model for institutions, programmes, cycles, sources, requirements, UTME subject combinations, aggregate formula versions/components and Admission Updates.
- Formula execution safeguards, formula versioning and a simple source-capture/test procedure for admins.
- Source conflict hierarchy and examples covering old-cycle formulas, ambiguous “Post-UTME screening” labels and conflicting wording inside one institution guideline.
- Pilot candidate set and strict activation rule: a live calculator is enabled only when all current formula components and programme-level inputs are verified.
- Representative formula translations for UNILORIN, KWASU, FUSTECH, UNILAG and FUTA, including incomplete and unavailable states.

Detailed schema and examples: `docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md`.

Remaining Stage 2 work:
- Confirm at least one launch programme's complete current-cycle requirements and formula from the official source, including any unclear scoring or sitting rule.
- Choose a manageable initial programme list based on verified data completeness.
- Set the owner's practical review rhythm for live deadlines and cycle changes.
- Confirm a simple correction/withdrawal routine for Admission Updates.

Do not mark Stage 2 complete until these remaining operational checks are settled or explicitly recorded as launch limitations.


## 12. Follow-up official-source verification — 2026-12-19

A focused re-check of the 2026/2027 primary sources confirmed the following details and limitations:

### FUSTECH, Epe

- The official undergraduate portal currently exposes a programme catalogue with programme-level O'Level requirements and UTME subject combinations. Its current portal page reports 34 programmes, making it a useful source for building and testing programme-specific requirement records: https://admissions.fustech.edu.ng/undergraduate
- The portal currently states a minimum 2026 UTME score of 185, first-choice status, five relevant O'Level credits in one sitting, and a 70% UTME / 30% five-subject O'Level screening split.
- The official guidelines give the O'Level point mapping A1=6, B2=5, B3=4, C4=3, C5=2 and C6=1, and describe the UTME component as the candidate's score out of 400 weighted to 70%: https://admissions.fustech.edu.ng/applicant/guidelines
- The guidelines contain an unresolved internal contradiction: the sitting-policy section says one sitting; the FAQ says results from different examination bodies cannot be combined; but a later reminder tells candidates to upload both first and second sitting results to JAMB CAPS. The portal overview also states one sitting. Do not encode a permissive two-sitting rule. Obtain written clarification from the Admissions Office before using any exception.
- The current undergraduate portal reports that no active 2026/2027 session is configured. Therefore, despite the published 2026/2027 guideline and useful programme catalogue, FUSTECH is not approved as a live calculator launch candidate at this checkpoint.
- The general scoring text says five relevant subjects but does not unambiguously state, in the scoring section itself, which five subjects are scored for every programme. Programme-level requirement lists are available, but the exact scored-subject selection should be confirmed before activating a programme calculator.

### KWASU, 2026/2027

- The Registrar's official notice confirms the aggregate split: UTME/DE 70%, five relevant O'Level grades 30%; five relevant credits at up to two sittings, except MBBS which requires one sitting: https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf
- The notice does not specify the O'Level grade-to-point conversion, the precise method for selecting the five scored subjects, or a reproducible worked calculation. The 70/30 split alone is insufficient to implement a reliable calculator.

### University of Ilorin, 2026/2027

- The official screening notice confirms UTME/A'Level 50%, Post-UTME screening 30%, and five relevant O'Level grades 20%: https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf
- It also confirms that MBBS, Pharmacy, Optometry & Vision Science, and Computer Engineering require O'Level results from one sitting; this is a programme-specific eligibility condition, not an aggregate bonus or penalty in the published notice.
- The notice does not provide all score transformations and O'Level grade mappings needed to reproduce the final aggregate. It is therefore not yet calculator-ready.

### Current conclusion

The follow-up confirms useful current-cycle requirements and formula structures, but it does not close the launch-data gap. No pilot programme is approved for a live Aggregate Calculator yet. Continue collecting official programme-level requirements, and seek direct clarification only for ambiguities that change eligibility or scoring. Do not delay the broader product indefinitely in pursuit of a perfect national dataset; a small pilot can launch once at least one programme has complete, reproducible and current official data.


## 13. Strongest complete formula pilot candidate — FUHSI Biochemistry (2026/2027)

A stronger candidate has now been identified from FUHSI's own official website.

**Institution:** Federal University of Health Sciences, Ila-Orangun (FUHSI), Osun State.  
**Programme:** B.Sc. Biochemistry (UTME, 100 Level).  
**Applicable cycle:** 2026/2027.

### Programme requirements

The programme page, maintained by the Faculty of Sciences & Academic Planning and last reviewed 14 December 2026, specifies:
- UTME subjects: English Language, Physics, Chemistry and Biology.
- O'Level: five credits in English Language, Mathematics, Physics, Chemistry and Biology.
- Accepted examination bodies: WAEC, NECO or NABTEB.
- Maximum: two sittings.
- Official programme page: https://fuhsi.edu.ng/academics/programmes/biochemistry/

### Published aggregate formula

FUHSI's official 2026/2027 admissions page publishes a reproducible formula for UTME candidates:
- UTME component: (UTME score ÷ 400) × 70.
- O'Level component: (sum of points in the five core subjects ÷ 40) × 30.
- Grade points: A1=8, B2=7, B3=6, C4=5, C5=4, C6=3.
- Five scored O'Level subjects: English Language, Mathematics, Physics, Chemistry and Biology.
- Maximum O'Level points: 40; maximum aggregate: 100.
- The official page provides a worked example: UTME 273 gives 47.78; O'Level points 24/40 gives 18.00; total 65.78/100.
- Official admissions/formula page: https://fuhsi.edu.ng/admissions.html

The example is reproducible using the published formula. The institution's published worked example rounds the component and final outputs to two decimal places; use two-decimal display and retain sufficient internal precision to avoid premature rounding.

### Eligibility and cycle-specific comparison

The same official admissions page lists 2026/2027 departmental cut-offs. B.Sc. Biochemistry is listed at 50.3% for merit and each catchment column shown. Treat this strictly as the published 2026/2027 departmental cut-off reference, not an admission prediction or guarantee. It must be replaced or archived when a later cycle is published. The page also states a minimum aggregate of 50.0% and requires verified O'Level results on JAMB; programme-specific cut-off is the more specific comparison where applicable.

The application portal now says it is no longer receiving new applications for 2026/2027. The formula and cut-off remain useful as the latest published cycle reference, but the website must clearly identify the cycle and must not imply that 2026/2027 applications remain open. Sources: https://portal.fuhsi.edu.ng/apply/ and https://fuhsi.edu.ng/admissions.html

### Activation decision

**Status: first strong pilot candidate; final activation pending JAMB IBASS cross-check and owner source review.**

This is materially more complete than the earlier KWASU, UNILORIN and FUSTECH examples because the institution publishes the exact UTME transformation, O'Level grade mapping, five scored subjects and a worked calculation, while its Biochemistry programme page independently lists the same five O'Level subjects and the applicable UTME combination. Before the programme is made live, cross-check the course's general eligibility and subject combination against current JAMB IBASS and manually verify the captured record against the cited official pages.

### Formula test case

Use the institution's own published worked example as the acceptance test:
- UTME = 273.
- O'Level: Biology B2, Chemistry C5, English C6, Mathematics B2, Physics C6.
- Grade points = 7 + 4 + 3 + 7 + 3 = 24/40.
- UTME = (273/400) × 70 = 47.775, displayed as 47.78.
- O'Level = (24/40) × 30 = 18.00.
- Total = 65.775, displayed as 65.78/100.

Do not compare this worked example to the 50.3% departmental cut-off as a guarantee; it only demonstrates that the calculator reproduces the institution's published arithmetic.


## 14. Live status correction and JAMB cross-check checkpoint — 2026-12-19

A fresh retrieval on 20 December 2026 supersedes the earlier status correction in this section: although the portal page still displays the 2026/2027 Post-UTME registration instructions and eligibility criteria, it now explicitly states that it is no longer receiving new applications for the 2026/2027 session. Treat the application as closed as of this check. Always recheck the live portal before publishing application status or deadlines; do not confuse static registration instructions with an open application window.

The current official admissions page confirms:
- 2026/2027 UTME minimum for Biochemistry: 180.
- General UTME subject combination stated on the admissions page: English Language, Physics, Chemistry and Biology.
- Five O'Level credits in English Language, Mathematics, Chemistry, Physics and Biology.
- The published admissions guidance says other programmes allow up to two sittings; its programme page independently states Biochemistry allows a maximum of two sittings.
- The 70/30 formula, A1=8 through C6=3 grade points, five scored core subjects and worked example remain published on the official admissions page.
- 2026/2027 Biochemistry departmental cut-off is 50.3% across the merit and listed catchment columns.

Official pages:
- Admissions and formula: https://fuhsi.edu.ng/admissions.html
- Biochemistry programme: https://fuhsi.edu.ng/academics/programmes/biochemistry/
- Live application portal: https://portal.fuhsi.edu.ng/apply/

### JAMB IBASS result status

The official IBASS page was freshly inspected. It is an interactive checker requiring selection of entry mode, institution type/category, institution, programme, O'Level credits/passes and UTME subject combination. Its public page confirms English Language is preselected for UTME. However, the interactive selection and final eligibility result for FUHSI B.Sc. Biochemistry were not completed in this checkpoint. A browser interaction attempt could not start because the connected browser automation wallet had insufficient funds. This is an external tooling limitation, not a failed IBASS result.

Therefore:
- FUHSI B.Sc. Biochemistry is a **formula-complete pilot candidate** with institution-published programme requirements.
- It is **not yet marked JAMB-cross-checked or live-calculator activated**.
- Before activation, complete the IBASS selection/result manually or through an available browser session, and reconcile any difference with the institution's current official requirements.
- Do not block UX planning on this one check; keep the pilot's activation gate explicit in the data/admin plan.

JAMB IBASS: https://eligibility.jamb.gov.ng/


## 15. Fresh IBASS verification checkpoint — 2026-12-20

The official JAMB IBASS eligibility page was re-opened on 20 December 2026: https://eligibility.jamb.gov.ng/

The currently readable page confirms that a candidate must select:
- Entry mode.
- Institution type and institution category.
- Institution.
- Programme.
- O'Level credit subjects (A1–C6) and pass subjects (D7–E8).
- UTME subject combination; English Language is preselected by default.

The page is dynamically interactive. The readable page content does not expose a selected institution/programme result, and therefore does not prove that FUHSI B.Sc. Biochemistry was selected or approved by IBASS. Do not treat this page inspection as a completed course-level IBASS check.

The current official FUHSI Biochemistry programme page was also rechecked. It continues to state UTME subjects English Language, Physics, Chemistry and Biology; five O'Level credits in English Language, Mathematics, Physics, Chemistry and Biology; and a maximum of two sittings, accepting WAEC, NECO or NABTEB. Source: https://fuhsi.edu.ng/academics/programmes/ (programme page linked from the official programme catalogue).

The live FUHSI undergraduate portal currently displays instructions for the 2026/2027 Post-UTME exercise, including a minimum UTME score of 180 for candidates who made FUHSI first choice (or change to first choice). Source: https://portal.fuhsi.edu.ng/apply/

**No-cost boundary:** Completing the interactive IBASS selection would require a browser interaction. The available connected browser automation is metered, so it must not be used for this project under the owner's permanent ₦0/$0 rule. Do not ask the owner to add funds or pay. Keep the pilot blocked until the IBASS result can be checked through a genuinely free route or the owner supplies the result after manual checking. Do not add a live D1 record based solely on the institution's own page.


## 16. FUHSI portal status and IBASS manual source clarification — 2026-12-20

A fresh retrieval of the official FUHSI undergraduate portal now explicitly states: "The portal is no longer receiving new applications for the 2026/2027 session." This supersedes the earlier 19 December note that interpreted the presence of registration instructions as an open application window. The 2026/2027 formula and requirements remain useful as the latest published cycle reference, but the portal must be described as closed to new applications as of 20 December 2026. Recheck before publishing any status or deadline.

Official portal: https://portal.fuhsi.edu.ng/apply/

The JAMB 2022 CAPS/IBASS configuration manual explains that English Language is selected by default as a required subject for all programmes in the IBASS UTME combination configuration. This is consistent with the current public eligibility checker, which says English Language is already selected by default. It supports the new shared compulsory-English rule in the application, but it does not substitute for a course-specific FUHSI Biochemistry result from the live IBASS checker.

Official manual: https://www.jamb.gov.ng/Speeches-Presentation/CAPS_and_IBASS_manuals.pdf
Current eligibility checker: https://eligibility.jamb.gov.ng/
The public brochure-by-institution page is JavaScript-driven and its readable extraction returns only "You need to enable JavaScript to run this app"; no selected FUHSI programme result was retrieved.


## 17. 2026-12-24 — 2027/2028 cycle and official-source recheck

The new `docs/ADMISSION-DATA-RESEARCH-REGISTER.md` records the current official-source review and the evidence status of the initial institution candidates. Key findings:

- JAMB's official 2027 UTME application notice states that the examination is for the 2027/2028 admission session. UTME registration is listed for 7 December 2026 to 17 January 2027; e-PIN vending is 3 December 2026 to 15 January 2027.
- JAMB's 16 November 2026 Bulletin reported that 50% of universities on record had not updated IBASS at that time and that the extended update deadline was 27 November 2026. No official post-deadline completion figure was located in this review. Therefore, do not assume all IBASS entries became current after the deadline.
- The live IBASS eligibility page is interactive and requires programme selection; static extraction does not expose a selected course result. The brochure-by-institution page requires JavaScript and does not expose a reliable full data export. No course-specific IBASS check is claimed from page listing/search snippets.
- Most previously researched institutional notices are for 2026/2027. They remain historical research examples and must not power 2027/2028 Finder or Aggregate Calculator records without a new current-cycle official confirmation.
- No 2027/2028 programme/formula was approved for public publication in this checkpoint. D1 must remain empty until a programme passes current-cycle source checks and the owner approves the evidence.

Official references and per-institution gaps are in `docs/ADMISSION-DATA-RESEARCH-REGISTER.md`. The permanent ₦0/$0 rule remains in force; do not pay for metered browser automation or attempt unofficial hidden IBASS endpoints.


## 18. JAMB 2026 admission deadline cross-check — 2026-12-24

JAMB's 2026 Bi-Annual Report / 2026 Policy Meeting guidelines state the end-of-2026 admission exercise deadlines: public universities 31 October 2026, private universities 30 November 2026 and other institutions 31 December 2026. As at this check date, public and private university deadlines have passed. A broad homepage banner saying “2026/2027 admissions open” does not prove that a particular institution remains open or supersede the specific policy deadlines. Confirm any extension from the institution's own dated notice before publishing it.

Source: https://jamb.gov.ng/uploads/documents/c4631649-c56c-45d9-bb4d-880b282a62db.pdf (section 19, printed page 50).

This reinforces the decision to treat the researched 2026/2027 formulas as historical only for the upcoming 2027/2028 UTME cohort. Do not publish an application as open based only on a general JAMB homepage banner.


## 2026-12-24 — Owner-maintained previous-cycle fallback

The owner clarified that they will personally update JAMB Match Hub when each institution publishes its new admission-cycle information. The product must therefore remain useful before those notices appear: use the latest officially published previous-cycle rules as provisional guidance, show the original cycle and a clear warning, and never present those rules as current-cycle confirmation.

When new-cycle rules are entered and published through the admin dashboard, the latest verified/published cycle takes precedence automatically. Preserve old cycle records for history. Do not mix rule types across cycles; missing rule types in a partially published new cycle remain unavailable.
