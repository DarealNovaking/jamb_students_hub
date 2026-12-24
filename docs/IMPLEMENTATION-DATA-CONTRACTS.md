# Implementation Data Contracts

These contracts define the JSON stored in `admission_rules.rule_data` and `aggregate_formula_components.configuration`. They are deliberately explicit so the public tools and the admin dashboard use one shared data model.

## General publication rules

- A public tool may use only records where both `is_verified = 1` and `is_published = 1`.
- Each rule must reference a source record with an official source URL and a checked date.
- Candidate-facing tools resolve one newest cycle across all rule types for a programme. Only verified and published rules in that cycle are visible; a newer draft cycle blocks fallback to older published rules. Candidates never select the cycle.
- A missing, incomplete, or unsupported rule must produce an unavailable state, never an inferred result. When the expected cycle is unpublished, the latest complete official previous-cycle rule may be used as provisional guidance, with its original cycle shown and no cross-cycle mixing.
- Store cycle values in a consistent sortable format such as `2026/2027`.
- Do not store candidate scores or grades in D1.

## UTME rule (`rule_type = utme`)

```json
{
  "min_utme_score": 180,
  "required_subjects": [
    "English Language",
    "Physics",
    "Chemistry",
    "Biology"
  ],
  "alternative_subject_groups": [
    {
      "subjects": ["Government", "History", "Economics", "Geography"],
      "minimum": 1
    }
  ]
}
```

- `required_subjects` contains subjects that must all be present in the candidate's four UTME subjects. It must include English Language (also known as Use of English), which JAMB makes compulsory for every UTME candidate.
- Each `alternative_subject_groups` entry can be a legacy array (at least one required) or an object with `subjects` and `minimum` (the exact minimum number the candidate must select from that group). This supports JAMB IBASS optional-subject counts such as “choose one from this list”.
- The admin editor supports multiple independent groups. Enter one group per line as `minimum | subject 1, subject 2`; for example, `1 | Government, History, Economics` means at least one of those subjects must be selected. Each line is stored as its own `{ subjects, minimum }` group.
- Required subjects and alternative groups must not contain duplicate or overlapping subjects after alias normalisation. The minimum number of required and alternative selections must fit within the four UTME subject slots; impossible rules are rejected at admin save time.
- Use canonical subject names. The search API normalizes common aliases such as Use of English and English Language. The public finder requires exactly four distinct subjects including compulsory English; admin publication rejects UTME rules that omit it.
- The minimum UTME score is an eligibility threshold, not an aggregate score component unless the institution's published formula explicitly says so.

## O'Level rule (`rule_type = olevel`)

```json
{
  "required_credits": [
    "English Language",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology"
  ],
  "minimum_grade": "C6",
  "max_sittings": 2,
  "accepted_exam_bodies": ["WAEC", "NECO", "NABTEB"],
  "allow_combined_bodies": true
}
```

- `required_credits` lists the subjects required for the programme.
- `minimum_grade`, accepted examination bodies, sitting limit and combination rules must reflect the cited programme/cycle source.
- Do not infer that two sittings or cross-body combinations are accepted from general practice.

## Aggregate rule (`rule_type = aggregate`)

The aggregate rule is a source-backed publication gate. Its component rows live in `aggregate_formula_components`.

### UTME normalized component

```json
{
  "kind": "utme_normalized",
  "max_score": 400
}
```

### Post-UTME normalized component

```json
{
  "kind": "post_utme_normalized",
  "max_score": 100
}
```

### O'Level grade-points component

```json
{
  "kind": "olevel_grade_points",
  "subject_keys": [
    "English Language",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology"
  ],
  "grade_points": {
    "A1": 8,
    "B2": 7,
    "B3": 6,
    "C4": 5,
    "C5": 4,
    "C6": 3
  },
  "max_points": 40
}
```

Each component row separately stores `component_key`, `label`, `weight` and `sort_order`. Weights must total exactly 100 (tolerance 0.01). The calculation engine retains full precision internally and rounds only the displayed final result to two decimal places.

