PRAGMA foreign_keys = ON;

-- Draft-only starter records. These remain invisible to candidates until the owner
-- reviews the source interpretation and publishes them through the admin workflow.
INSERT OR IGNORE INTO institutions
  (id, name, aliases, institution_type, state, official_website, is_published)
VALUES
  ('fustech-epe', 'Federal University of Science and Technology, Epe', '["FUSTECH","FUSTECH Epe"]',
   'Federal University', 'Lagos', 'https://www.fustech.edu.ng/', 0);

INSERT OR IGNORE INTO sources
  (id, title, source_url, issuer, applicable_cycle, publication_date, checked_at, source_type, notes)
VALUES
  ('fustech-2026-27-portal', '2026/2027 FUSTECH Programme Requirements',
   'https://admissions.fustech.edu.ng/', 'Federal University of Science and Technology, Epe',
   '2026/2027', NULL, '2026-12-26', 'official_admissions_portal',
   'Official portal labels the exercise 2026/2027. The programme-requirements page is an interactive checker; static page output exposes the selector but not each selected programme result. Existing UTME rows are retained as previous-cycle source-backed drafts. The general O''Level page confirms five relevant credits, English and Mathematics, accepted WAEC/NECO/NABTEB, and a one-sitting/no-combination policy, but does not expose each programme''s exact five O''Level subjects in the static output. Keep O''Level and dependent aggregate rows unverified until those programme-specific subjects are captured. Previous-cycle guidance only; do not describe the screening as open.'),
  ('fustech-2026-27-guidelines', '2026/2027 FUSTECH Admission Screening Guidelines',
   'https://admissions.fustech.edu.ng/applicant/guidelines', 'Federal University of Science and Technology, Epe',
   '2026/2027', NULL, '2026-12-26', 'official_admission_notice',
   'Official guidelines state the 70% UTME + 30% O''Level screening structure, A1-C6 points, and 185 minimum UTME. The one-sitting rule is not contradicted by the reminder to upload first and second sitting result documents to CAPS: the FAQ explicitly says the results cannot be combined for admission. However, the exact five O''Level subjects scored for each programme are not exposed in the static course-checker output. Dependent aggregate rules remain unverified until the programme-specific scored subjects are captured. Previous-cycle guidance only.');

INSERT OR IGNORE INTO programmes
  (id, institution_id, name, aliases, faculty, department, campus_variant, entry_mode, is_currently_offered, is_published)
VALUES
  ('fustech-biotechnology', 'fustech-epe', 'Biotechnology', '["B.Sc. Biotechnology"]',
   'Faculty of Science', 'Biological Sciences', NULL, 'UTME', 1, 0),
  ('fustech-nursing-science', 'fustech-epe', 'Nursing Science', '["B.NSc. Nursing Science"]',
   'Faculty of Health Professions', 'Nursing Science, Environmental and Public Health', NULL, 'UTME', 1, 0);

-- Biotechnology: English + Biology + Chemistry + one of Physics/Mathematics.
INSERT OR IGNORE INTO admission_rules
  (id, programme_id, source_id, applicable_cycle, rule_type, rule_data, is_verified, is_published, checked_at)
VALUES
  ('fustech-biotech-utme', 'fustech-biotechnology', 'fustech-2026-27-portal', '2026/2027', 'utme',
   '{"min_utme_score":185,"required_subjects":["English Language","Biology","Chemistry"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',
   1, 0, '2026-12-26'),
  ('fustech-biotech-olevel', 'fustech-biotechnology', 'fustech-2026-27-portal', '2026/2027', 'olevel',
   '{"required_credits":["English Language","Mathematics","Biology","Chemistry","Physics"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',
   0, 0, '2026-12-26'),
  ('fustech-biotech-aggregate', 'fustech-biotechnology', 'fustech-2026-27-guidelines', '2026/2027', 'aggregate',
   '{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',
   0, 0, '2026-12-26'),
  ('fustech-nursing-utme', 'fustech-nursing-science', 'fustech-2026-27-portal', '2026/2027', 'utme',
   '{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',
   1, 0, '2026-12-26'),
  ('fustech-nursing-olevel', 'fustech-nursing-science', 'fustech-2026-27-portal', '2026/2027', 'olevel',
   '{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',
   0, 0, '2026-12-26'),
  ('fustech-nursing-aggregate', 'fustech-nursing-science', 'fustech-2026-27-guidelines', '2026/2027', 'aggregate',
   '{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',
   0, 0, '2026-12-26');

