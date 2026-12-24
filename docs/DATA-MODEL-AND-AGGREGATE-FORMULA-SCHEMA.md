# JAMB Match Hub — Shared Data Model and Aggregate Formula Schema

**Stage:** 2 — Data sources, requirements and maintenance  
**Status:** Drafted for technical planning; no implementation authorised yet  
**Purpose:** Define one reusable source of truth for Admission Finder, Aggregate Calculator, Requirements Checker and Admission Updates.

## 1. Design rules

1. Store each institution, programme, requirement, formula and source once. Features read the same records; they do not maintain their own copies.
2. Separate programme eligibility from aggregate scoring. A minimum UTME score, required credit or sitting rule is an eligibility condition unless the official formula explicitly awards it points.
3. Every cycle-sensitive rule belongs to a dated admission-cycle version. A new cycle never silently inherits the previous cycle's formula.
4. Store the official wording/source and a structured interpretation. The structured record must be traceable back to the source.
5. Represent unknown information explicitly as unknown. Never fill gaps with zero, a common formula or an assumption.
6. Candidate-entered values are temporary calculation inputs, not database records. Do not save candidate names, JAMB numbers, O'Level results or personal profiles.
7. Keep the admin workflow small: find the record, edit it, attach source and cycle, test it, save.

## 2. Shared records

The following is a logical model, not a commitment to a particular database product or SQL implementation.

### A. Institution

One record per institution.

- `institution_id`: stable internal identifier.
- `official_name`: official institution name.
- `aliases[]`: common/previous names used for search.
- `institution_type`: university, polytechnic, college of education, other.
- `state`, `country`, `location_text`.
- `official_website_url`, `admissions_portal_url`.
- `is_listed`: whether candidates can currently discover it.
- `notes`: optional concise context.

### B. Programme

One record per programme at an institution. Do not create a separate programme copy for every tool.

- `programme_id`, `institution_id`.
- `official_name`, `aliases[]`.
- `faculty`, `department` (optional).
- `campus_or_variant` (only when it changes admission rules or identity).
- `award_or_level` (optional, where relevant).
- `is_currently_offered`.
- `source_id`, `applicable_cycle_id`, `last_checked_at`.

### C. Admission cycle

A cycle is an internal reference for rules and records, not a candidate-facing selector.

- `cycle_id`: e.g. `2026-2027`.
- `display_label`: e.g. `2026/2027 admission exercise`.
- `starts_on`, `ends_on` (nullable if not officially known).
- `is_latest_applicable`: maintained by the system/admin logic, never chosen by a candidate.
- `notes`.

Candidate-facing tools automatically use the latest applicable verified cycle. Historical records remain available internally and may be labelled historical in the interface where useful.

### D. Source record

A source is stored once and linked to every rule/news/formula it supports.

- `source_id`.
- `issuer_name`.
- `source_type`: JAMB/IBASS, institution notice, official portal, prospectus/handbook, written admissions-office clarification, secondary discovery source.
- `title`.
- `url` or document reference.
- `published_at` (if known).
- `retrieved_or_checked_at`.
- `applicable_cycle_id` (nullable for evergreen guidance).
- `specific_location`: page, section, paragraph or table reference.
- `quoted_or_transcribed_rule`: concise exact wording or faithful transcription needed to interpret the rule.
- `owner_note`: short interpretation/caveat.
- `is_primary_source`: boolean.

Secondary sources may be recorded as discovery leads, but cannot independently support a current candidate-facing requirement or formula.

### E. Requirement rule

One record per independently testable condition. This avoids mixing unrelated requirements into a single text field.

