# JAMB Student Hub

Project workspace for **JAMB Match Hub** — a simple, mobile-friendly, standalone admission-guidance website for Nigerian UTME candidates.

> This repository is named **JAMB Student Hub**. The product concept documented here is currently called **JAMB Match Hub**. The repository name does not, by itself, rename the product.

## Project status

**Stage:** Idea refinement and product definition  
**Current focus:** Clarify the product, its tools, data requirements, and user experience before discussing hosting or starting development.

No application code or deployment work should begin until the planning stages have been discussed and agreed.

## Core purpose

Help candidates understand which courses and institutions may fit their UTME score and subject combination, check key admission requirements, and find reliable admission updates — without turning the product into a large, complicated platform.

## Agreed core features

1. **Course & Institution Matcher** — two ways to use it:
   - Search for institutions offering a preferred course using the candidate's JAMB score and four UTME subjects.
   - Explore courses and institutions that may fit the candidate's score and UTME subjects, without choosing a course first.
2. **Admission Chances Calculator** — provide careful, evidence-based guidance; never promise admission or present estimates as guarantees.
3. **O'Level Checker** — check WAEC, NECO and NABTEB results against relevant course and institution requirements.
4. **Subject Combination Checker** — show the appropriate UTME subject combination for a selected course and institution, including institution-specific differences.
5. **Admission News** — a small, curated section for verified JAMB and institution announcements, Post-UTME updates, admission lists, deadlines and other relevant notices.

## Supporting functionality

- WhatsApp channel integration for updates, without forcing visitors to join before using the tools.
- A minimal admin/data-management interface.
- Basic website analytics.

## Explicit exclusions and guardrails

- JAMB Match Hub is completely separate from **ÑØVÃ ACE JAMB**. Do not merge, integrate, or treat it as an extension of ACE.
- No shareable result cards.
- No CAPS Status Explainer.
- No countdown feature.
- No separate, heavy news portal.
- No unnecessary user accounts, sign-in requirements, or oversized dashboard.
- Keep the website lightweight, straightforward and mobile-friendly.
- Do not invent admission cut-offs, requirements, or chances. Clearly distinguish official eligibility rules from historical competitiveness estimates.
- Do not imply that meeting requirements guarantees admission.

## Product-design approach

1. Define the inputs, processing and outputs of each core tool.
2. Define the data needed, credible sources, verification rules and update process.
3. Agree the website structure and user experience.
4. Discuss technology, hosting and deployment.
5. Only then begin development, followed by testing.

## Data architecture principle

Where possible, maintain one authoritative set of institution, course and admission-requirement records shared by the Matcher, Admission Chances Calculator, O'Level Checker and Subject Combination Checker. Requirements should be entered once and reused consistently, rather than maintained separately in each tool.

See [Project Scope](docs/PROJECT-SCOPE.md), [Product Decisions](docs/PRODUCT-DECISIONS.md) and [Planning Roadmap](docs/PLANNING-ROADMAP.md).