INSERT OR IGNORE INTO aggregate_formula_components
  (id, rule_id, component_key, label, weight, configuration, sort_order)
VALUES
  ('fustech-biotech-utme-component', 'fustech-biotech-aggregate', 'utme', 'UTME score', 70,
   '{"kind":"utme_normalized","max_score":400}', 1),
  ('fustech-biotech-olevel-component', 'fustech-biotech-aggregate', 'olevel', 'O''Level grade points', 30,
   '{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Biology","Chemistry","Physics"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}', 2),
  ('fustech-nursing-utme-component', 'fustech-nursing-aggregate', 'utme', 'UTME score', 70,
   '{"kind":"utme_normalized","max_score":400}', 1),
  ('fustech-nursing-olevel-component', 'fustech-nursing-aggregate', 'olevel', 'O''Level grade points', 30,
   '{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}', 2);


-- Additional programmes with fully explicit five-subject O'Level requirements.
INSERT OR IGNORE INTO programmes (id,institution_id,name,aliases,faculty,department,campus_variant,entry_mode,is_currently_offered,is_published) VALUES
  ('fustech-forensic-science','fustech-epe','Forensic Science','["B.Sc. Forensic Science"]','Faculty of Science','Biological Sciences',NULL,'UTME',1,0),
  ('fustech-marine-science','fustech-epe','Marine Science','["B.Sc. Marine Science"]','Faculty of Science','Biological Sciences',NULL,'UTME',1,0),
  ('fustech-complementary-alternative-medicine','fustech-epe','Complementary and Alternative Medicine','["B.Sc. Complementary and Alternative Medicines"]','Faculty of Health Professions','Biomedical Sciences',NULL,'UTME',1,0),
  ('fustech-health-information-management','fustech-epe','Health Information Management','["B.HIM. Health Information Management"]','Faculty of Health Professions','Biomedical Sciences',NULL,'UTME',1,0),
  ('fustech-occupational-therapy','fustech-epe','Occupational Therapy','["B.OT. Occupational Therapy"]','Faculty of Health Professions','Rehabilitative Health Sciences',NULL,'UTME',1,0),
  ('fustech-physiotherapy','fustech-epe','Physiotherapy','["D.PT. Physiotherapy"]','Faculty of Health Professions','Rehabilitative Health Sciences',NULL,'UTME',1,0),
  ('fustech-prosthetics-orthotics','fustech-epe','Prosthetics and Orthotics','["B.Sc. Prosthetics and Orthotics"]','Faculty of Health Professions','Rehabilitative Health Sciences',NULL,'UTME',1,0),
  ('fustech-public-health','fustech-epe','Public Health','["B.Sc. Public Health"]','Faculty of Health Professions','Nursing Science, Environmental and Public Health',NULL,'UTME',1,0);

