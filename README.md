# JAMB Student Hub

Project workspace for **JAMB Match Hub** — a simple, mobile-friendly, standalone admission-guidance website for Nigerian UTME candidates.

> Repository name: **JAMB Student Hub**. Product name: **JAMB Match Hub**. These names are intentionally distinct.

## Project status

**Planning only — no application code or deployment yet.**

- Stage 1 — Functional blueprint: complete.
- Stage 2 — Data sources, verification and maintenance: in progress. FUHSI B.Sc. Biochemistry is the strongest formula-complete pilot candidate, pending the interactive JAMB IBASS cross-check and owner source review.
- Stage 3 — Website structure and UX: complete.
- Stage 4 — Technology and operations: architecture, security, backup/recovery and provider-plan comparison documented; owner-level stack/domain decisions remain.
- Stage 5 — Development and testing: not started.

## Product purpose

Help candidates discover suitable courses and institutions, check UTME/O'Level requirements, calculate institution-specific aggregates from verified formulas, and follow reliable admission updates — without turning the product into a large platform.

## Four candidate-facing sections

1. **Admission Finder** — search using a preferred course or explore possible programmes using JAMB score and four UTME subjects.
2. **Aggregate Calculator** — calculate the actual institution/course/cycle-specific aggregate only when the complete formula is verified. Never invent a formula or admission probability.
3. **Requirements Checker** — two independent tools: UTME subject combination and O'Level result checking.
4. **Admission Updates** — a small curated feed of verified JAMB and institution notices, deadlines and admission updates.

All four sections reuse one shared institution/programme/requirements dataset.

## Product boundaries

- No candidate registration, login, profiles or persistent candidate records.
- Candidate inputs may carry between tools during the current visit only; a fresh visit starts clean.
- Candidates do not choose an admission session; the site uses the latest applicable verified information.
- WhatsApp channel integration is important, but all four core tools remain accessible without joining. Any selected additional resource gate must be honest about whether membership is actually verified.
- The admin area is private and limited to authorised administrators.
- JAMB Match Hub is completely separate from **ÑØVÃ ACE JAMB**.

## Planning documents

- [Project Scope](docs/PROJECT-SCOPE.md)
- [Product Decisions](docs/PRODUCT-DECISIONS.md)
- [Planning Roadmap](docs/PLANNING-ROADMAP.md)
- [Functional Blueprint](docs/FUNCTIONAL-BLUEPRINT-REVIEW-DRAFT.md)
- [Data Sources and Governance](docs/DATA-SOURCES-AND-GOVERNANCE-PLAN.md)
- [Shared Data Model and Formula Schema](docs/DATA-MODEL-AND-AGGREGATE-FORMULA-SCHEMA.md)
- [Website Structure and UX Plan](docs/WEBSITE-STRUCTURE-AND-UX-PLAN.md)
- [Technology and Operations Plan](docs/TECHNOLOGY-AND-OPERATIONS-PLAN.md)

No services have been provisioned and no code should be written until planning exit criteria are met.