Before arithmetic, the engine rejects empty or duplicate component keys, invalid weights, unsupported component types, duplicate or empty O'Level subject keys, unsupported grade keys and non-finite or negative point values. For the supported shared O'Level grade-point scale, the configured maximum must equal the highest configured grade value multiplied by the number of scored subjects. This prevents a denominator that cannot be reached from the published scoring table.

The first supported calculation types are normalized UTME, normalized Post-UTME and O'Level grade-points. If an institution publishes a different scoring method (for example, bonuses, sitting penalties, best-of-two rules, subject-specific scales or another transformation), do not approximate it with these types. Keep the programme's aggregate unavailable until that exact method is implemented and tested.

## Admission update fields

Admission update records must include a factual summary, issuer, category, original source URL, publication date, applicable cycle where relevant, last-checked date and status. Only `current` and `updated` notices are returned by the public feed. Expired and withdrawn notices remain in the database for editorial history but are not shown as current items.

## Formula regression fixture

The regression test includes the official FUHSI Biochemistry example values as an engine test fixture only. It does not insert a live admission rule or publish the programme formula to candidates. The FUHSI pilot remains pending the separate IBASS cross-check and owner source review.


## Admin source entry

The programme editor uses one shared official source as a default and supports a separate source title, URL, type and publication date for UTME, O'Level and aggregate rules when needed. Each rule retains its own source reference and issuer. JAMB IBASS sources are attributed to the Joint Admissions and Matriculation Board. The last-checked date applies to all rules saved in that edit. Use rule-specific sources whenever the evidence comes from different official documents.


## O'Level aggregate grade-scale integrity

- Every published O'Level grade-points formula must explicitly define A1, B2, B3, C4, C5 and C6.
- Point values must be finite, nonnegative numbers and must not increase as grades decline (A1 ≥ B2 ≥ B3 ≥ C4 ≥ C5 ≥ C6).
- The configured maximum must equal the A1 point value multiplied by the number of scored subjects.
- Both the admin API and calculation engine enforce these constraints. This prevents a malformed formula from rewarding a lower grade more highly or leaving an otherwise valid credit grade without a defined point value.


## Admin mutation and audit atomicity

Admission notice create, edit and archive operations, and programme archive operations, write their audit record in the same D1 batch as the underlying change. The notice/programme mutation and its audit entry therefore succeed or roll back together. Updates and archives only insert an audit row when the target record exists.


## Catalogue identity constraints

Migration `0002_case_insensitive_catalogue_uniqueness.sql` adds database-level unique indexes for normalized institution names and institution + programme + campus-variant identities. API duplicate checks remain for clear user feedback; the database indexes enforce the same identity rules under concurrent writes.


## Previous-cycle provisional fallback

- Public tools resolve the newest admission cycle that has at least one rule which is both verified and published. A newer draft/unpublished cycle does not hide the latest published official cycle.
- If the newest available published cycle is older than the expected UTME admission cycle, its official rules may be shown as **provisional previous-cycle guidance**. The applicable cycle and source remain visible; the Requirements Checker and Aggregate Calculator display an explicit provisional warning. Admission Finder labels matches as previous-cycle provisional rules.
- All rule types for a programme still resolve to one shared cycle. Never combine a newer UTME rule with older O'Level or aggregate rules. If a newer cycle has only some published rule types, missing types remain unavailable rather than silently falling back individually.
- The expected cycle is derived from the UTME year: December registration maps to the following year's academic session. Revisit this mapping if JAMB changes its annual registration schedule.
- The owner will manually update the catalogue through the admin dashboard when new official requirements/formulas are released. Add the new cycle's official sources and rules, verify them, then publish; the new cycle supersedes the provisional fallback automatically. Do not delete the historical record.


### Additional institution eligibility conditions

The UTME rule may include an optional `other_conditions` array of plain-language conditions such as first-choice institution or CAPS upload. These conditions are displayed by the Requirements Checker and preserved by the admin editor. They are informational eligibility requirements; they are not automatically tested against candidate data unless the UI explicitly collects the required input.
