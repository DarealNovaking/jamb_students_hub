# Owner guide: updating admission information

This guide is for maintaining JAMB Match Hub when institutions publish new admission-cycle requirements. The owner can update records through the private admin dashboard; no code change or database migration should be needed for normal cycle updates.

## Before editing

1. Open the institution's own official admissions page, dated screening notice or official prospectus. Use JAMB IBASS for course-level UTME/O'Level requirements where the information is available.
2. Confirm the exact academic session (for example, `2027/2028`), the programme name/campus, the publication date and the date you checked the source.
3. Keep the previous-cycle record. Do not change a `2026/2027` record into `2027/2028`; create a new cycle record for the same programme.
4. Do not use a social post or third-party admission blog as the only source for a requirement or formula.

## Updating one programme

1. Sign in through Cloudflare Access and open the admin dashboard.
2. Find the existing institution/programme record and choose **Edit**.
3. Enter the new applicable cycle in `YYYY/YYYY` format.
4. Update the programme's UTME rule, O'Level rule and aggregate formula using the exact official requirements for that programme and cycle.
5. Add the source title, official HTTPS URL, publication date (if stated) and last-checked date. Use the separate source overrides when UTME, O'Level and aggregate information comes from different official documents.
6. Save as a draft while checking the details. Review subject names, alternative groups, minimum score, sitting limits, accepted examination bodies, formula weights, grade points, maximum raw scores and the worked calculation.
7. Publish only the rules that are complete, source-backed and reviewed. If a new cycle is only partly published, missing rule types remain unavailable; the site intentionally does not borrow those rules from an older cycle.

## Important data rules

- The newest cycle with verified and published rules takes precedence for that programme. Once new-cycle rules are published, the previous cycle remains stored as history but is no longer silently combined with the new cycle.
- If no new-cycle rule has been published, the latest official previous-cycle information may be displayed as **provisional previous-cycle guidance**. The original cycle must remain visible, and the warning must not be removed.
- A previous-cycle aggregate result is an estimate based on that earlier formula, not a confirmed current-session aggregate.
- Never invent a missing subject, grade conversion, formula component, weight, rounding rule or sitting policy. If the official source does not provide enough detail, leave that rule unpublished or the calculator unavailable.
- Do not mark a programme's admission exercise as open just because it is still offered by the institution. Admission opening/closing dates belong in a separately sourced Admission Update notice.
- Keep old-cycle records. They provide an audit trail and make it possible to understand what candidates were shown previously.

## What happens after publishing

The public tools automatically resolve the newest verified-and-published cycle for the programme. Admission Finder, Requirements Checker and Aggregate Calculator use that same cycle; they do not mix UTME, O'Level and aggregate rules from different sessions. A missing rule type remains unavailable until a complete rule for that type is published in the selected cycle.

No candidate login, profile or personal-data migration is involved. Candidate inputs remain visit-only and are not stored in the admission database.

## When to stop and ask for help

Stop before publishing if:
- two official sources contradict each other about a requirement;
- the institution's course name, campus or programme status is unclear;
- a formula gives weights but omits the grade mapping or transformation needed to calculate;
- the admin editor cannot load an existing draft or preserve the separate source links;
- the dashboard asks for a paid service or upgrade.

The project has a permanent **₦0/$0 spend limit**. Do not pay for a service, domain, plan, add-on or browser credits to complete an update.


### Preserve source notes and caveats

When creating or editing a programme, use the **Source notes / caveats** field to preserve contradictions, unclear wording, scope limits, and any reason a record must remain unpublished. Do not remove an existing caveat simply to make a form look complete. Recheck the official source before changing a sitting rule, subject alternative, formula or eligibility condition.

## 2026-12-26 — Date-input maintenance note

The admin notice editor and programme source editor use the browser's local calendar date for default date values. Do not replace `formatLocalDate()` with `new Date().toISOString().slice(0, 10)`: UTC conversion can display the previous calendar day for a user in Nigeria shortly after midnight. Dates saved to the database remain ISO calendar dates.
