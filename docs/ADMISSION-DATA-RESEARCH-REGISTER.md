# Admission Data Research Register

**Research checkpoint:** 24 December 2026  
**Branch:** `development`  
**Purpose:** Record the official evidence checked for the first admission-data release. This register is deliberately conservative. A source being official does not automatically make its rules current, complete or supported by the website.

## 1. Current cycle position

JAMB's official 2027 UTME application notice states that the examination is for admission into the **2027/2028 academic session**. It gives the UTME registration period as 7 December 2026–17 January 2027 and e-PIN vending as 3 December 2026–15 January 2027. JAMB's homepage currently presents the 2027/2028 UTME registration alongside a 2026/2027 admissions banner.

Sources:
- 2027 UTME application notice: https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf
- JAMB current homepage: https://www.jamb.gov.ng/
- JAMB news page: https://jamb.gov.ng/News

**Data decision:** Treat 2027/2028 as the upcoming/current candidate-preparation cycle for people registering for the 2027 UTME. Do not display a 2026/2027 institution formula or cut-off as a current 2027/2028 rule. Keep older records historical and cycle-labelled unless a new official notice explicitly confirms the same rule for 2027/2028.

## 2. JAMB / IBASS findings

### Eligibility Checker

Official live checker: https://eligibility.jamb.gov.ng/

The current page requires selection of entry mode, institution details and programme, then accepts O'Level credits/passes and UTME subject choices. English Language is selected by default. The page is interactive; its static web view does not expose the selected institution/programme result or the complete rule payload.

### Brochure by Institution

Official page: https://ibass.jamb.gov.ng/brochure-by-institution

The page lists institutions and a “View Courses” action, but it requires JavaScript to render the course details. The page extraction does not expose a reliable full programme/rule dataset. Do not scrape hidden endpoints, assume a bulk export/API exists, or claim a course-specific IBASS check was completed from the listing alone.

### Important JAMB data-quality warning

JAMB's 16 November 2026 Bulletin records the Registrar saying that, at that point, **50% of universities on record had not updated their IBASS requirements**. JAMB had extended the update deadline to 27 November 2026. The bulletin asks institutions to keep programme offerings, admission requirements and subject combinations current.

Source: https://www.jamb.gov.ng/uploads/bulletins/acda093c-80ff-4de6-b5d9-0eb7377325dd.pdf (see the article on regular updating of institutional/programme information, page 5 of the bulletin).

The deadline has passed, but the research did not find an official JAMB statement confirming the percentage of institutions that actually completed updates after 27 November. Therefore:
- Do not assume every institution's IBASS entry is now current.
- Check the exact programme in IBASS before approving any programme rule.
- Record the institution, programme, entry mode, visible requirements, check date and any discrepancy with the institution's current notice.
- If the interactive check cannot be completed or captured, leave that programme unverified. Do not substitute an old PDF or a search-result snippet.

## 3. Institution evidence register

The sources below were checked as official institutional sources. Most are **2026/2027** documents. They are useful historical evidence and formula-engine test cases, but are not approved as 2027/2028 live data.

| Institution / source | What the official source establishes | Missing, conflicting or stale items | Current decision |
|---|---|---|---|
| **FUHSI — B.Sc. Biochemistry**. https://fuhsi.edu.ng/admissions.html and https://fuhsi.edu.ng/academics/programmes/biochemistry/ | 2026/2027 UTME/O'Level requirements and a complete 70/30 aggregate formula; grade points and worked example are recorded in the data governance plan. | 2026/2027 application portal is closed; no completed course-specific IBASS result is recorded; no 2027/2028 formula/notice has been confirmed. | **Historical formula test fixture only. Not live for 2027/2028.** Recheck IBASS and the new cycle's notice before activation. |
| **FUMMSA**. https://fummsa.edu.ng/federal-university-of-medicine-and-medical-sciences-abeokuta-fummsa-2026-2027-admissions-and-eligibility-criteria/ | 2026/2027 notice gives minimum UTME 200, first-choice requirement, five named O'Level subjects, WAEC/NECO only, one sitting for listed medical programmes and up to two for others; aggregate described as 50% UTME + 50% O'Level. | O'Level scoring scale/grade conversion and exact scoring mechanics are not given in the notice; 2027/2028 rules not confirmed. | **Do not enable aggregate calculator.** Requirements may be considered only after 2027/2028 notice and course-specific IBASS verification. |
| **FUSTECH, Epe**. https://admissions.fustech.edu.ng/applicant/guidelines | 2026/2027 guideline describes UTME /400 × 70 and five O'Level subject points contributing 30; grade mapping A1=6 through C6=1; minimum score and general eligibility are stated. | The guideline says maximum one sitting, while another passage mentions uploading first and second sitting results; programme-specific scored subjects need confirmation. The 2026/2027 portal/session status and 2027/2028 status need rechecking. | **Historical formula/schema test only.** Do not publish until the sitting-rule ambiguity, exact programme subjects, IBASS and new-cycle formula are confirmed. |
| **University of Ilorin**. https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf | 2026/2027 notice states 50% UTME/A'Level, 30% Post-UTME and 20% for five relevant O'Level grades. | Component transformations, exact grade conversion and details needed for a reproducible calculation are incomplete in the extracted notice/research. No 2027/2028 confirmation. | **No live calculator.** Keep as hybrid-formula research case only. |
| **KWASU**. https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf | 2026/2027 notice states 70% UTME/DE + 30% five relevant O'Level grades; five relevant credits at up to two sittings, with MBBS one sitting. | O'Level grade conversion and exact programme-specific scored subjects need confirmation. No 2027/2028 confirmation. | **No live calculator.** Keep as historical formula research case only. |
| **UNILAG**. https://unilag.edu.ng/important-notice-on-2026-2027-post-utme-screening-exercise/ | 2026/2027 notice confirms screening eligibility and registration period. | The located 2026/2027 notice does not establish the aggregate formula. The 50/20/30 formula found elsewhere is 2025/2026 and must not be reused. No 2027/2028 formula confirmed. | **Formula unavailable.** Do not calculate. |
| **FUTA**. https://futa.edu.ng/news/1399-extension-of-registration-for-screening-exercise-for-utme-and-direct-entry-candidates-for-the-2026-2027-undergraduate-admissions | 2026/2027 notice gives screening eligibility and registration details. | It calls the process “Post-UTME screening” but the located notice does not state scoring components or an aggregate formula. No 2027/2028 formula confirmed. | **Formula unavailable.** Do not infer a test or formula from the exercise label. |
| **FUOYE**. https://fuoye.edu.ng/programme-minimum-entry-score-for-2026-2027-admission/ | 2026/2027 programme-specific minimum entry scores/cut-offs are published. | A minimum score list is not a complete UTME/O'Level rule set or aggregate formula. No 2027/2028 confirmation. | **Historical cut-off evidence only.** Not a current Finder threshold for 2027/2028. |
| **UNN**. https://www.unn.edu.ng/2026-2027-screening-exercise-for-admission/ | 2026/2027 notice gives first-choice and minimum score eligibility, with screening dates. | No aggregate scoring formula in the located notice; no 2027/2028 confirmation. | **Historical eligibility notice only.** No calculator. |
| **LASU**. https://www.services.lidc.lasu.edu.ng/admissionscreening/ | Official portal displays 2026/2027 minimum UTME score and first-choice/O'Level upload conditions. | No 2027/2028 rule set or complete aggregate formula confirmed. | **Historical eligibility evidence only.** No calculator. |

## 4. Search-result caution

A UNIZIK page surfaced in search with a “2027/2028 admissions now open” heading, but its displayed calendar includes dates in February–October 2026 and other inconsistencies. It is not accepted as evidence for a 2027/2028 admission rule until the institution's actual current notice/portal and JAMB IBASS entry agree.

Search result checked: https://www.unizik.edu.ng/admissions

This illustrates why search snippets and page headings cannot be imported directly into the catalogue.

## 5. What is safe to build into the catalogue now?

At this checkpoint, **no 2027/2028 institution/programme record is approved for public publication**. This is not a failure of the project; it is the correct result of the source gate. The JAMB 2027/2028 UTME registration is underway, but the institution-specific 2027/2028 requirements and formulas needed for a reliable Finder/Calculator have not yet been verified through the official sources checked here.

The existing FUHSI formula remains a regression fixture for arithmetic only. The other 2026/2027 cases remain historical research examples. D1 should remain empty until a programme passes all required checks.

## 6. Batch 2 completion work still required

1. Complete a real course-specific IBASS eligibility check for each proposed programme. The page listing or a search result is not enough.
2. Recheck each institution's 2027/2028 official admissions notice/portal as it is published.
3. Compare IBASS and institution-specific current requirements, resolving any discrepancy before encoding.
4. Verify every O'Level condition against the website's currently supported rule model. Keep unsupported alternatives, passes, subject-specific thresholds and complex sitting policies unpublished.
5. Verify the full aggregate formula, exact scored subjects, grade map, input scales, transformations, course variations and rounding rules before enabling a calculator.
6. Prepare a small starter set only from programmes with sufficient official evidence. If the new cycle's rules are not yet published, use the latest officially published previous-cycle guidance provisionally where available, clearly label its original cycle and publication/check date, warn that the institution may change it, and replace it when current-cycle rules are published. Do not invent missing details or mix rule types from different cycles.
7. Owner reviews the evidence register and approves the official source evidence before any candidate-facing publication.

## 7. Zero-cost constraint

The official interactive IBASS result could not be fully extracted through static page access. A paid/credit-metered browser automation route is not authorised under the project's permanent ₦0/$0 ceiling. Do not purchase credits, subscribe, activate a trial or use an unofficial hidden endpoint. If a specific interactive check needs the account owner's browser, ask only for that one necessary action and provide the exact steps; otherwise continue with other independently verifiable research.


## 8. Additional 2027/2028 prospect checks

### Prime University Abuja — discovery candidate only

Official university page dated 9 December 2026: https://primeuniversity.edu.ng/why-choose-prime-university-abuja/