- `requirement_id`.
- `scope`: national/programme, institution, programme-at-institution, campus/variant.
- `institution_id` and/or `programme_id` as applicable.
- `cycle_id`.
- `requirement_type`: UTME subject, O'Level subject/grade, accepted exam body, sitting count, exam-body combination, minimum UTME score, first-choice condition, CAPS upload, other eligibility condition.
- `subject_code_or_name` (when applicable).
- `accepted_values`: structured subjects, grades, bodies, counts or alternatives.
- `comparison`: equals, minimum, one-of, all-of, any-of, maximum, etc.
- `is_mandatory`.
- `source_id`.
- `checked_at`.
- `candidate_explanation`: concise plain-language wording.

Examples: “English Language is required”; “minimum UTME score is 180”; “MBBS requires one sitting”; “candidate must make the institution first choice”. None of these contributes aggregate points unless a separate formula component explicitly says so.

### F. UTME subject-combination rule

This is a specialised requirement record with four subject slots plus any documented alternatives.

- `programme_id` and `cycle_id`.
- `required_subjects[]`: the three selected UTME subjects alongside Use of English as applicable to JAMB's structure; store the source's actual subject names/codes.
- `accepted_alternatives[]`: only officially documented substitutions.
- `institution_specific_note`.
- `source_id`, `checked_at`.

Do not hardcode a universal combination for a course name across all institutions. Keep JAMB's general programme guidance distinguishable from a verified institution-specific variation.

### G. Aggregate formula version

One formula version per institution/programme/cycle scope. Formula may be institution-wide or programme-specific.

- `formula_id`.
- `institution_id`, optional `programme_id` (null means institution-wide only when the source explicitly establishes that scope).
- `cycle_id`.
- `method_label`: credential screening, scored Post-UTME, combined assessment, other documented method.
- `exercise_label`: institution's own wording, e.g. “Post-UTME screening exercise”; this is descriptive and does not determine the method.
- `formula_status`: complete, incomplete, unavailable, disputed, historical. This is a small operational state for safe calculator behaviour, not a multi-stage review workflow.
- `output_scale`: e.g. 0–100, 0–400, points; only where established.
- `rounding_rule`: exact published rule or “not specified”.
- `effective_from`, `effective_to` (if stated).
- `source_id`, `checked_at`.
- `formula_expression_text`: human-readable formula as published/interpreted.
- `owner_notes`: ambiguity or caveat.

A formula is `complete` only when every required component, input scale, transformation, O'Level mapping (if used), subject selection rule and output scale is understood well enough to reproduce the institution's result. A notice that merely names an exercise does not make a formula complete.

### H. Aggregate formula components

Each formula contains one or more ordered components.

- `component_id`, `formula_id`, `display_order`.
- `component_type`: UTME, Post-UTME, A'Level, O'Level grades, other.
- `display_name`.
- `input_kind`: numeric score, grade set, qualification result, other structured input.
- `input_min`, `input_max` or accepted scale.
- `weight_or_max_points`: exact published weight/points; nullable if not known.
- `transformation_type`: direct weighted score, ratio-times-weight, grade-point sum, lookup table, formula expression, other.
- `transformation_parameters`: structured parameters such as denominator, multiplier or grade map.
- `subjects_counted[]`: exact O'Level subjects used for scoring, if applicable.
- `subject_selection_rule`: fixed subjects, best five from eligible subjects, specified core subjects, or exact published rule.
- `sitting_rule`: scoring treatment only if the formula explicitly includes one; keep acceptance/eligibility sitting rules in Requirement Rule records.
- `required_for_calculation`.
- `source_id` or inherited formula source where appropriate.
- `notes`.

Do not assume that the five subjects required for eligibility are the same five subjects scored. Do not assume that an accepted second sitting earns a bonus or penalty.

### I. Admission update

- `update_id`.
- `issuer_name`, optional `institution_id`.
- `headline`, `category`, `summary`.
- `original_source_id`.
- `published_at`, `key_date` / `deadline_at`.
- `cycle_id`.
- `last_checked_at`.
- `publication_state`: draft, published, withdrawn.
- `notice_state`: current, updated, expired, withdrawn.
- `correction_note`, `supersedes_update_id` (optional).

