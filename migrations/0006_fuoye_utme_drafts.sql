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
   'Official 2026/2027 portal lists programme-specific UTME core/option subjects, O''Level core/option pools and cut-off marks. These drafts include only programmes with three explicit UTME core subjects and no option group. The portal states the 2026/2027 UTME portal is closed. O''Level option-count logic is not clear enough for the current checker and is not encoded. No official aggregate formula/scoring mechanics are established by this portal. Previous-cycle provisional guidance only.');

INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('fuoye-geophysics','fuoye','Geophysics','[]',NULL,'Geophysics',NULL,'UTME',1,0),
  ('fuoye-mathematics','fuoye','Mathematics','[]',NULL,'Mathematics',NULL,'UTME',1,0),
  ('fuoye-physics','fuoye','Physics','[]',NULL,'Physics',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('fuoye-geophysics-utme','fuoye-geophysics','fuoye-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Physics","Chemistry","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('fuoye-mathematics-utme','fuoye-mathematics','fuoye-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Mathematics","Physics","Chemistry"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24'),
  ('fuoye-physics-utme','fuoye-physics','fuoye-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":150,"required_subjects":["Physics","Mathematics","Chemistry"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory."]}',1,0,'2026-12-24');