INSERT OR IGNORE INTO admission_rules (id,programme_id,source_id,applicable_cycle,rule_type,rule_data,is_verified,is_published,checked_at) VALUES
  ('fustech-forensic-science-utme','fustech-forensic-science','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Biology","Chemistry"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-forensic-science-olevel','fustech-forensic-science','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-forensic-science-aggregate','fustech-forensic-science','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-marine-science-utme','fustech-marine-science','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Biology","Chemistry"],"alternative_subject_groups":[{"subjects":["Physics","Mathematics"],"minimum":1}],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-marine-science-olevel','fustech-marine-science','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-marine-science-aggregate','fustech-marine-science','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-complementary-alternative-medicine-utme','fustech-complementary-alternative-medicine','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-complementary-alternative-medicine-olevel','fustech-complementary-alternative-medicine','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-complementary-alternative-medicine-aggregate','fustech-complementary-alternative-medicine','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-health-information-management-utme','fustech-health-information-management','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-health-information-management-olevel','fustech-health-information-management','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-health-information-management-aggregate','fustech-health-information-management','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-occupational-therapy-utme','fustech-occupational-therapy','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-occupational-therapy-olevel','fustech-occupational-therapy','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-occupational-therapy-aggregate','fustech-occupational-therapy','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-physiotherapy-utme','fustech-physiotherapy','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-physiotherapy-olevel','fustech-physiotherapy','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-physiotherapy-aggregate','fustech-physiotherapy','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-prosthetics-orthotics-utme','fustech-prosthetics-orthotics','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-prosthetics-orthotics-olevel','fustech-prosthetics-orthotics','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-prosthetics-orthotics-aggregate','fustech-prosthetics-orthotics','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26'),
  ('fustech-public-health-utme','fustech-public-health','fustech-2026-27-portal','2026/2027','utme','{"min_utme_score":185,"required_subjects":["English Language","Physics","Chemistry","Biology"],"alternative_subject_groups":[],"other_conditions":["FUSTECH must be selected as first-choice institution on JAMB CAPS.","O''Level results must be uploaded and verified on JAMB CAPS."]}',1,0,'2026-12-26'),
  ('fustech-public-health-olevel','fustech-public-health','fustech-2026-27-portal','2026/2027','olevel','{"required_credits":["English Language","Mathematics","Physics","Chemistry","Biology"],"minimum_grade":"C6","max_sittings":1,"accepted_exam_bodies":["WAEC","NECO","NABTEB"],"allow_combined_bodies":false}',0,0,'2026-12-26'),
  ('fustech-public-health-aggregate','fustech-public-health','fustech-2026-27-guidelines','2026/2027','aggregate','{"method":"weighted_components","formula_note":"UTME score / 400 × 70 + O''Level points across the five relevant programme subjects / 30 × 30. A1=6, B2=5, B3=4, C4=3, C5=2, C6=1."}',0,0,'2026-12-26');

INSERT OR IGNORE INTO aggregate_formula_components (id,rule_id,component_key,label,weight,configuration,sort_order) VALUES
  ('fustech-forensic-science-utme-component','fustech-forensic-science-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-forensic-science-olevel-component','fustech-forensic-science-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-marine-science-utme-component','fustech-marine-science-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-marine-science-olevel-component','fustech-marine-science-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-complementary-alternative-medicine-utme-component','fustech-complementary-alternative-medicine-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-complementary-alternative-medicine-olevel-component','fustech-complementary-alternative-medicine-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-health-information-management-utme-component','fustech-health-information-management-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-health-information-management-olevel-component','fustech-health-information-management-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-occupational-therapy-utme-component','fustech-occupational-therapy-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-occupational-therapy-olevel-component','fustech-occupational-therapy-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-physiotherapy-utme-component','fustech-physiotherapy-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-physiotherapy-olevel-component','fustech-physiotherapy-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-prosthetics-orthotics-utme-component','fustech-prosthetics-orthotics-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-prosthetics-orthotics-olevel-component','fustech-prosthetics-orthotics-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2),
  ('fustech-public-health-utme-component','fustech-public-health-aggregate','utme','UTME score',70,'{"kind":"utme_normalized","max_score":400}',1),
  ('fustech-public-health-olevel-component','fustech-public-health-aggregate','olevel','O''Level grade points',30,'{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":6,"B2":5,"B3":4,"C4":3,"C5":2,"C6":1},"max_points":30}',2);