The public page hides expired notices from “current” views but can retain an archive when useful. A corrected notice should link to the correction and not leave the old version misleadingly active.

## 3. Scope and precedence

When more than one rule exists, resolve it in this order:

1. Exact programme + institution + campus/variant + current cycle.
2. Programme + institution + current cycle.
3. Institution-wide + current cycle, only if the source explicitly applies institution-wide.
4. JAMB/IBASS national programme guidance for general requirements.

A more specific official rule can add a condition or clarify an institution's process. If a specific institution notice appears to conflict with JAMB's national programme guidance, do not silently overwrite either. Check publication dates, exact programme identity and whether the notice is an exception or an error. If the conflict remains material, mark the affected result as needing verification and do not present a definitive match/calculation for that field until resolved.

A later source does not automatically win merely because its date is newer; it must come from an authority competent to set or clarify that rule. Keep both source records and document the resolution briefly.

## 4. Aggregate calculator execution contract

For a selected institution and programme:

1. Resolve the latest applicable formula version for the current cycle and exact programme scope.
2. Resolve mandatory eligibility rules separately.
3. If no formula exists for the expected cycle, use the latest complete verified official previous-cycle formula as a provisional estimate, showing its original cycle and warning. If no complete previous formula exists, show that the aggregate is unavailable and do not calculate.
4. If the formula exists but is incomplete, identify the missing verified component/rule and do not present a final aggregate.
5. Request only the candidate inputs used by the formula. Do not ask for Post-UTME score if there is no Post-UTME component.
6. Validate each input against its published scale and accepted form.
7. Apply each component's explicit transformation, then sum or combine only as the formula specifies.
8. Show component contribution, formula steps, total and output scale. State the applicable cycle and source.
9. Run eligibility checks separately and report met/not met/unknown.
10. Explain that the aggregate is a calculation, not an admission guarantee.

Do not silently treat missing inputs as zero. Do not calculate a partial total as if it were final. A partial component breakdown may be shown only when clearly labelled incomplete and when it cannot be mistaken for the final aggregate.

## 5. Representative formula translations and test cases

These examples test the schema. They do not mean every listed institution is ready for a public calculator. Before publication, the owner must verify all course-level requirements and every formula detail needed to reproduce the official score.

### Case 1 — University of Ilorin, 2026/2027

Official notice states:
- UTME/A'Level: 50%.
- Post-UTME screening score: 30%.
- Five relevant O'Level grades: 20%.

Structured interpretation:
- Component 1: UTME/A'Level, input scale and any A'Level handling to be confirmed against the full instructions.
- Component 2: Post-UTME screening score, input scale/transformation to be confirmed.
- Component 3: five relevant O'Level grades, grade-to-point mapping/normalisation not established by the weighting statement alone.

**Calculator state: incomplete until the full score scales and O'Level grade conversion are verified.** The three weights alone are not enough to calculate a reproducible final score.

Source: https://www.unilorin.edu.ng/wp-content/uploads/2026/06/Pre-admission-screening-2026.pdf

### Case 2 — Kwara State University (KWASU), 2026/2027

Official notice states:
- UTME/DE score: 70%.
- Five relevant O'Level grades: 30%.
- Five relevant O'Level credits at not more than two sittings, except MBBS requires one sitting.

Structured interpretation:
- Component 1: UTME/DE score, published weight 70%; confirm input scale and any DE-specific treatment in the full instructions.
- Component 2: five relevant O'Level grades, published weight 30%; grade conversion/normalisation and exact subject selection must be confirmed before implementation.
- Eligibility: credit and sitting rules, with the MBBS one-sitting exception. These are not automatically extra score components.

**Calculator state: incomplete until the O'Level scoring mapping and any programme-specific variations are verified.** Do not turn the 70/30 weights into a calculator by inventing grade points.

Source: https://kwasu.edu.ng/wp-content/uploads/2026/06/20262027-KWASU-POST-UTME-REGISTRATION-AND-SCREENING.pdf

