# Project Scope

## 1. Product vision

JAMB Match Hub is intended to be a simple, effective, mobile-friendly website that helps Nigerian UTME candidates make better-informed course and institution choices and understand key admission requirements.

The product should solve practical admission questions without becoming a large, complicated platform.

## 2. Intended core tools

### 2.1 Course & Institution Matcher

The matcher must support both workflows:

**Workflow A — I have a preferred course**
- Candidate selects or searches for a preferred course.
- Candidate supplies their JAMB score and four UTME subjects.
- The tool identifies institutions offering that course where the supplied information appears to meet the relevant published criteria.
- Results should explain why an institution appears in the matches and identify any unmet or unverified requirement.

**Workflow B — Show me what may fit**
- Candidate supplies their JAMB score and four UTME subjects.
- Candidate explores courses and institutions that may fit those inputs, without first selecting a preferred course.
- Results should be understandable and filterable without overwhelming the user.

Both workflows must make clear that matching published criteria is not an admission guarantee.

### 2.2 Admission Chances Calculator

Purpose: provide realistic guidance about admission competitiveness.

It must distinguish:
- **Eligibility:** whether the candidate appears to meet published minimum requirements.
- **Competitiveness:** how the candidate's score compares with credible historical or officially published admission information, where available.

It must not manufacture probabilities, promise admission, or disguise incomplete data as certainty. Any historical comparison must identify its source, year and limitations.

### 2.3 O'Level Checker

Intended coverage:
- WAEC, NECO and NABTEB.
- Candidate grades and required credits.
- English Language and Mathematics requirements where applicable.
- Course-specific and institution-specific requirements.
- Accepted examination combinations and applicable restrictions.
- Clear explanation of missing subjects, insufficient grades or other mismatches.

The checker must use verified requirements and explain when a rule is unknown or needs confirmation.

### 2.4 Subject Combination Checker

Candidate selects a course and institution and receives the relevant UTME subject combination.

The tool must account for institution-specific differences where they exist. It should be useful independently, not only as a step inside the Matcher.

### 2.5 Admission News

A small, curated feed for relevant and verified updates, including:
- JAMB announcements.
- Institution admission announcements.
- Post-UTME registration notices.
- Admission lists and status updates.
- Application deadlines and other important admission notices.

This is not intended to become a separate, heavy news portal. Each item should make its institution/source, date and relevance clear.

## 3. Supporting functionality

- WhatsApp channel integration for optional updates. Access to the tools must not depend on joining the channel.
- A minimal admin/data-management interface for maintaining requirements and publishing updates.
- Basic analytics to understand general website usage.

## 4. User experience principles

- Lightweight and mobile-friendly.
- Clear language suitable for Nigerian UTME candidates.
- Direct access to the tools without unnecessary steps.
- Avoid unnecessary accounts, sign-in flows and dashboard complexity.
- Explain results and mismatches in plain language.
- Do not overwhelm users with excessive information.

## 5. Out of scope

- Any merger, integration or shared product identity with ÑØVÃ ACE JAMB.
- Shareable result cards.
- CAPS Status Explainer.
- Countdown feature.
- A large standalone news portal.
- Unnecessary user accounts or complex dashboards.
- Unsupported admission guarantees or fabricated chances.

## 6. Important product boundary

This document defines the current intended scope, not a final technical specification. Inputs, validation rules, result presentation, edge cases and data sources still need to be worked out during the functional-blueprint and data-planning stages.
