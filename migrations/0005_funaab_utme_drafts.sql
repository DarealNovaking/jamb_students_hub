PRAGMA foreign_keys = ON;

-- FUNAAB 2026/2027 previous-cycle UTME-only drafts.
-- The current-cycle official materials provide course-level UTME combinations,
-- but no current-cycle aggregate mechanics are confirmed. O'Level sitting/body
-- details are not encoded here; keep unsupported fields absent rather than guess.
-- All records remain unpublished and are not applied to remote D1.

INSERT OR IGNORE INTO institutions
  (id, name, aliases, institution_type, state, official_website, is_published)
VALUES
  ('funaab', 'Federal University of Agriculture, Abeokuta',
   '["FUNAAB","Federal University of Agriculture Abeokuta"]',
   'Federal University', 'Ogun State', 'https://funaab.edu.ng/', 0);

INSERT OR IGNORE INTO sources
  (id, title, source_url, issuer, applicable_cycle, publication_date, checked_at, source_type, notes)
VALUES
  ('funaab-2026-27-programme-requirements',
   'FUNAAB 2026/2027 Admission Requirements by Programme',
   'https://admission.funaab.edu.ng/2026/files/FUNAABAdmissionRequirements.pdf',
   'Federal University of Agriculture, Abeokuta', '2026/2027', NULL, '2026-12-24',
   'official_admission_requirements',
   'Official 2026/2027 programme requirements PDF. UTME subject combinations below are transcribed from course rows or explicitly shared merged rows. The document does not provide a current-cycle aggregate formula. Previous-cycle provisional guidance only; all rows remain unpublished.'),
  ('funaab-2026-27-utme-information',
   'FUNAAB 2026/2027 UTME Candidate Information',
   'https://admission.funaab.edu.ng/2026/utme-information.php',
   'Federal University of Agriculture, Abeokuta', '2026/2027', NULL, '2026-12-24',
   'official_admissions_portal',
   'Official 2026/2027 UTME information page gives general O''Level conditions for programme groups, including five credits in English, Mathematics, Chemistry, Physics and Biology at not more than two sittings for Agriculture, Engineering, Biosciences, Physical Sciences, Computing Sciences and Veterinary Medicine. This migration intentionally does not encode O''Level rules because the current data model requires examination-body combination details not established by this page. No aggregate formula is confirmed by the current admission portal. Previous-cycle provisional guidance only.');

INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('funaab-biochemistry','funaab','Biochemistry','["B.Sc. Biochemistry"]','College of Biosciences','Biochemistry',NULL,'UTME',1,0),
  ('funaab-microbiology','funaab','Microbiology','["B.Sc. Microbiology"]','College of Biosciences','Microbiology',NULL,'UTME',1,0),
  ('funaab-computer-science','funaab','Computer Science','["B.Sc. Computer Science"]','College of Physical Sciences','Computer Science',NULL,'UTME',1,0),
  ('funaab-cyber-security','funaab','Cyber Security','["B.Sc. Cyber Security"]','College of Computing Sciences','Cyber Security',NULL,'UTME',1,0),
  ('funaab-data-science','funaab','Data Science','["B.Sc. Data Science"]','College of Computing Sciences','Data Science',NULL,'UTME',1,0),
  ('funaab-civil-engineering','funaab','Civil Engineering','["B.Eng. Civil Engineering"]','College of Engineering','Civil Engineering',NULL,'UTME',1,0),
  ('funaab-mechanical-engineering','funaab','Mechanical Engineering','["B.Eng. Mechanical Engineering"]','College of Engineering','Mechanical Engineering',NULL,'UTME',1,0),
  ('funaab-veterinary-medicine','funaab','Veterinary Medicine','["DVM Veterinary Medicine"]','College of Veterinary Medicine','Veterinary Medicine',NULL,'UTME',1,0),
  ('funaab-public-health','funaab','Public Health','["B.Sc. Public Health"]','College of Biosciences','Public Health',NULL,'UTME',1,0),
  ('funaab-chemistry','funaab','Chemistry','["B.Sc. Chemistry"]','College of Physical Sciences','Chemistry',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('funaab-biochemistry-utme','funaab-biochemistry','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Biology","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-microbiology-utme','funaab-microbiology','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Biology","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-computer-science-utme','funaab-computer-science','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-cyber-security-utme','funaab-cyber-security','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-data-science-utme','funaab-data-science','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-civil-engineering-utme','funaab-civil-engineering','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-mechanical-engineering-utme','funaab-mechanical-engineering','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-veterinary-medicine-utme','funaab-veterinary-medicine','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Biology","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-public-health-utme','funaab-public-health','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Biology","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('funaab-chemistry-utme','funaab-chemistry','funaab-2026-27-programme-requirements','2026/2027','utme',
   '{"required_subjects":["Chemistry","Mathematics","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24');