### Case 3 — Federal University of Science and Technology, Epe (FUSTECH), 2026/2027

The official guidelines describe:
- UTME score over 400 contributing 70%.
- Five relevant O'Level subjects contributing 30%.
- Grade points: A1=6, B2=5, B3=4, C4=3, C5=2, C6=1.
- One-sitting requirement and no combination of WAEC/NECO etc. in the published guidance.

Structured interpretation:
- UTME component: `(UTME score / 400) × 70`.
- O'Level component: add the points for the five relevant subjects. The published mapping has a maximum of 6 points per subject, so five subjects produce a maximum of 30 points; this directly fills the 30% component. No additional normalisation is needed when the five relevant subjects and grades are established.
- UTME component: (UTME score / 400) × 70.
- Eligibility: five relevant credits including English and Mathematics. The guideline says maximum one sitting and its FAQ says results from different bodies cannot be combined. One passage also refers to uploading first and second sitting results; because that wording conflicts with the one-sitting rule/FAQ, the admin must confirm the applicable interpretation before encoding any exception. Do not allow a second sitting based on that ambiguous passage.

**Calculator state: formula structure is sufficiently specified for the grade-point calculation, but a programme should only go live after its five relevant scored subjects and course-specific requirements are verified. The one-sitting/combination rule must be encoded conservatively and rechecked against any programme-specific notice. The undergraduate portal currently displays “No Active Session 2026/2027 Academic Session”; therefore this is a formula/schema test case, not an active live-calculator launch approval until the institution's active cycle is confirmed.**

Source: https://admissions.fustech.edu.ng/applicant/guidelines

### Case 4 — University of Lagos (UNILAG), 2026/2027

The current-cycle notice confirms an online Post-UTME screening exercise, but the located current notice does not establish a complete aggregate formula. A separate official Admissions Office page shows a 2025/2026 formula, which is historical only.

**Calculator state for 2026/2027: unavailable until the current formula is published/confirmed.** Do not reuse the 2025/2026 formula.

Current notice: https://unilag.edu.ng/important-notice-on-2026-2027-post-utme-screening-exercise/  
Historical reference only: https://counselling.unilag.edu.ng/notices.html

### Case 5 — Federal University of Technology, Akure (FUTA), 2026/2027

The located official notice uses the phrase “Post-UTME screening exercise” and states eligibility/registration conditions, but does not establish the scoring components or aggregate formula.

**Calculator state: unavailable.** The phrase “Post-UTME screening” is the exercise label, not proof of a separately sat test or a particular formula. Do not calculate until official scoring details are confirmed.

Source: https://futa.edu.ng/news/1399-extension-of-registration-for-screening-exercise-for-utme-and-direct-entry-candidates-for-the-2026-2027-undergraduate-admissions

## 6. Pilot coverage recommendation

Use a small pilot chosen for data completeness and formula diversity, not institution popularity or a target institution count.

**Pilot candidate set for data-model testing:**
- FUSTECH Epe — strongest current formula/schema test case because its official portal publishes the UTME and O'Level grade-point method plus programme requirements. However, the undergraduate portal currently displays no active 2026/2027 session; do not launch it as a live current calculator until an active applicable cycle and any sitting-rule ambiguity are confirmed.
- KWASU — useful for UTME + O'Level weighted screening and a programme-specific sitting exception; do not activate calculator until grade mapping is confirmed.
- UNILORIN — useful for a hybrid UTME/A'Level + Post-UTME + O'Level model; do not activate until each input scale and O'Level mapping are confirmed.
- FUTA — include as a local/known institution test for the “formula unavailable” state, not as a live aggregate calculator until the official scoring formula is found.
- UNILAG — include as a cycle-versioning test: preserve the historical formula but block its use for 2026/2027 until a current source confirms the formula.

