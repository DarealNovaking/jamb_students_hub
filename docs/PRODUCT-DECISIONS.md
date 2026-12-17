# Product Decisions Log

This file records decisions made during JAMB Match Hub idea refinement. New decisions should be appended with a date and should supersede earlier decisions explicitly when the product direction changes.

## Project identity and boundaries

- The GitHub repository is named **JAMB Student Hub** (repository slug: jamb_students_hub).
- The product concept is currently referred to as **JAMB Match Hub**. Repository naming and product naming are separate; do not assume one renames the other.
- JAMB Match Hub is a completely separate project from **ÑØVÃ ACE JAMB**. Never merge, integrate or position it as an extension of ACE.
- The project should remain simple, lightweight, mobile-friendly and highly effective — not a large platform.

## Confirmed feature decisions

- **Course & Institution Matcher:** Option C was selected. Support both searching by a preferred course and exploring matching courses/institutions from score and UTME subjects.
- **Admission Chances Calculator:** included. Use a staged, evidence-led approach (see below).
- **O'Level Checker:** included.
- **Subject Combination Checker:** included.
- **Admission News:** included as a small, curated section.

## Admission Chances Calculator — scope decision

- The calculator should begin as a reliable admission assessment tool, not attempt comprehensive admission prediction from day one.
- Initial capability should focus on verified eligibility checks and aggregate calculations where the institution publishes a verifiable formula.
- Historical admission competitiveness comparisons may be added where credible, relevant and dated data is available.
- The feature should expand gradually as reliable data becomes available; missing historical data must not block useful verified eligibility and aggregate assessments.
- Do not manufacture admission probabilities, rankings or confidence levels from insufficient evidence.
- Clearly distinguish verified eligibility, calculated aggregates and historical competitiveness context. Never imply that any of these guarantees admission.
- The calculator may use the shared O'Level and UTME requirements data; the standalone O'Level Checker remains an independently useful feature.

## Confirmed exclusions

- Shareable result cards: removed entirely.
- CAPS Status Explainer: removed.
- Countdown feature: excluded.
- Separate heavy news portal: excluded.
- Unnecessary accounts, sign-in requirements and oversized dashboards: avoid.
- No forced WhatsApp channel joining.

## Supporting functionality

- Optional WhatsApp channel integration.
- Minimal admin/data-management interface.
- Basic website analytics.

## Data and trust principles

- Prefer a central institution/course requirements dataset reused across relevant tools.
- Avoid entering and maintaining the same requirement independently in multiple features.
- Separate hard eligibility rules from historical competitiveness estimates.
- Never promise admission or present an estimate as a guarantee.
- Use credible, verifiable and dated sources. Identify the source year and limitations of historical data.
- If a requirement cannot be verified, say so rather than inventing an answer.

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
- Whether the public experience will explicitly guarantee no registration; this has been discussed as a preference but is not yet recorded as a final decision.
- Final technology, hosting and deployment choices.

## Change log

- 2026-12-17 — Initial repository documentation created from the decisions established during product refinement.
- 2026-12-17 — Confirmed a staged approach for the Admission Chances Calculator: start with verified eligibility and published aggregate formulas; add historical competitiveness assessment only when credible data is available.
