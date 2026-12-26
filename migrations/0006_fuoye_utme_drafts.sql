PRAGMA foreign_keys = ON;

-- FUOYE 2026/2027 previous-cycle UTME-only drafts.
-- Only programmes whose portal row explicitly lists all three UTME core
-- subjects and no options are included. O'Level option-count logic and the
-- aggregate formula are not inferred. All rows remain unpublished.

INSERT OR IGNORE INTO institutions
  (id, name, aliases, institution_type, state, official_website, is_published)
VALUES
  ('fuoye', 'Federal University Oye-Ekiti',
   '["FUOYE","Federal University Oye Ekiti"]',
   'Federal University', 'Ekiti State', 'https://fuoye.edu.ng/', 0);

INSERT OR IGNORE INTO sources
  (id, title, source_url, issuer, applicable_cycle, publication_date, checked_at, source_type, notes)
VALUES
  ('fuoye-2026-27-screening-portal',
   'FUOYE 2026/2027 Post-UTME Programme Requirements and Cut-Off Marks',
   'https://www.putme.fuoye.edu.ng/utme/index.php',
   'Federal University Oye-Ekiti', '2026/2027', NULL, '2026-12-24',
   'official_admissions_portal',
   'Official 2026/2027 portal lists programme-specific UTME core/option subjects, O''Level core/option pools and cut-off marks. The portal states the 2026/2027 UTME portal is closed. O''Level option-count logic is not clear enough for the current checker and is not encoded. No official aggregate formula/scoring mechanics are established by this portal. Previous-cycle provisional guidance only.'),\n  ('fuoye-2026-27-requirements-pdf',\n   'FUOYE 2026/2027 Undergraduate Admission Screening Requirements PDF',\n   'https://fuoye.edu.ng/wp-content/uploads/2026/02/FUOYE_2026_2027_UPASE_Admission_Requirements_A4_Bold.pdf',\n   'Federal University Oye-Ekiti', '2026/2027', NULL, '2026-12-26',\n   'official_admission_requirements_pdf',\n   'Official university-hosted 2026/2027 candidate guide lists programme-level minimum scores, UTME core/optional subjects and O''Level core/optional subject pools. Only rows with three explicit UTME core subjects and no UTME option group are encoded in this migration. O''Level option-count/sitting rules and aggregate scoring are not inferred. Previous-cycle guidance only.');

INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('fuoye-geophysics','fuoye','Geophysics','[]',NULL,'Geophysics',NULL,'UTME',1,0),
  ('fuoye-mathematics','fuoye','Mathematics','[]',NULL,'Mathematics',NULL,'UTME',1,0),
  ('fuoye-physics','fuoye','Physics','[]',NULL,'Physics',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('fuoye-geophysics-utme','fuoye-geophysics','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Physics","Chemistry","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('fuoye-mathematics-utme','fuoye-mathematics','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Mathematics","Physics","Chemistry"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('fuoye-physics-utme','fuoye-physics','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Physics","Mathematics","Chemistry"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24');


-- Additional programmes with three explicit UTME core subjects and no UTME option group
-- in the official 2026/2027 candidate requirements PDF. O'Level and aggregate
-- rules remain absent because the extracted guide does not establish safe
-- option-count/sitting logic or a reproducible aggregate formula.
INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('fuoye-medicine-surgery','fuoye','Medicine and Surgery','[]',NULL,'Medicine and Surgery',NULL,'UTME',1,0),
  ('fuoye-pharmacy','fuoye','Doctor of Pharmacy','[]',NULL,'Pharmacy',NULL,'UTME',1,0),
  ('fuoye-nursing','fuoye','Nursing Science','[]',NULL,'Nursing Science',NULL,'UTME',1,0),
  ('fuoye-medical-laboratory-science','fuoye','Medical Laboratory Science','[]',NULL,'Medical Laboratory Science',NULL,'UTME',1,0),
  ('fuoye-computer-science','fuoye','Computer Science','[]',NULL,'Computer Science',NULL,'UTME',1,0),
  ('fuoye-biochemistry','fuoye','Biochemistry','[]',NULL,'Biochemistry',NULL,'UTME',1,0),
  ('fuoye-microbiology','fuoye','Microbiology','[]',NULL,'Microbiology',NULL,'UTME',1,0),
  ('fuoye-civil-engineering','fuoye','Civil Engineering','[]',NULL,'Civil Engineering',NULL,'UTME',1,0),
  ('fuoye-computer-engineering','fuoye','Computer Engineering','[]',NULL,'Computer Engineering',NULL,'UTME',1,0),
  ('fuoye-electrical-electronics-engineering','fuoye','Electrical and Electronics Engineering','[]',NULL,'Electrical and Electronics Engineering',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('fuoye-medicine-surgery-utme','fuoye-medicine-surgery','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":280,"required_subjects":["Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-pharmacy-utme','fuoye-pharmacy','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":230,"required_subjects":["Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-nursing-utme','fuoye-nursing','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":240,"required_subjects":["Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-medical-laboratory-science-utme','fuoye-medical-laboratory-science','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":230,"required_subjects":["Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-computer-science-utme','fuoye-computer-science','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Mathematics","Physics","Chemistry"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-biochemistry-utme','fuoye-biochemistry','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":180,"required_subjects":["Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-microbiology-utme','fuoye-microbiology','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":180,"required_subjects":["Biology","Chemistry","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-civil-engineering-utme','fuoye-civil-engineering','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":190,"required_subjects":["Mathematics","Chemistry","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-computer-engineering-utme','fuoye-computer-engineering','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":180,"required_subjects":["Mathematics","Chemistry","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26'),
  ('fuoye-electrical-electronics-engineering-utme','fuoye-electrical-electronics-engineering','fuoye-2026-27-requirements-pdf','2026/2027','utme',
   '{"min_utme_score":190,"required_subjects":["Mathematics","Chemistry","Physics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-26');