**Release rule:** a programme appears in the live Admission Finder/Requirements Checker only when its core current requirements are sourced and checked. A live Aggregate Calculator appears only when the complete formula and every required input/scoring rule are verified. This permits the product to launch with a modest but trustworthy catalogue instead of pretending to cover every institution.

## 7. Admin source capture and formula test

For each new or changed requirement/formula, the admin needs only:

1. Institution and programme scope.
2. Applicable cycle.
3. Official source URL/document and exact page/section.
4. Publication date (if stated) and date checked.
5. Requirement/formula fields transcribed into structured inputs.
6. One test calculation: an official worked example if supplied; otherwise a manually calculated sample with the arithmetic shown and independently rechecked.
7. Save.

The system should prevent a formula from being marked complete when required components or transformations are blank. It should warn when an admin tries to use a previous cycle's formula in the current cycle. No reviewer queue or multi-stage approvals are required.

## 8. Stage 2 exit criteria

Stage 2 is complete only when:
- The shared records and formula schema are defined.
- Source hierarchy and conflict handling are documented.
- Pilot selection and activation rules are documented.
- Each representative formula case is mapped, including incomplete/unavailable states.
- Update and correction procedures are clear.
- Admin source capture and formula testing are defined.

The schema and pilot approach are now documented. Remaining Stage 2 work is to finish source-conflict examples, verify complete formula details for at least one launch candidate, and settle the practical update cadence for the owner. UX planning should begin only after those points are resolved or explicitly documented as launch limitations.


## 12. Additional complete-formula test case — FUHSI Biochemistry (2026/2027)

FUHSI's official admissions page publishes a fully reproducible UTME screening formula:
- UTME: (score / 400) × 70.
- O'Level: (sum of five subject points / 40) × 30.
- Grade map: A1=8, B2=7, B3=6, C4=5, C5=4, C6=3.
- Scored subjects: English Language, Mathematics, Physics, Chemistry and Biology.
- Maximum aggregate: 100.
- Official worked example: UTME 273; O'Level total 24/40; UTME contribution 47.78; O'Level contribution 18.00; final 65.78/100.

The official B.Sc. Biochemistry programme page independently confirms UTME subjects English, Physics, Chemistry and Biology, and O'Level credits in English, Mathematics, Physics, Chemistry and Biology, with WAEC/NECO/NABTEB accepted at up to two sittings. Sources:
- Formula and 2026/2027 departmental cut-offs: https://fuhsi.edu.ng/admissions.html
- Programme-specific requirements: https://fuhsi.edu.ng/academics/programmes/biochemistry/

**Pilot status:** FUHSI B.Sc. Biochemistry is the first strong complete-formula pilot candidate. Final activation remains subject to a current JAMB IBASS cross-check and owner verification. The 2026/2027 application portal is closed to new applications, so display the formula and departmental cut-off only with the 2026/2027 cycle label; do not imply applications are open. The published 2026/2027 Biochemistry cut-off is 50.3% for merit and the listed catchment columns. It is a cycle-specific reference, not a prediction or admission guarantee.

**Acceptance test:** Reproduce FUHSI's published example exactly to two displayed decimal places: (273/400 × 70) + (24/40 × 30) = 65.78/100. Keep internal precision until display rounding.


## Previous-cycle fallback and owner maintenance

When the expected admission cycle's official rules have not yet been published, candidate tools may use the latest officially published previous-cycle rules as provisional guidance. Every display must show the original applicable cycle and an explicit warning; aggregate results must be called estimates based on that previous session. The candidate does not choose a session.

The catalogue resolves one newest verified-and-published cycle per programme across the shared rules. A newer draft must not suppress the previous published cycle. Partial new-cycle publication must not cause rule types to be mixed across sessions; a missing rule type remains unavailable until the new cycle's rule is published.

The owner will maintain the catalogue through the admin dashboard when current-cycle institutional information is released. Publishing the complete new-cycle rules makes them take precedence automatically while preserving the previous cycle as history.