The page lists undergraduate programmes across Science and Computing, Social and Management Sciences, Law and Allied Medical Sciences. It states a general minimum UTME score of 150 and at least five relevant O'Level credits, ordinarily within two sittings. However, it does not provide the exact IBASS course-level subject combinations, detailed O'Level subjects for each programme or a current aggregate formula. The page itself tells candidates to confirm the applicable programme requirements for the 2027/2028 cycle.

**Decision:** Retain as a potential institution to investigate, not as an approved catalogue record. First verify the university and each selected programme in current IBASS, then obtain a current 2027/2028 admission notice with programme-specific conditions. Do not treat the general score of 150 as every programme's minimum.

### UNIZIK — conflicting page, not accepted

Official page surfaced: https://www.unizik.edu.ng/admissions

It labels its page 2027/2028 admissions but lists a calendar with UTME in February 2026, screening in April 2026, deadline in August 2026 and resumption in October 2026. Those dates precede the current 2027 UTME registration cycle and conflict with the claimed 2027/2028 timeline. The page also provides only broad general requirements and not a complete current programme-by-programme formula.

**Decision:** Do not import this page as 2027/2028 evidence. Seek a dated Registrar/admissions notice and confirm each programme in IBASS before using any detail.



## 9. JAMB 2026 admission-exercise deadlines — important cycle clarification

The JAMB 2026 Bi-Annual Report's section covering the 2026 Policy Meeting guidelines states the end-of-2026 admission-exercise deadlines as:
- Public universities: 31 October 2026.
- Private universities: 30 November 2026.
- Other institutions: 31 December 2026.

Source: https://jamb.gov.ng/uploads/documents/c4631649-c56c-45d9-bb4d-880b282a62db.pdf (section 19, “End of 2026 Admission Exercise”, printed page 50 / extracted lines 3132–3139).

As at 24 December 2026, the stated public- and private-university deadlines have passed. JAMB's homepage still shows a broad “2026/2027 admissions open” banner alongside 2027/2028 UTME registration, but that banner alone does not override the more specific policy-meeting deadlines or establish that a particular institution has an open application window. Individual institutional extensions or special admission notices must be checked directly before any live deadline claim.

**Data decision:** Do not use a generic homepage banner to mark a programme's application window open. The 2026/2027 formula and cut-off research remains historical/cycle-specific; it must not power the 2027/2028 candidate tools. For degree programmes, prioritise new 2027/2028 rules as institutions publish them.


## 10. Further JAMB 2027/2028 source check — 24 December 2026

The official JAMB 2027 UTME application notice explicitly states that the exercise is for the 2027/2028 academic session and includes a reference to the 2027 Integrated Brochure & Syllabus System (IBASS) QR code. JAMB's current homepage also displays the 2027 UTME registration window and a planned March 2027 examination window.

Sources:
- Official 2027 UTME application notice: https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf
- Official JAMB homepage: https://www.jamb.gov.ng/
- Official IBASS brochure-by-institution listing: https://ibass.jamb.gov.ng/brochure-by-institution

The current IBASS listing exposes institution names and “View Courses” actions. This does not itself verify any selected course's UTME combination, O'Level requirements or entry conditions. No additional course-level IBASS result was captured during this check.

A fresh search did not establish a complete official 2027/2028 university notice with both programme-specific requirements and a reproducible aggregate formula. Secondary admission guides, generic institutional pages and old-cycle documents remain discovery aids only; they are not sufficient publication evidence.

**Decision unchanged:** no 2027/2028 institution/programme record or aggregate formula is approved for publication. D1 remains empty until the course-level IBASS check, current institutional notice, formula mechanics and owner approval are all complete.


### FUHSI Biochemistry — owner-captured IBASS detail panel (24 December 2026)

The owner opened the official JAMB IBASS Brochure by Institution page, selected Federal University of Health Sciences, Ila-Orangun, opened the Biochemistry course detail, and supplied a screenshot of the modal. The modal title is “BIOCHEMISTRY” and shows tabs/sections labelled “Direct Entry Requirements” and “O'Level”, but the displayed content area is blank. No UTME subject combination, O'Level subjects/grades, sitting rule or Direct Entry requirement is visible in the supplied capture.

**Evidence outcome:** The interactive course-detail panel was reached, but it returned no visible requirements in this capture. This is not evidence that Biochemistry has no requirements. Treat the IBASS course-level check as **attempted but inconclusive / unavailable**, not as a verified empty rule set. Do not encode empty requirements or infer missing details from the 2026/2027 institutional page. Recheck the panel later or seek a separate current official JAMB/institution source that independently supplies the same course-level details.

Screenshot supplied by owner: `Screenshot_20261224-152528.jpg` (conversation attachment; 24 December 2026).


## 11. Additional official 2027/2028 institution prospect checks — 24 December 2026

### Prime University Abuja — prospect only

Official page (published 9 December 2026): https://primeuniversity.edu.ng/why-choose-prime-university-abuja/

The page lists undergraduate programmes across Science and Computing, Social and Management Sciences, Law and Allied Medical Sciences, including Computer Science, Software Engineering, Cyber Security, Biochemistry, Microbiology, Nursing Science and Public Health. It states a general minimum UTME score of 150 and five relevant O'Level credits, ordinarily within two sittings. The same page explicitly cautions candidates to confirm the requirements applicable to their chosen programme and the 2027/2028 cycle.

**Missing:** course-specific IBASS UTME subject combinations, exact O'Level subjects/grade rules, programme-specific cut-offs and a reproducible aggregate formula. The general entry statement is not enough to configure a Requirements Checker or Aggregate Calculator record.

**Decision:** prospect only. No D1 institution/programme/rule rows approved from this page.

### Ekiti State University (EKSU) — newly approved programme prospect

Official announcement (30 October 2026): https://eksu.edu.ng/eksu-gets-nuc-approval-for-industrial-mathematics-criminology-others/

EKSU reports NUC approval for six new full-time programmes to commence from the 2027/2028 academic session: B.A. Christian Theology; B.Sc. Transport Management; B.Sc. Security and Investment Management; B.Sc. Information and Communication Technology; B.Sc. Industrial Mathematics; and B.Sc. Criminology. The announcement confirms programme approval/commencement but does not state UTME combinations, O'Level requirements, programme cut-offs or aggregate scoring.

**Decision:** useful catalogue-discovery lead only. Verify each programme in current JAMB IBASS and obtain EKSU's official 2027/2028 admission/screening instructions before creating any candidate-facing record.

### UNIZIK — inconsistency rechecked

Official page: https://www.unizik.edu.ng/admissions

The page continues to claim “2027/2028 admissions now open” but its calendar lists UTME in February 2026, Post-UTME in April 2026, application deadline 30 August 2026 and resumption in October 2026. These dates do not align with the 2027 UTME registration window for the 2027/2028 candidate cycle. It also provides only broad requirements and no reproducible aggregate formula.

**Decision:** rejected as current-cycle evidence pending a corrected, properly dated Registrar/admissions notice and course-level IBASS verification.

### Current search outcome

These checks did not yield a complete official 2027/2028 institution/programme record with course-specific requirements and a reproducible aggregate formula. Prime University and EKSU remain prospects; UNIZIK remains rejected pending correction. Do not populate D1 from these discovery pages. Batch 2 remains IN PROGRESS.

## 12. Latest CI verification — 24 December 2026

GitHub Actions Build check run #230 passed for the exact development commit `4aa1a04a82d754a1ab9a85815f934c222c0cd81f`. The immediately preceding FUHSI screenshot-evidence commit was also green in run #229. This confirms the current docs-only research checkpoint has not broken the automated project checks; it does not constitute live browser, D1 or Access acceptance.

Run #230: https://github.com/DarealNovaking/jamb_students_hub/actions/runs/51604508518


### Prime University — programme-page detail follow-up

A further check of the university's official programme pages found more detail than the general institutional page alone:

- **B.Sc. Biochemistry:** minimum JAMB score 150; five O'Level credits including English Language, Mathematics, Biology, Chemistry and Physics. Source: https://primeuniversity.edu.ng/biochemistry/
- **B.N.Sc. Nursing Science:** minimum JAMB score 150; five O'Level credits including English Language, Mathematics, Biology, Chemistry and Physics. Direct Entry page also names two A-Level passes in Chemistry and one of Biology, Zoology or Botany. Source: https://primeuniversity.edu.ng/nursing-science/
- **B.Sc. Computer Science:** minimum JAMB score 150; five O'Level credits including English Language, Mathematics, Physics, Chemistry and one relevant science subject. Source: https://primeuniversity.edu.ng/computer-science-2/
- **B.Sc. Business Administration:** minimum JAMB score 150; five O'Level credits including English Language, Mathematics, Economics and relevant social-science subjects. Source: https://primeuniversity.edu.ng/business-administration/

These are useful institution-published programme details, but the pages do not identify the 2027/2028 cycle or provide a full UTME subject combination, sitting/examination-body policy for each programme, or aggregate formula. The university's 9 December 2026 overview itself tells candidates to confirm programme requirements and the applicable 2027/2028 cycle. The pages therefore remain **prospects requiring IBASS and current-cycle confirmation**, not approved live rules. No D1 records inserted.


## 13. Previous-cycle provisional catalogue candidates — 24 December 2026

The owner has confirmed that they will update the catalogue themselves when each institution publishes its new-cycle rules. Under the new fallback policy, the latest officially published previous-cycle requirements may now be prepared for publication as **provisional previous-cycle guidance**, with the source cycle displayed and an explicit warning. Do not label them as 2027/2028 verified rules.

### Federal University of Science and Technology, Epe (FUSTECH) — strong 2026/2027 provisional candidate

Official screening portal: https://admissions.fustech.edu.ng/ (page labels the 2026/2027 admission screening and 2026/2027 programme subject-requirement table).
Official guidelines: https://admissions.fustech.edu.ng/applicant/guidelines

The portal lists 34 undergraduate programmes and publishes programme-level UTME combinations and O'Level subject requirements. Examples:

- **B.Sc. Computer Science:** UTME English, Mathematics, Physics and one of Chemistry/Biology/Agriculture. O'Level English, Mathematics, Physics and any two of Chemistry, Biology, Agriculture, Further Mathematics or Computer Studies.
- **B.Sc. Biotechnology:** UTME English, Biology, Chemistry and Physics or Mathematics. O'Level English, Mathematics, Biology, Chemistry and Physics.
- **B.NSc. Nursing Science:** UTME English, Physics, Chemistry and Biology. O'Level English, Mathematics, Physics, Chemistry and Biology.
- **B.Eng. Chemical Engineering:** UTME English, Mathematics, Physics and Chemistry. O'Level English, Mathematics, Physics and any two of Chemistry, Computer Studies or Further Mathematics (the page's wording should be reviewed carefully because Chemistry is also named among the required/optional group).

General eligibility on the portal: UTME minimum 185, first-choice institution, five relevant O'Level credits, one sitting, CAPS upload. The portal explicitly says results from different bodies/sittings cannot be combined. The programme page and guidelines list WAEC, NECO and NABTEB as recognised examination bodies.

**Aggregate formula (fully reproducible):** UTME score / 400 × 70; plus O'Level points across five relevant programme subjects / 30 maximum × 30. Grade points: A1=6, B2=5, B3=4, C4=3, C5=2, C6=1; maximum O'Level points = 30 for five subjects. This is a 70% UTME + 30% O'Level formula. The official guidelines describe the five relevant subjects and explicitly publish the grade mapping. No separate Post-UTME score is used in the stated formula.

**Source-quality note:** The main portal and guidelines currently agree on the one-sitting/no-combination policy; use the live official portal wording, not the earlier conflicting extraction that suggested otherwise. Programme-specific requirements are visible in the portal's course list. Before seeding each record, encode only unambiguous subject groups and run it through the requirements/formula test cases. Do not infer the subject list for all 34 programmes from a sample.

**Decision:** This is a strong previous-cycle provisional starter source. It is eligible for structured record preparation, clearly labelled 2026/2027 provisional. No data is inserted into D1 by this research-register update alone.

### FUHSI Biochemistry — previous-cycle provisional candidate, subject to record-level reconciliation

Official 2026/2027 admission page: https://www.fuhsi.edu.ng/admissions.html

The official page publishes 2026/2027 programme requirements and cut-offs. Its 2026/2027 Biochemistry screening formula is reproducible: UTME / 400 × 70; O'Level points / 40 × 30, with A1=8, B2=7, B3=6, C4=5, C5=4, C6=3 across the five named core subjects (English, Mathematics, Physics, Chemistry, Biology). The official page's worked example gives UTME 273 and O'Level total 24/40, producing 65.78/100. The 2026/2027 programme portal is closed, so this is strictly historical/provisional guidance, not an open application notice.

The owner's 24 December IBASS screenshot showed a blank Biochemistry details panel. This remains an inconclusive IBASS attempt; it does not negate the separate 2026/2027 official FUHSI admission-page evidence. The old-cycle rule can be presented only with the source cycle and provisional warning. Reconcile the precise Biochemistry row in the official institutional page before creating the record; do not assume that the general UTME combination applies to every FUHSI programme.

**Decision:** potential provisional record; not yet inserted. Keep its formula distinct from FUSTECH's grade-point mapping.

### Other institutions retained as research leads only

- FUMMSA 2026/2027 publishes a 50% UTME + 50% O'Level aggregate, but the official notice does not provide the O'Level grade conversion/scoring mechanics. Do not automate its aggregate until the missing transformation is established.
- KWASU 2026/2027 publishes 70% UTME/DE + 30% O'Level but the screening notice does not provide a complete grade-point mapping and subject selection rule. Do not automate the aggregate yet.
- UNILORIN 2026/2027 publishes UTME/A'Level 50%, Post-UTME 30%, O'Level 20%, but the complete transformations are not established. Do not automate yet.
- FUSTECH's previous conflicting sitting wording is superseded for this research by the currently accessible official portal/guideline, which states one sitting and no combination. Recheck at data-entry time and retain the exact source URLs.

**Batch 2 decision:** FUSTECH is the first strong previous-cycle provisional catalogue candidate. FUHSI Biochemistry is a second potential candidate pending precise course-row reconciliation. Batch 2 remains open until the initial programme records are fully structured, tested and owner-reviewed; Batch 3 population/integration must not begin with incomplete formulas or ambiguous requirements.


### Draft seed preparation — FUSTECH Biotechnology and Nursing Science

A draft-only seed migration has been prepared at `migrations/0003_fustech_provisional_drafts.sql` for two FUSTECH 2026/2027 programme records:

- Biotechnology: UTME English + Biology + Chemistry + one of Physics/Mathematics; five exact O'Level credits English, Mathematics, Biology, Chemistry and Physics.
- Nursing Science: UTME English, Physics, Chemistry and Biology; five exact O'Level credits English, Mathematics, Physics, Chemistry and Biology.

Both drafts carry the 185 minimum UTME score, first-choice/CAPS conditions, one sitting/no combination policy and the 70/30 formula with A1=6 through C6=1 across the five programme subjects. The migration sets institution/programme/rule `is_published=0`; these rows remain invisible to candidates until the owner reviews and publishes them. The migration has been committed to `development` but has **not** been applied to remote D1. This is preparation for Batch 3, not a claim of live catalogue population.


### Tai Solarin Federal University of Education (TASUED) — previous-cycle lead, aggregate incomplete

Official 2026/2027 screening notice: https://tasued.edu.ng/post-utme-de-admission-screening-exercise-for-the-2026-2027-academic-session/
Official undergraduate requirements: https://tasued.edu.ng/undergraduate-admission/

The 2026/2027 notice states a 160 minimum UTME score, first-choice requirement, five relevant O'Level credits at no more than two sittings, English and Mathematics as compulsory for all programmes, and a point-grading system using UTME score plus the five best relevant O'Level subjects. It refers candidates to the 2026 JAMB brochure for programme subject requirements.

The official notice does **not** specify the exact UTME/O'Level weights, the full grade-to-point mapping, or the scoring transformation. Individual result slips surfaced by search show computed values, but isolated result examples are not accepted as a complete authoritative formula specification.

**Decision:** useful previous-cycle requirements lead; not eligible for an automated Aggregate Calculator record until TASUED publishes the complete formula mechanics. Do not reverse-engineer weights from sample result slips.


### FUSTECH source reconciliation — 24 December 2026

Additional official main-site sources:

- 7 November 2026 2026/2027 screening notice: https://fustech.edu.ng/news/20262027-academic-session-online-undergraduate-admission-screening-exercise — confirms 185 minimum UTME, first-choice condition, five relevant O'Level credits including English and Mathematics, and one sitting. It lists the 34 accredited programmes but does not itself give every programme's exact subject combination.
- Current undergraduate admissions page: https://fustech.edu.ng/admissions/undergraduate — currently states that admission into undergraduate programmes has not yet commenced for the current academic session. Do not claim 2027/2028 admission is open based on the previous-cycle portal.
- 2026/2027 merit-list notice: https://www.fustech.edu.ng/news/fustech-epe-releases-20262027-undergraduate-admission-list — dated 28 November 2026, confirming the 2026/2027 admission process had progressed to the merit-list stage.

The 2026/2027 screening guidelines contain an internal wording conflict: the sitting-policy section (lines 54–56) and FAQ (lines 215–216) say one sitting and prohibit combining WAEC/NECO etc., while a later reminder (line 75) tells candidates to upload both first and second sitting results. The dated university admission notice and the portal's main eligibility policy independently state one sitting. Draft data currently encodes one sitting/no combination based on the repeated explicit eligibility policy, but remains unpublished pending owner review. Keep the conflicting instruction in the source notes; do not hide the discrepancy.

The latest FUSTECH 2026/2027 merit-list publication means its screening is historical, not open. These records may only appear as 2026/2027 provisional guidance until a new official session's rules are published and entered by the owner.


### Expanded FUSTECH provisional draft set — 24 December 2026

The draft-only migration now prepares ten programme records, all for 2026/2027 provisional guidance. Eight additional programmes were selected because the official 2026/2027 portal extraction gives an exact five-subject O'Level set and a sufficiently explicit UTME combination supported by the current checker:

- Forensic Science — UTME English, Biology, Chemistry, and one of Physics/Mathematics; O'Level English, Mathematics, Physics, Chemistry, Biology.
- Marine Science — same explicit UTME alternative and O'Level set as Forensic Science.
- Complementary and Alternative Medicine — UTME English, Physics, Chemistry, Biology; O'Level English, Mathematics, Physics, Chemistry, Biology.
- Health Information Management — UTME English, Physics, Chemistry, Biology; same five O'Level subjects.
- Occupational Therapy — UTME English, Physics, Chemistry, Biology; same five O'Level subjects.
- Physiotherapy — UTME English, Physics, Chemistry, Biology; same five O'Level subjects.
- Prosthetics and Orthotics — UTME English, Physics, Chemistry, Biology; same five O'Level subjects.
- Public Health — UTME English, Physics, Chemistry, Biology; same five O'Level subjects.

Together with Biotechnology and Nursing Science, this makes ten prepared FUSTECH programme drafts. Each draft has the same institution-wide 185 minimum UTME, first-choice/CAPS conditions, one-sitting O'Level policy and official 70/30 scoring scale, while the programme-specific UTME and five O'Level subjects are encoded separately. The 70/30 aggregate components use the official A1=6, B2=5, B3=4, C4=3, C5=2, C6=1 scale.

**Important scope limit:** these are only the programmes whose subject requirements fit the current data model without inventing O'Level subject alternatives. Other FUSTECH programmes require O'Level subject groups/alternatives not currently supported by the checker, so they are intentionally excluded until the data model supports them or exact fixed requirements are published. All ten records remain unpublished in the draft migration; none has been applied to remote D1.


### FUHSI Biochemistry source recheck — 24 December 2026

