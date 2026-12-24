PRAGMA foreign_keys = ON;

-- FUTMINNA 2026/2027 previous-cycle UTME requirement drafts.
-- These records are source-backed but deliberately unpublished. The portal's
-- O'Level subject table does not clearly define compulsory vs alternative
-- credits, and no aggregate formula is provided; neither is inferred here.

INSERT OR IGNORE INTO institutions
  (id, name, aliases, institution_type, state, official_website, is_published)
VALUES
  ('futminna', 'Federal University of Technology, Minna',
   '["FUTMINNA","FUT Minna"]', 'Federal University of Technology',
   'Niger State', 'https://futminna.edu.ng/', 0);

INSERT OR IGNORE INTO sources
  (id, title, source_url, issuer, applicable_cycle, publication_date, checked_at, source_type, notes)
VALUES
  ('futminna-2026-27-screening-portal',
   'FUTMINNA 2026/2027 UTME and O''Level Requirements and Cut-Off Marks',
   'https://eportal.futminna.edu.ng/ePortal_V2/utme/index.php',
   'Federal University of Technology, Minna', '2026/2027', NULL, '2026-12-24',
   'official_admissions_portal',
   'Official 2026/2027 portal lists programme-level UTME core subjects, options and departmental cut-offs. Its O''Level column lists subject pools under a Core/Options heading but does not make the number of required credits or compulsory/alternative subject logic sufficiently clear for the current checker. Do not create O''Level rules from these lists. No aggregate formula or grade conversion is published on this portal. The separate official 2026/2027 screening notice confirms first-choice eligibility and a general minimum of 150 subject to higher programme cut-offs: https://futminna.edu.ng/2026-2027-pre-admission-screening-exercise-2026-utme-de/. Previous-cycle provisional guidance only; 2026/2027 screening is closed.');

INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('futminna-nursing-science','futminna','Nursing Science','["B.NSc. Nursing Science"]','School of Allied Health Sciences','Nursing Science',NULL,'UTME',1,0),
  ('futminna-medicine-surgery','futminna','Medicine and Surgery','["MBBS Medicine and Surgery"]','School of Basic Medical Sciences','Medicine and Surgery',NULL,'UTME',1,0),
  ('futminna-computer-science','futminna','Computer Science','["B.Tech. Computer Science"]','School of Information and Communication Technology','Computer Science',NULL,'UTME',1,0),
  ('futminna-microbiology','futminna','Microbiology','["B.Tech. Microbiology"]','School of Life Sciences','Microbiology',NULL,'UTME',1,0),
  ('futminna-biochemistry','futminna','Biochemistry','["B.Tech. Biochemistry"]','School of Life Sciences','Biochemistry',NULL,'UTME',1,0),
  ('futminna-doctor-pharmacy','futminna','Doctor of Pharmacy','["Pharm.D. Doctor of Pharmacy"]','School of Pharmaceutical Sciences','Doctor of Pharmacy',NULL,'UTME',1,0),
  ('futminna-computer-engineering','futminna','Computer Engineering','["B.Eng. Computer Engineering"]','School of Engineering and Engineering Technology','Computer Engineering',NULL,'UTME',1,0),
  ('futminna-civil-engineering','futminna','Civil Engineering','["B.Eng. Civil Engineering"]','School of Infrastructure, Process Engineering and Technology','Civil Engineering',NULL,'UTME',1,0),
  ('futminna-architecture','futminna','Architecture','["B.Tech. Architecture"]','School of Environmental Technology','Architecture',NULL,'UTME',1,0),
  ('futminna-software-engineering','futminna','Software Engineering','["B.Tech. Software Engineering"]','School of Information and Communication Technology','Software Engineering',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('futminna-nursing-utme','futminna-nursing-science','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":220,"required_subjects":["Chemistry","Biology"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-medicine-utme','futminna-medicine-surgery','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":250,"required_subjects":["Chemistry","Biology"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-computer-science-utme','futminna-computer-science','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Physics","Mathematics"],"alternative_subject_groups":[{"subjects":["Chemistry","Biology"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-microbiology-utme','futminna-microbiology','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":180,"required_subjects":["Biology","Chemistry"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-biochemistry-utme','futminna-biochemistry','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":180,"required_subjects":["Biology","Chemistry"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-pharmacy-utme','futminna-doctor-pharmacy','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":230,"required_subjects":["Chemistry","Biology"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-computer-engineering-utme','futminna-computer-engineering','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Physics","Chemistry","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-civil-engineering-utme','futminna-civil-engineering','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Physics","Chemistry","Mathematics"],"alternative_subject_groups":[],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-architecture-utme','futminna-architecture','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Physics","Mathematics"],"alternative_subject_groups":[{"subjects":["Chemistry","Geography","Biology","Economics"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24'),
  ('futminna-software-engineering-utme','futminna-software-engineering','futminna-2026-27-screening-portal','2026/2027','utme',
   '{"min_utme_score":200,"required_subjects":["Physics","Mathematics"],"alternative_subject_groups":[{"subjects":["Chemistry","Biology"],"minimum":1}],"other_conditions":["Use of English is compulsory.","FUTMINNA must be selected as first choice."]}',1,0,'2026-12-24');
