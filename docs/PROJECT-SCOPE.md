# Project Scope

## 1. Product vision

JAMB Match Hub is a simple, effective, mobile-friendly website that helps Nigerian UTME candidates make better-informed course and institution choices, understand admission requirements and calculate institution-specific admission aggregates where complete verified formulas are available.

The product should solve practical admission questions without becoming a large, complicated platform.

## 2. Candidate-facing sections

### 2.1 Admission Finder

Supports two journeys:

**I have a course in mind**
- Candidate supplies JAMB score and four UTME subjects.
- Candidate searches/selects a preferred course.
- The tool identifies institutions offering that course where the supplied details appear to meet verified published criteria.

**Help me explore courses**
- Candidate supplies JAMB score and four UTME subjects.
- The tool finds programmes whose verified subject requirements match and whose published minimum UTME score is met, without requiring a preferred course first.

Results explain why a programme matched, failed or remains unverified. A match is not an admission guarantee.

### 2.2 Aggregate Calculator

- Calculate the actual institution/course/cycle-specific aggregate using the latest applicable verified formula.
- Request only the inputs used by that formula.
- Keep eligibility conditions separate from aggregate scoring components.
- Show the formula, component breakdown, cycle and official source.
- If the formula is incomplete, disputed, historical or unverified, do not calculate a final aggregate.
- Never manufacture admission probabilities or imply that a calculated aggregate guarantees admission.

This replaces the previously proposed Admission Chances Calculator.

### 2.3 Requirements Checker

One section with two independently usable functions:

**UTME subject combination**
- Check the four UTME subjects against JAMB guidance and institution/programme-specific requirements.
- Clearly distinguish general JAMB guidance from institution-confirmed rules.

**O'Level results**
- Support WAEC, NECO and NABTEB.
- Check required subjects, grades/credits, accepted sittings and permitted examination-body combinations.
- Explain missing credits, insufficient grades and unverified rules.
- Do not request names, exam numbers, scratch-card details or result-image uploads.

### 2.4 Admission Updates

A small curated section for verified JAMB and institution announcements, screening/Post-UTME notices, admission lists, deadlines and important notices. Each item links to its original source and identifies issuer, date, applicable cycle and current/expired/corrected status.

This is not a large standalone news portal. The owner directs and oversees its editorial content.

## 3. Shared data and supporting functionality

- One shared institution, programme, requirements, formula and source dataset powers all relevant tools.
- A minimal private admin area manages admissions data and Admission Updates.
- WhatsApp channel integration provides useful updates and may gate selected additional resources. All four core tools remain accessible without joining.
- Basic aggregate, privacy-conscious analytics only.
- Homepage leads with Admission Finder and makes the other three sections easy to find.

## 4. Access, privacy and freshness

- No candidate registration, login, profiles or persistent candidate records.
- Candidate inputs are temporary and may carry between tools during one visit. A fresh visit starts clean.
- Do not put candidate marks or grades in URLs, analytics or persistent records.
- Candidates do not select an admission session; use the latest applicable verified information and label the cycle.
- Only authorised administrators may access the private admin area. No public admin sign-up.
- JAMB Match Hub remains fully separate from ÑØVÃ ACE JAMB.

## 5. Out of scope

- Shareable result cards.
- CAPS Status Explainer.
- Countdown feature.
- A large standalone news portal.
- Candidate accounts, profiles or candidate login.
- Generic admission probability predictions.
- Unsupported admission guarantees or invented requirements/formulas.
- Any merger or integration with ÑØVÃ ACE JAMB.

## 6. UX and technical references

The approved functional details are in the Functional Blueprint. The mobile-first journeys, edge cases and acceptance checks are in the Website Structure and UX Plan. Technology and operations are being planned separately; no provider choice or infrastructure provisioning is final until owner confirmation and security review.