A fresh direct fetch of the previously cited 2026/2027 admissions URL https://fuhsi.edu.ng/admissions.html now returns HTTP 404. The official Biochemistry programme page https://fuhsi.edu.ng/academics/programmes/biochemistry/ remains accessible and states UTME English, Physics, Chemistry and Biology; five O'Level credits in English, Mathematics, Physics, Chemistry and Biology; and a maximum of two sittings. However, that programme page does not identify the admission session and does not publish the 2026/2027 aggregate formula. The earlier search-indexed 2026/2027 formula page is not sufficient while the direct admission source is unavailable and the current programme page has no cycle label.

**Decision:** Do not seed FUHSI Biochemistry at this time. Retain it as a research lead only. The historical formula may be revisited if a reliable official archived/current-cycle source is recovered, but do not assume the indexed page remains authoritative or that its formula applies to the currently described programme cycle.


### FUHSI official-page index recheck — 24 December 2026

A fresh web index lookup returns the official Biochemistry programme page with a **Last Reviewed: 14 December 2026** marker. It specifies UTME English, Physics, Chemistry and Biology; O'Level credits in English, Mathematics, Physics, Chemistry and Biology; and a maximum of two sittings. Source: https://fuhsi.edu.ng/academics/programmes/biochemistry/.

The official admissions page is also present in search index results with a detailed 2026/2027 formula (70% UTME + 30% O'Level; A1=8, B2=7, B3=6, C4=5, C5=4, C6=3; maximum 40 points across the five core subjects) and a 2026/2027 Biochemistry cut-off of 50.3%. However, a direct fetch of the admissions URL returned 404 during the earlier recheck. The programme page itself has no explicit admission-cycle label and does not state that the formula remains in force for 2027/2028.

**Decision remains unchanged:** do not seed FUHSI Biochemistry aggregate yet. The search-indexed official formula is a useful lead but requires a stable, directly accessible official source or archived official document before the record is promoted. The programme requirements may be retained as an undated recently reviewed official reference, but must not be represented as a confirmed 2027/2028 admission notice.

 
### FUSTECH portal live-state recheck — 24 December 2026

The official undergraduate screening portal now explicitly shows **Applications Closed for new applicants**, **No Active Session 2026/2027 Academic Session**, and session opening/deadline as TBA: https://admissions.fustech.edu.ng/undergraduate. The programme requirements page remains available and exposes the 2026/2027 programme-specific UTME/O'Level combinations: https://admissions.fustech.edu.ng/programme-requirements. This confirms that the ten 2026/2027 programme drafts must be treated as historical/provisional guidance, not as an open application or active 2027/2028 session. Do not add an application-open update based on the older 2026/2027 notice.

### FUMMSA 2026/2027 source recheck — requirement guidance only; aggregate not calculable

Official admission criteria: https://fummsa.edu.ng/federal-university-of-medicine-and-medical-sciences-abeokuta-fummsa-2026-2027-admissions-and-eligibility-criteria/
Official screening notice: https://fummsa.edu.ng/official-notice-post-utme-screening-exercise/
Official cut-off table: https://fummsa.edu.ng/2026-2027-approved-cut-off-points-of-programmes/

The 2026/2027 official criteria state UTME minimum 200, first-choice status, age 16 by 30 September 2026, five O'Level credits in Biology, Chemistry, English, Mathematics and Physics, and WAEC/NECO only. Medicine, Nursing, Pharmacy, Dental Surgery, Optometry and Physiotherapy require the five credits in one sitting; other programmes may use up to two sittings. The notice states a 50% UTME + 50% O'Level aggregate. The official criteria do not specify the grade-to-point conversion or the exact O'Level scoring transformation, and the broad notice does not establish the full course-specific UTME subject combinations.

FUMMSA's official news page includes an August 2026 Post-UTME deadline and a 2026/2027 approved cut-off table, so the 2026/2027 exercise is historical. The page also contains an earlier general statement saying the exercise had not commenced; later dated notices/cut-offs supersede that earlier status. Do not label the 2026/2027 application as currently open.

**Decision:** Do not seed an automated FUMMSA aggregate. The weight split alone is insufficient to calculate the O'Level component. Course-specific UTME subject combinations are also not fully established by these sources. Keep FUMMSA as a research lead until official scoring mechanics and course-level requirements are available.


### FUTMINNA 2026/2027 portal review — 24 December 2026

Official programme requirements and cut-offs: https://eportal.futminna.edu.ng/ePortal_V2/utme/index.php
Official screening notice: https://futminna.edu.ng/2026-2027-pre-admission-screening-exercise-2026-utme-de/
General undergraduate requirements: https://futminna.edu.ng/apply-to-futminna/

The official portal publishes programme-level UTME core subjects, options and departmental cut-offs for 2026/2027. A first set of ten programmes was selected for draft preparation: Nursing Science (220), Medicine and Surgery (250), Computer Science (200), Microbiology (180), Biochemistry (180), Doctor of Pharmacy (230), Computer Engineering (200), Civil Engineering (200), Architecture (200), and Software Engineering (200). UTME core subjects and option groups are represented separately, with Use of English compulsory. The separate official screening notice confirms first-choice status and a general UTME minimum of 150 subject to higher programme-specific cut-offs.

The portal's O'Level table is not sufficiently explicit for this checker: its Core/Options presentation lists subject pools but does not clearly state the number of required credits and compulsory versus alternative-credit logic for every selected programme. Do not convert these pools into a fixed five-credit rule. The portal also does not provide an aggregate formula or O'Level grade conversion.

**Decision:** Prepare ten unpublished, source-linked UTME-only drafts for owner review. Do not create O'Level or aggregate rules until authoritative subject-credit logic and formula mechanics are established. The records are 2026/2027 previous-cycle provisional guidance only; the screening exercise is historical/closed, not an open 2027/2028 admission notice. Migration 0004 is draft-only and has not been applied to remote D1.


**Validation:** GitHub Actions run #311 passed TypeScript typecheck, all automated tests (including the FUTMINNA migration integrity test), and production build on 24 December 2026. Migration 0004 remains unapplied to remote D1 and all ten programmes/rules remain unpublished.


### University of Jos (UNIJOS) — 2026/2027 screening and cut-off evidence recheck — 24 December 2026

Official notice (published 10 July 2026): https://www.unijos.edu.ng/registration-procedures-and-cut-marks-unijos-20262027-post-utmede-screening-exercise/

Official screening PDF: https://unijos.edu.ng/sites/default/files/2026-07/2026%20UTME%20AND%20DE%20SCREENING%20PROCEDURE.pdf

The notice states that candidates must have selected UNIJOS as first choice, gives a general UTME minimum of 180 subject to higher programme cut-offs, and records the 2026 screening registration window as 13 July–12 September 2026. The published table lists differentiated thresholds for programmes including Medicine and Surgery (250), Law (240), Nursing Sciences (220), Medical Laboratory Science (220), Doctor of Pharmacy (230), Computer Science (220), Biochemistry (200), Architecture (200), and several other programmes.

**Source-quality caveat:** although the notice is dated 10 July 2026 and invites 2026 UTME candidates for the 2026/2027 screening exercise, the cut-off table heading in the page/PDF refers to “UTME 2025/2026 admission”. This internal cycle-label inconsistency must be resolved before treating any individual threshold as a verified 2026/2027 rule. The separate 2026/2027 screening PDF establishes screening eligibility and cut-off figures but does not provide a complete aggregate formula or programme-level UTME subject combinations. A search also surfaced individual departmental pages (for example, Accounting) and a Biochemistry handbook, but those pages/documents are not a complete, current-cycle programme dataset and do not establish a 2026/2027 aggregate method.

**Decision:** Do not prepare UNIJOS calculator records or publish the cut-off table as unqualified current guidance. Retain it as a source-backed research lead with an explicit cycle-label discrepancy. Obtain a corrected official cut-off schedule or written clarification, verify programme-level UTME/O'Level requirements in current IBASS, and locate a complete official aggregate formula before creating corresponding rules. The 2026/2027 screening window is historical/closed; it must not be presented as an open 2027/2028 application.


### JAMB 2026 Training Manual — general O'Level baseline for provisional guidance

Official 2026 JAMB Training Manual: https://jamb.gov.ng/PDFs/2026/2026%20TRAINING%20MANUAL%20%20final.pdf

The manual's general entry requirements for 100-level degree admission state a minimum of five O'Level credit passes in English and other relevant subjects, obtained in no more than two sittings. It also states that Mathematics is mandatory for Science/Technology and Social Science programmes. This is a general JAMB baseline, not a replacement for programme-specific IBASS requirements or stricter institutional conditions. The manual is for the 2026 cycle and must be labelled as previous-cycle general guidance if used while 2027/2028-specific information is unpublished.

**Data decision:** This source may support a clearly separated “general JAMB baseline” explanation in the Requirements Checker. It must not be used to infer the other four subjects for a particular course, override a one-sitting rule, waive a higher grade requirement, or replace current course-level IBASS verification. The 2027/2028 IBASS checker remains the authoritative place to test a selected institution/programme, but its interactive result must be captured and reviewed rather than inferred from the static form.



## 12. Additional formula completeness checks — UNILORIN and KWASU — 24 December 2026

### University of Ilorin — 2026/2027 hybrid formula is only partially calculable

Official 2026/2027 pre-admission screening instructions: https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf

The official notice explicitly gives the aggregate weights: UTME/A'Level 50%, Post-UTME screening 30%, and five relevant O'Level grades 20%. The notice does not specify how the five O'Level grades are converted into the 20-point component, nor does it give a complete grade-to-point mapping or a reproducible O'Level scoring rule.

The 2025/2026 official notice also uses the same 50/30/20 weight split, which shows recurrence across two cycles but does not establish that the missing O'Level mechanics can be inferred. A secondary calculator likewise reports that only the first 80% can be worked out and that the university handles the O'Level component; this is discovery/context only, not authority for the institution's internal scoring method.

**Decision:** UNILORIN may be listed as a formula-research lead, but do not present a complete aggregate calculator. Do not calculate a misleading “aggregate” out of 80 as though it were the final score. If the product later supports an explicitly named partial-component estimator, it must say that 20% is excluded and the result is not the institution's final aggregate; this requires a deliberate product decision and should not be introduced silently.

Sources:
- Official 2026/2027 notice: https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf
- Official 2025/2026 notice: https://www.unilorin.edu.ng/events/2025-2026-pre-admission-screening-registration-2/
- Secondary discovery/context only: https://skolra.ng/jamb-aggregate-calculator

### Kwara State University (KWASU) — weight split confirmed, O'Level conversion missing

Official 2026/2027 screening procedure: https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf

The Registrar's 2026/2027 notice states an aggregate of UTME/DE score 70% and five relevant O'Level grades 30%. It also states five relevant O'Level credits at no more than two sittings, except MBBS, which requires one sitting. The notice does not give the grade conversion or a reproducible transformation for the five O'Level grades. The university's undergraduate studies page repeats the weights and sitting rule but does not add the missing scoring mechanics.

**Decision:** Do not enable a full KWASU aggregate calculator until the official O'Level point mapping/transformation and exact programme-specific scored subjects are obtained. The 2026/2027 notice is previous-cycle provisional evidence only, not a confirmed 2027/2028 formula. Do not fabricate the missing 30% component.

Sources:
- Official 2026/2027 screening procedure: https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf
- Official undergraduate studies page: https://kwasu.edu.ng/undergraduates-studies/

### UNIJOS — source-label discrepancy reconfirmed

The official 2026/2027 screening page is dated 10 July 2026 and invites 2026 UTME/DE candidates, but its linked departmental cut-off table is headed “UTME 2025/2026 admission”. The PDF itself repeats that heading. The official notice gives screening eligibility and cut-offs but no full aggregate formula or programme-level subject-combination dataset.

**Decision unchanged:** keep UNIJOS out of the candidate-facing catalogue until the cycle-label discrepancy is clarified and complete course-level requirements/formula evidence is obtained.


## 13. FUNAAB and FUOYE prospect review — 24 December 2026

### Federal University of Agriculture, Abeokuta (FUNAAB)

Official 2026/2027 admission portal: https://mail.admission.funaab.edu.ng/2026/index.php  
Official 2026 programme requirements PDF: https://www.admission.funaab.edu.ng/2026/files/FUNAABAdmissionRequirements.pdf  
Official FUNAAB Help Desk composite-score article: https://helpdesk.funaab.edu.ng/knowledgebase.php?article=30

The 2026/2027 admission portal describes admission through JAMB CAPS based on carrying capacity, programme minimum UTME score, and O'Level/UTME/DE subject requirements; it does not state a numerical aggregate weighting in the retrieved page. The official 2026 programme-requirements PDF provides course-level UTME subjects and O'Level requirements for multiple programmes.

The official Help Desk article describes a 50:50 UTME/O'Level composite, a six-grade points scale (A1=6, B2=5, B3=4, C4=3, C5=2, C6=1), five core O'Level subjects, a special rule for Agriculture in lieu of Biology, a one-point deduction when combining two O'Level results, O'Level composite = total points × 5/3, and UTME composite = UTME score ÷ 8. However, the article is approximately nine years old and is not tied to the 2026/2027 or 2027/2028 admission cycle. The current 2026/2027 portal does not confirm that this legacy formula remains in force.

**Decision:** FUNAAB is a strong requirements-data research prospect because its official 2026 PDF provides programme-level details. Do not use the legacy Help Desk formula for the 2026/2027 provisional aggregate unless a current-cycle Registrar/admission notice or portal confirms it. Do not infer that the old formula remains current simply because the article remains online. Obtain current-cycle formula confirmation and course-specific IBASS checks before publishing. No FUNAAB calculator migration prepared.

### Federal University Oye-Ekiti (FUOYE)

Official 2026/2027 screening portal: https://www.putme.fuoye.edu.ng/utme/index.php  
Official 2026/2027 programme requirements page: https://www.putme.fuoye.edu.ng/utme/index.php  
Official 2026/2027 minimum-score notice: https://fuoye.edu.ng/programme-minimum-entry-score-for-2026-2027-admission/  
Official 2026/2027 candidate guide: https://fuoye.edu.ng/wp-content/uploads/2026/02/FOUYE-Post-UTME-Admission-Screening-Registration-GUIDE.pdf

The official portal publishes programme-level UTME core and optional subjects, O'Level core and optional subject pools, and programme minimum scores. The guide also documents portal workflow and result handling. However, the exact number/logic of O'Level optional subjects and the full screening scoring method must be confirmed from the actual official screening result/portal instructions before encoding a calculator. The retrieved official materials do not establish a complete aggregate formula. The often-circulated 60% UTME + 30% O'Level + 10% sitting split and A1–C6 point mapping were found only in secondary admission guides during this check, not in the official source set.

**Decision:** FUOYE is a strong requirements-data prospect, but not yet an aggregate-calculator candidate. Do not import secondary formula claims. Verify selected programmes in current IBASS, reconcile the portal's core/optional O'Level logic, and obtain an official formula before creating candidate-facing rules. 2026/2027 records would be previous-cycle provisional guidance only, not confirmed 2027/2028 rules.


## 14. FUNAAB 2026/2027 UTME-only starter drafts — 24 December 2026

### Fresh official source set

- 2026/2027 admission landing page: https://admission.funaab.edu.ng/2026/
- 2026/2027 UTME candidate information: https://admission.funaab.edu.ng/2026/utme-information.php
- 2026/2027 programme requirements PDF: https://admission.funaab.edu.ng/2026/files/FUNAABAdmissionRequirements.pdf
- Legacy Help Desk formula article: https://helpdesk.funaab.edu.ng/knowledgebase.php?article=30

The current 2026/2027 admission pages state that admission is through JAMB CAPS and depends on programme carrying capacity, programme minimum UTME score, and course-specific O'Level/UTME/DE requirements. The UTME information page states five SSC credits in English, Mathematics, Chemistry, Physics and Biology at no more than two sittings for Agriculture, Engineering, Biosciences, Physical Sciences, Computing Sciences and Veterinary Medicine programmes. The programme PDF supplies explicit UTME subject combinations, including merged rows that apply the same combination to multiple named courses.

### Ten unpublished UTME-only programme drafts prepared

Migration `0005_funaab_utme_drafts.sql` prepares these ten previous-cycle programme entries, each with one source-linked 2026/2027 UTME rule:

- Biochemistry — Chemistry, Biology, Mathematics.
- Microbiology — Chemistry, Biology, Mathematics.
- Computer Science — Chemistry, Mathematics, Physics.
- Cyber Security — Chemistry, Mathematics, Physics.
- Data Science — Chemistry, Mathematics, Physics.
- Civil Engineering — Chemistry, Mathematics, Physics.
- Mechanical Engineering — Chemistry, Mathematics, Physics.
- Veterinary Medicine — Chemistry, Biology, Physics.
- Public Health — Chemistry, Biology, Physics.
- Chemistry — Chemistry, Mathematics, Physics.

Use of English is recorded as compulsory for each rule, consistent with the application's existing subject-selector convention. The official PDF does not supply a programme minimum UTME score in the extracted rows, so no minimum score has been invented. Programme faculty labels are left blank rather than guessed from potentially inconsistent college naming.

### Explicit exclusions

The 2026/2027 UTME information page gives a general five-credit O'Level baseline and a maximum of two sittings for the listed programme groups. However, it does not establish all examination-body acceptance and combined-result details required by the current O'Level rule schema. Therefore migration 0005 deliberately contains no O'Level rules. The current 2026/2027 admission portal also does not confirm an aggregate scoring method.

The Help Desk 50:50 formula remains an approximately nine-year-old article. It describes A1=6 through C6=1, O'Level composite = points × 5/3, and UTME composite = score ÷ 8, but no current-cycle Registrar notice or current admission portal confirmation was found. It is not accepted as a 2026/2027 provisional formula merely because the article remains online.

**Decision:** prepare only the ten UTME subject-combination drafts. All programme and rule rows are marked unpublished. Do not create O'Level or aggregate entries until the missing details are officially confirmed and representable. Treat the records as 2026/2027 previous-cycle provisional guidance only; they do not establish an open 2027/2028 admission exercise. Migration 0005 has not been applied to remote D1.

### Automated integrity test

Added `tests/funaab-draft-migration.test.mjs` to check the ten programme/rule counts, source/cycle linkage, unpublished status, expected subject combinations, compulsory English condition, and deliberate absence of unsupported O'Level/aggregate rules. CI must pass on the final documentation/code branch head before treating the migration as validated.


## 15. FUOYE 2026/2027 UTME-only draft scope — 24 December 2026

Official 2026/2027 screening portal: https://www.putme.fuoye.edu.ng/utme/index.php

The official portal explicitly states that the 2026/2027 UTME application portal is closed. It lists programme-level UTME core subjects, option pools, O'Level core/option pools and programme cut-off marks. Its table is not uniformly structured: many programmes have a large option pool without a stated number of options required, and the O'Level table similarly does not define the number of credits to be selected from the optional pool. The portal's introductory note says English Language and Mathematics are compulsory O'Level requirements for all programmes; that statement alone does not resolve each programme's complete credit-count logic.

### Three fully explicit UTME-only drafts prepared

Migration `0006_fuoye_utme_drafts.sql` includes only the three programme rows whose UTME table explicitly lists three core subjects and no option group:

- Geophysics — Physics, Chemistry and Mathematics; 2026/2027 cut-off 150.
- Mathematics — Mathematics, Physics and Chemistry; 2026/2027 cut-off 150.
- Physics — Physics, Mathematics and Chemistry; 2026/2027 cut-off 150.

Use of English is recorded as compulsory. These are 2026/2027 previous-cycle provisional records only; the official portal currently says the UTME portal is closed. All programme and rule records remain unpublished.

### Explicit exclusions

No O'Level rules were added because the portal's option pools do not establish a reliable count/selection rule for the current checker. No aggregate rule was added because the official portal does not provide a complete scoring formula or grade/sitting conversion. Other programmes with ambiguous or broad UTME option pools were intentionally excluded rather than guessed.

**Decision:** retain only the three fully explicit UTME subject/cut-off drafts. Do not present the 2026/2027 application as open or these records as confirmed 2027/2028 rules. Complete individual IBASS checks and owner review before any candidate-facing publication. Migration 0006 has not been applied to remote D1.

Added `tests/fuoye-draft-migration.test.mjs` to check the three source-linked unpublished records, cut-offs, exact core subjects and deliberate absence of unsupported O'Level/aggregate rules.


## 16. Federal University of Technology, Akure (FUTA) — 2026/2027 screening notice review — 24 December 2026

Official Registrar's notice: https://portal.futa.edu.ng/home/news/1399

The official extension notice confirms that the 2026/2027 screening exercise was for candidates who selected FUTA as first choice. It sets a general UTME eligibility minimum of 180 for all courses/programmes and requires at least five O'Level credits including English Language and Mathematics, at no more than two sittings, from WAEC, NECO, NABTEB or equivalent. It also states that the O'Level result must be uploaded to JAMB CAPS and that the screening registration deadline was extended to 31 July 2026. The notice says the previously suspended MBBS programme had been reinstated for that cycle.

**Important distinction:** the 180 score is the university-wide screening eligibility floor in this notice, not a programme-specific departmental admission cut-off or a guarantee of admission. The notice does not publish each programme's exact UTME subject combination, the remaining three course-specific O'Level subjects, or an aggregate formula/scoring method.

**Decision:** FUTA is a relevant local research lead, but do not create course-level UTME/O'Level or aggregate rules from this notice alone. Do not encode the general five-credit baseline as if it supplied the missing course-specific subjects. Obtain current IBASS results and authoritative programme requirements, plus a complete official scoring method, before creating candidate-facing rules. The 2026/2027 screening deadline is historical; do not describe the exercise as open.


## 17. JAMB 2027/2028 cycle and 2027 UTME brochure status — 26 December 2026

### Official JAMB evidence reviewed

- JAMB's 2027 UTME application notice states that the examination is for admission into the **2027/2028 academic session**: https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf
- JAMB's 2027 UTME activity schedule lists ePIN sales from 3 December 2026 to 15 January 2027, UTME registration from 7 December 2026 to 17 January 2027, mock examination on 20 February 2027, and UTME from 15 to 25 March 2027: https://www.jamb.gov.ng/uploads/bulletins/6cdf0c79-08b9-4468-a12a-ea11929e75ad.pdf
- JAMB's 2026 bi-annual report, in its record of the 2026 Policy Meeting, says institutions were to update programme requirements for the 2027 UTME brochure through IBASS; amendment/addition requests were due before 31 October 2026, and published requirements become binding. The same report says JAMB's Admissions Department had commenced collation of the 2027 UTME/DE brochure: https://www.jamb.gov.ng/uploads/documents/c4631649-c56c-45d9-bb4d-880b282a62db.pdf
- JAMB Bulletin dated 16 November 2026 reported that 50% of universities on record had not updated IBASS at that point. JAMB said it had left the update window open until 27 November 2026. This is a dated snapshot, not proof of the final completion rate after that date: https://www.jamb.gov.ng/uploads/bulletins/acda093c-80ff-4de6-b5d9-0eb7377325dd.pdf

### Data and product decisions

- Treat 2027/2028 as the target admission cycle for candidates registering for the 2027 UTME. Keep the candidate experience free of an admission-session selector as already decided; cycle remains internal data provenance and must be displayed where provisional or historical rules are shown.
- Do not assume that every institution completed its 2027 brochure/IBASS update by 27 November. The last JAMB-wide completion figure located is the 16 November snapshot. Check the exact institution and programme in current IBASS and cross-check the institution's own current official material before drafting candidate-facing rules.
- Do not roll 2026/2027 cut-offs, screening formulas, O'Level policies or programme offerings into 2027/2028 as though current. Where no complete 2027/2028 rule is published, the latest complete official prior-cycle rule may only be used as clearly labelled provisional guidance, with its exact source cycle and a reconfirmation warning.
- JAMB's 2027 brochure policy makes published programme requirements binding; use the published IBASS programme rule as a core verification source, not an unofficial admission blog or an institution-wide general notice as a substitute for course-level evidence.
- No new institution/programme records or migration were created from these JAMB-wide sources. They establish the target cycle and verification process, not institution-specific requirements or aggregate formulas.

**Next research action:** perform course-specific 2027/2028 IBASS checks for a small shortlist of institutions/programmes and capture the exact result, date checked, programme identity/campus, UTME subjects and O'Level rules. If IBASS cannot be reliably inspected for a course, mark that course blocked rather than infer its requirements.


## 18. 2027/2028 IBASS live-checker access and verification limitation — 26 December 2026

### Official sources inspected

- JAMB's live eligibility checker / IBASS: https://eligibility.jamb.gov.ng/
- JAMB's IBASS brochure-by-institution catalogue: https://ibass.jamb.gov.ng/
- JAMB's current News page: https://jamb.gov.ng/News
- JAMB's 2026 Training Manual points candidates to IBASS for the e-Brochure/e-Syllabus: https://jamb.gov.ng/PDFs/2026/2026%20TRAINING%20MANUAL%20%20final.pdf

### What is observable

The live checker exposes fields for mode of entry, institution type/category, institution, programme, O'Level credits, O'Level passes and UTME subject combination (English is selected by default). The checker is therefore the correct official workflow for testing a candidate/programme combination. JAMB's News page confirms the 2027 UTME is for the 2027/2028 academic session and the application notice is live.

The indexed/static rendering of the live checker does not expose the dynamic institution/programme option lists or the final eligibility result. The institution brochure catalogue has programme pages, but the pages surfaced in this check are not evidence that every listed requirement is the final 2027/2028 version. No course-specific 2027/2028 IBASS output was captured in this pass.

### Data decision

- Do not describe any 2027/2028 course requirement as IBASS-verified based only on the checker's visible form or a static page listing.
- A course may be marked verified only after the actual institution and programme are selected in the live checker and the result/details are captured, with check date and exact campus/programme identity, then cross-checked against the institution's current official material.
- If the dynamic checker cannot be reliably operated or the 2027/2028 result is not yet available, keep the course blocked for current-cycle verification. Use the latest complete official previous-cycle evidence only as clearly labelled provisional guidance under the existing fallback policy.
- Prioritise the already researched starter institutions (FUSTECH, FUTMINNA, FUNAAB, FUOYE and FUTA) for a small, manageable course shortlist; do not expand the catalogue just to increase record counts.

**Next action:** obtain actual live-checker outputs for a deliberately small set of high-demand programmes and capture the complete O'Level/UTME requirements. Do not create new rule rows from incomplete or search-snippet-only evidence.


## 19. JAMB's reported 2027 UTME subject-combination engine — 26 December 2026

JAMB Bulletin Vol. 4 No. 114, dated 14 December 2026, reproduces a press report headed “2027 UTME: JAMB Unveils Tool to Resolve Subject Combination Differences” (Punch, 6 December 2026). The report says JAMB has developed an enhanced subject-combination engine that considers candidates' selected institutions, proposed courses and applicable subject requirements, to identify combinations suitable for their first, second and third choices. Source: https://jamb.gov.ng/uploads/bulletins/0f2a1aca-79d0-4b7b-b4d3-f51b7044d951.pdf (Education in the Media, page 15).

**Evidence qualification:** this is a JAMB-hosted bulletin reproducing a Punch report, not a technical specification or a direct product launch notice for the engine. It does not document a public API, integration mechanism, exact supported institution choices or the engine's final validation logic. The live JAMB IBASS eligibility checker remains the directly observable official workflow.

**Product decision:** keep JAMB Match Hub's Subject Combination Checker institution/course-aware and independently source-backed. Do not claim integration with JAMB's new engine, scrape or depend on a private endpoint, or replace the checker with an unverified interpretation of the press report. Reassess only if JAMB publishes an official public interface or detailed operational guidance. The feature should continue to explain institution-specific variation and warn candidates to confirm their selected choices in JAMB's own official registration flow.

## 20. Official JAMB 2027 UTME notice added to Admission Updates — 26 December 2026

### Primary source

JAMB's official notice: https://www.jamb.gov.ng/uploads/news/4e9e0d7e-3c1c-48ad-8c50-36264d9670b0.pdf

JAMB's official News page lists the 2027 UTME application-document notice on 4 December 2026: https://www.jamb.gov.ng/News

### Verified details recorded

- Admission cycle: 2027/2028.
- General age threshold: candidate should be 16 by 30 September 2027. The notice separately describes an exceptional underage assessment/waiver process; do not flatten this into an absolute ban or imply that every underage candidate qualifies.
- ePIN vending: 3 December 2026–15 January 2027.
- UTME registration: 7 December 2026–17 January 2027.
- Optional mock UTME: 20 February 2027.
- UTME: 15–25 March 2027.
- Notice publication date: 4 December 2026 (JAMB News listing); last checked: 26 December 2026.

### Implementation

Migration `0007_jamb_2027_utme_notice.sql` adds this as a published, current Admission Updates notice with a 17 January 2027 deadline. The public API automatically stops showing it after the deadline until it is rechecked and updated. A regression test checks the seed's cycle, dates, official JAMB source and published/current state.

**Release boundary:** the migration is committed to `development` only. It has not been applied to remote D1 and the notice has not been deployed. Recheck JAMB's official page before any later deployment if the registration window is extended or amended.


## 21. FUSTECH official portal status recheck — 26 December 2026

### Official pages checked

- Undergraduate screening portal: https://admissions.fustech.edu.ng/undergraduate
- University admissions page: https://www.fustech.edu.ng/admissions/undergraduate
- Official 2026/2027 screening notice and extension remain in the institution's news archive.

### What the pages currently say

The screening portal currently labels the 2026/2027 academic session as having **no active session**, with opening/deadline shown as TBA. The university's admissions page says admission has not yet commenced for the current academic session and that announcements will be communicated only through the official university website. The most recent detailed screening notice located in this pass is still explicitly for 2026/2027, not 2027/2028.

### Data decision

- Keep FUSTECH's existing 2026/2027 source material as historical/provisional evidence only.
- Do not treat the 2026/2027 minimum UTME score, one-sitting condition, subject rules or 70/30 screening formula as verified 2027/2028 rules.
- Do not infer that the university has opened or closed its 2027/2028 admission exercise from a page that still labels 2026/2027 or says “current academic session” without naming the cycle.
- Recheck after JAMB UTME and the university publishes a clearly identified 2027/2028 screening notice. Until then, no 2027/2028 FUSTECH aggregate formula should be enabled.



## 22. Additional official source review and FUSTECH rule-scope correction — 26 December 2026

### FUSTECH — 2026/2027 official portal recheck

Official pages inspected:
- Screening guidelines: https://admissions.fustech.edu.ng/applicant/guidelines
- Programme requirements checker: https://admissions.fustech.edu.ng/programme-requirements

The screening guideline explicitly labels the exercise 2026/2027 and states:
- Minimum UTME score: 185.
- FUSTECH must be first choice on JAMB CAPS before the application is processed.
- Five relevant O'Level credits, including English Language and Mathematics.
- Accepted examination bodies: WAEC, NECO and NABTEB.
- Maximum one sitting; its FAQ explicitly says candidates cannot combine two O'Level results.
- Screening formula: UTME contributes 70%; the five relevant O'Level subjects contribute 30%.
- O'Level grade points: A1=6, B2=5, B3=4, C4=3, C5=2, C6=1.

The guideline also tells candidates to upload both first- and second-sitting result documents to CAPS. This is a document-upload instruction and is not, by itself, permission to combine the results for admission. The same page's explicit one-sitting policy and FAQ prohibit combining results. The previous register/migration wording that called these statements contradictory was inaccurate and has been corrected.

The separate programme checker is interactive. Static page output shows the programme selector and subject-selection workflow, but does not expose the selected programme's complete O'Level subject list or the result returned for each programme. Therefore the general five-credit rule and general 70/30 formula do not establish which five subjects are scored for every programme.

**Data correction in migration 0003:**
- Retain the ten programme-specific 2026/2027 UTME draft rules as previous-cycle drafts.
- Set all ten programme O'Level rules to unverified until the exact five subjects for each programme are captured from the course checker.
- Set all ten dependent aggregate rules to unverified because their O'Level subject keys cannot yet be substantiated programme by programme.
- Keep all records unpublished. The candidate-facing checker and aggregate calculator must not consume these rows as verified rules.
- The general one-sitting/no-combination policy is now documented without the earlier false conflict.

This is a safety downgrade, not a removal of the research drafts. It avoids presenting one generic O'Level subject set as correct for every FUSTECH programme.

### FUTMINNA — official programme information cross-check

Official pages inspected:
- General application and programme requirements: https://futminna.edu.ng/apply-to-futminna/
- Newly approved programme UPASE table: https://futminna.edu.ng/universitys-pre-admission-screening-exercise-upase-2/

The general page states first-choice eligibility, course-specific UTME minimum scores, five relevant O'Level credits including English and Mathematics at not more than two sittings, and provides programme-level O'Level/UTME subject tables. The UPASE page separately lists some newly approved programmes and their subject structures.

**Limitation:** the general page does not clearly identify its applicable admission cycle in the extracted content, and the newly approved-programmes page is not a complete dated 2027/2028 notice. Do not silently overwrite the existing 2026/2027 draft set with this undated page or relabel it as 2027/2028. The current checker also cannot represent every FUTMINNA O'Level structure safely (including pass-only conditions and multiple alternatives). Retain the ten 2026/2027 UTME drafts as historical/provisional research only; no O'Level or aggregate rule is added.

### FUNAAB — official programme and formula source cross-check

Official 2026/2027 programme requirements PDF:
https://admission.funaab.edu.ng/2026/files/FUNAABAdmissionRequirements.pdf

The PDF's programme table confirms course-grouped UTME subject combinations and O'Level requirements. Some table rows share requirements across named programmes, and special-consideration notes add course-specific conditions. This supports the existing decision to transcribe only explicit UTME rows and not flatten the PDF's merged cells or special remarks into a generic rule.

FUNAAB's official current-cycle UTME information page:
https://admission.funaab.edu.ng/2026/utme-information.php

It states five credits in English, Mathematics, Chemistry, Physics and Biology at up to two sittings for specified programme groups, and a different Social/Management Science subject pattern. The existing FUNAAB draft deliberately leaves O'Level rules unencoded because the current rule model cannot represent all relevant group-specific and subject-variation details safely.

A separate FUNAAB Helpdesk article describes a 50/50 UTME/O'Level composite formula and detailed O'Level point treatment:
https://helpdesk.funaab.edu.ng/knowledgebase.php?article=30

However, that article is approximately nine years old. It is not evidence that the 50/50 formula remains in force for 2026/2027 or 2027/2028. Do not import it into the live Aggregate Calculator or describe it as a current formula. It is only a research lead for a future dated institutional confirmation.

### Prime University Abuja — prospect retained, not seeded

Official general admission page:
https://primeuniversity.edu.ng/admission/

It states a general minimum UTME score of 150, five relevant O'Level credits including English and Mathematics, and up to two sittings. Its December 2026 programme overview lists a range of undergraduate courses and says candidates should confirm programme-specific requirements for 2027/2028:
https://primeuniversity.edu.ng/why-choose-prime-university-abuja/

But the linked application portal surfaced during this check is labelled “2026 Session” and gives a 31 December 2026 deadline:
https://admissions.primeuniversity.edu.ng/

This creates a cycle-label ambiguity: the university's general/marketing content refers to 2027/2028 candidate preparation, while the application portal itself identifies a 2026 session. No programme-specific current-cycle UTME/O'Level mapping or aggregate formula was established in this check.

**Decision:** keep Prime University as a prospect only. Do not seed it as a 2027/2028 catalogue institution until the admissions office or a clearly dated 2027/2028 notice confirms the cycle and programme-level requirements. The general score of 150 must not be applied as a universal programme threshold.

### Batch 2 decision after this pass

- FUSTECH: ten 2026/2027 UTME drafts retained; ten O'Level and ten aggregate drafts downgraded to unverified pending programme-level subject evidence.
- FUTMINNA: ten 2026/2027 UTME drafts retained as provisional; no new current-cycle rules added from undated pages.
- FUNAAB: ten 2026/2027 UTME drafts retained; O'Level and aggregate remain unencoded/unavailable; the old 50/50 helpdesk formula is not accepted as current evidence.
- FUOYE: three 2026/2027 UTME drafts remain historical/provisional; no current-cycle O'Level or aggregate rule added.
- Prime University: prospect only; not seeded.
- No 2027/2028 institution-specific rule is approved for publication by this research pass. No remote D1 migration or deployment was performed.


## 23. FUOYE 2026/2027 programme minimum-score evidence — 26 December 2026

Official source: https://fuoye.edu.ng/programme-minimum-entry-score-for-2026-2027-admission/

FUOYE's official page explicitly identifies the table as the approved minimum entry scores for its 2026/2027 academic programmes. It includes materially different programme thresholds, for example Medicine and Surgery 280, Nursing Science 240, Medical Laboratory Science 230, Doctor of Pharmacy 230, Accounting 200, Computer Science 200, and a number of programmes at 150. The page says the 2026 UTME candidates must have selected FUOYE as their choice institution and directs applicants to the online UPASE portal.

**Data decision:** This is useful programme-specific previous-cycle cut-off evidence, but it is not a complete course eligibility rule or aggregate formula. Do not convert the values into 2027/2028 thresholds, do not treat the 150 minimum as universal, and do not add a calculator rule from this table. Keep the existing FUOYE 2026/2027 draft records cycle-labelled and unpublished until a 2027/2028 institutional notice and course-specific IBASS checks support them.

The same review reconfirmed that FUTMINNA's general programme-requirements page exposes a substantial O'Level/UTME table but is not itself labelled with the 2027/2028 cycle; the 2026/2027 screening notice remains the dated previous-cycle anchor. FUNAAB's current located UTME page and programme PDF are explicitly 2026/2027. These are retained as previous-cycle research evidence only.


## 24. FUOYE official programme-requirements PDF — expanded previous-cycle evidence (26 December 2026)

Official university-hosted PDF: https://fuoye.edu.ng/wp-content/uploads/2026/02/FUOYE_2026_2027_UPASE_Admission_Requirements_A4_Bold.pdf

The PDF is labelled as the 2026/2027 Undergraduate Admission Screening Requirements and provides a programme-level table with minimum scores, UTME core/optional subjects, and O'Level core/optional subject pools. It is more detailed than the minimum-score web announcement alone. Examples of clear three-subject UTME core rows include Medicine and Surgery (280; Physics, Chemistry, Biology), Nursing Science (240; Physics, Chemistry, Biology), Medical Laboratory Science (230; Physics, Chemistry, Biology), Doctor of Pharmacy (230; Physics, Chemistry, Biology), Computer Science (200; Mathematics, Physics, Chemistry), Civil Engineering (190; Mathematics, Chemistry, Physics), Biochemistry (180; Physics, Chemistry, Biology), and Microbiology (180; Biology, Chemistry, Physics). Use of English is stated as compulsory.

**Migration update:** the FUOYE draft migration now carries 13 programme records with explicit three-subject UTME core combinations and no UTME option group: the original Geophysics, Mathematics and Physics rows plus Medicine and Surgery, Doctor of Pharmacy, Nursing Science, Medical Laboratory Science, Computer Science, Biochemistry, Microbiology, Civil Engineering, Computer Engineering and Electrical and Electronics Engineering. Their 2026/2027 UTME rules are source-linked to the official PDF, verified as previous-cycle evidence, and remain unpublished.

**What remains blocked:** the same PDF has programme-specific O'Level core/optional pools, but the exact option-count logic and sitting policy are not consistently explicit in the extracted evidence. The migration therefore does not invent an O'Level fifth-subject rule or sitting rule. No reproducible aggregate formula is stated in the located source, so no aggregate rules are added. These are not 2027/2028 rules.


## 25. FUOYE 2026/2027 portal cross-check — O'Level and sitting details (26 December 2026)

Official current-cycle portal: https://www.putme.fuoye.edu.ng/utme/index.php
Official application guide: https://fuoye.edu.ng/wp-content/uploads/2026/02/FOUYE-Post-UTME-Admission-Screening-Registration-GUIDE.pdf

The portal's 2026/2027 requirements table explicitly states that English Language and Mathematics are compulsory O'Level requirements for all programmes. It also exposes programme-specific O'Level core and optional subject pools. The application guide's academic-data workflow includes First Sitting details and Second Sitting details; the portal instructions separately describe selecting a first result or a second sitting. This is evidence that the 2026/2027 workflow accommodates up to two O'Level sittings.

**Remaining limitation:** the table's optional O'Level subject pools do not always state the exact number of optional subjects required for each programme, and the portal's static output does not establish a scoring/aggregate formula. Therefore the current 13-programme migration remains UTME-only. Do not infer that every listed option is required, do not invent an option count, and do not add an O'Level or aggregate rule until the programme-specific selection logic is confirmed. The one/two-sitting evidence is 2026/2027 only and must be rechecked for 2027/2028.


## 26. FUOYE portal table reinspection — subject-pool semantics (26 December 2026)

Official 2026/2027 sources rechecked:
- Programme minimum-score announcement: https://fuoye.edu.ng/programme-minimum-entry-score-for-2026-2027-admission/
- Official 2026/2027 portal table: https://www.putme.fuoye.edu.ng/utme/index.php
- University-hosted programme requirements PDF: https://fuoye.edu.ng/wp-content/uploads/2026/02/FUOYE_2026_2027_UPASE_Admission_Requirements_A4_Bold.pdf

The portal is more explicit than the PDF extraction on the universal O'Level baseline: English Language and Mathematics are compulsory for all programmes. It also exposes programme-specific O'Level core subjects and optional subject pools. The optional pool is a list of acceptable alternatives, not proof that every listed subject is required. The static page does not consistently specify how many options must be selected to complete the required five credits, nor does it expose a complete course-specific result payload. The application guide contains first- and second-sitting fields, supporting the 2026/2027 two-sitting workflow, but this does not resolve each programme's subject-count logic.

**Implementation decision:** keep FUOYE's 13 UTME-only historical drafts unchanged. Do not encode the optional pool as an “all required” list, and do not invent a minimum option count. The current O'Level schema can represent explicit required credits and supported alternative groups with a stated minimum; it must not be used when the source does not state that minimum. No aggregate formula is supported by these sources. Recheck against 2027/2028 notices and actual programme-level IBASS results before activating any FUOYE record.


### UTME rule schema note — 26 December 2026

The candidate-facing form always includes Use of English and asks candidates to select the remaining three subjects. Institution UTME rule data may therefore encode either the three programme-specific subjects alone or all four subjects including English. The server validator now normalizes both representations while limiting institution-specific requirements and alternative selections to the remaining three slots. This is a schema/validation alignment only; it does not change any institution's source-backed subject combination.


### FUSTECH current-session status cross-check — 26 December 2026

The official university undergraduate admissions landing page currently says undergraduate admission has not yet commenced for the current academic session and that screening announcements will be communicated only through the university website: https://www.fustech.edu.ng/admissions/undergraduate. The separate official applicant portal still exposes a 2026/2027 screening-guidelines page: https://admissions.fustech.edu.ng/applicant/guidelines. These official pages do not establish that the 2026/2027 portal rules are the current cycle's operative notice as of this check, and they do not establish 2027/2028 rules.

**Decision:** retain the existing FUSTECH 2026/2027 records strictly as historical, unpublished research drafts. Do not promote them, refresh their cycle, or infer 2027/2028 thresholds/formulas from the applicant portal until the university's main admissions channel publishes a dated matching notice. The applicant portal's own 2026/2027 guideline details (185 minimum, one-sitting policy, 70/30 screening weights) remain source evidence for that prior cycle only.


## 27. UTME rule validation: minimum score is independently optional — 26 December 2026

A cross-migration audit parsed all UTME rule rows in the current FUSTECH, FUTMINNA, FUNAAB and FUOYE draft migrations and ran them through the production server validator. It found that all ten FUNAAB rows were rejected because their verified source-backed subject combinations do not include a published minimum UTME score. The institution's official 2026/2027 programme requirements support the listed subject combinations, but the draft rows intentionally do not invent a minimum score.

**Data-model decision:** a verified UTME subject-combination rule does not require a minimum score to be present. The minimum score is a separate eligibility fact and is optional when the institution has not published one. The admin editor and server-side rule validator now support this distinction. If a score is supplied, it must still be an integer from 0 through 400.

**Candidate-tool boundary:** the Requirements Checker can present and check the verified subject combination independently. The Admission Finder continues to exclude a programme from score-based matching when no numeric minimum score exists; it must not treat a missing threshold as zero or imply that the candidate meets an unknown score requirement.

The new regression test covers all 43 current migration UTME rows (10 FUSTECH, 10 FUTMINNA, 10 FUNAAB and 13 FUOYE), confirms they remain unpublished, and asserts that FUNAAB's scoreless records stay scoreless. These are still previous-cycle records, not 2027/2028 live guidance.


## 28. Shanahan University Onitsha — 2027/2028 discovery candidate, not approved data

Official sources checked on 26 December 2026:
- Admissions overview: https://shanahanuni.edu.ng/admissions-3/
- Entry requirements table (page dated 30 October 2026): https://shanahanuni.edu.ng/entry-requirements/
- Undergraduate programme listing: https://shanahanuni.edu.ng/undergraduate/

The official admissions overview explicitly says admission for the **2027/2028 academic session begins with JAMB**. The entry-requirements page, dated 30 October 2026, lists programme-level UTME subject combinations and O'Level requirements across medicine, allied health, nursing, pharmaceutical sciences, natural sciences/computing, social/management sciences and law. It explicitly states that English Language is compulsory for all UTME candidates.

Examples of clearly stated UTME combinations include Physics/Chemistry/Biology for Medicine, Nursing, Radiography and Medical Laboratory Science; Biology/Chemistry plus Physics or Mathematics for Biochemistry; and Mathematics/Physics plus a science subject for Computer Science and related computing programmes. Some courses have alternatives or broader subject groups.

**Limitations:** the checked pages do not establish programme-specific minimum UTME scores or a reproducible aggregate formula. Several O'Level rules use flexible “any other” subjects, special pass conditions or alternative structures that the current O'Level checker cannot yet represent faithfully. No course-specific JAMB IBASS result has been captured in this research pass.

**Decision:** add Shanahan University to the 2027/2028 research queue only. Do not seed programme rules or mark the institution's catalogue record verified until each chosen programme is cross-checked in current IBASS and the exact O'Level structure is mapped to supported checker logic. Do not invent minimum scores or aggregate calculations.

 
## 29. Shanahan University — updated 2027/2028 source interpretation and O'Level model boundary

Rechecked the official admissions page and the detailed entry-requirements page on 26 December 2026:
- Admissions overview: https://shanahanuni.edu.ng/admissions-3/ — the current page banner states that admission for 2027/2028 begins with JAMB.
- Programme entry requirements: https://shanahanuni.edu.ng/entry-requirements/ — page metadata dates the detailed table to 30 October 2026 and the current page itself carries the 2027/2028 banner.

The page supplies course-level UTME combinations and O'Level requirements. Examples include fixed five-credit combinations for Medicine, Nursing, Radiography and Medical Laboratory Science. Other programmes use “any other 2 Science subjects”, “any other 2 subjects”, or require a pass in Chemistry alongside five credits. The phrase “any other 2 Science subjects” does not enumerate a closed accepted pool; the Chemistry pass condition is not a credit and is outside the current grade-check model. The source does not clearly settle accepted examination bodies or whether two different examination bodies may be combined.

**Engineering response:** the O'Level schema now supports explicit choice groups (for example, three fixed credits plus a minimum of two credits from a named pool), but only when the source enumerates the pool and all other supported conditions. It does not support unspecified subject universes, pass-only subject conditions, or unstated exam-body/combination policies.

**Decision:** Shanahan remains a research prospect, not catalogue data. Its explicit UTME combinations can be mapped for course-by-course IBASS cross-check, but no score thresholds or aggregate formula are published in the reviewed pages. Do not seed or publish any Shanahan programme until the course-specific IBASS result and all O'Level conditions are confirmed, including accepted exam bodies and sitting/combination policy.

 
### FUMMSA official formula and scoring-detail recheck — 26 December 2026

Reopened the official FUMMSA news archive and its dedicated 2026/2027 eligibility notice:
- https://fummsa.edu.ng/fummsa-news/
- https://fummsa.edu.ng/federal-university-of-medicine-and-medical-sciences-abeokuta-fummsa-2026-2027-admissions-and-eligibility-criteria/
- https://fummsa.edu.ng/2026-2027-approved-cut-off-points-of-programmes/

The official 2026/2027 notice confirms a 50% UTME + 50% O'Level aggregate, UTME minimum 200, first-choice requirement, five named O'Level subjects (Biology, Chemistry, English Language, Mathematics and Physics), WAEC/NECO only, and programme-specific sitting limits (one sitting for Medicine, Nursing, Pharmacy, Dental Surgery, Optometry and Physiotherapy; up to two for other listed programmes). The official news archive also contains the 2026/2027 approved merit, catchment and ELDS aggregate cut-offs and the August 2026 screening deadline.

A targeted search of FUMMSA's official domain did not surface a published A1-C6 grade-to-point table or an exact O'Level-score transformation. A secondary forum's grade table is not accepted as a substitute for official confirmation. The 50/50 weighting is therefore source-confirmed, but the O'Level half is still not reproducible from official evidence.

**Decision unchanged:** retain FUMMSA as historical research only. Do not seed an aggregate formula or current candidate-facing requirements from the 2026/2027 cycle. Obtain official grade conversion and 2027/2028 programme-level IBASS evidence first.
