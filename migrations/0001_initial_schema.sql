PRAGMA foreign_keys = ON;

CREATE TABLE institutions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  aliases TEXT NOT NULL DEFAULT '[]',
  institution_type TEXT,
  state TEXT,
  official_website TEXT,
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE programmes (
  id TEXT PRIMARY KEY,
  institution_id TEXT NOT NULL REFERENCES institutions(id) ON DELETE RESTRICT,
  name TEXT NOT NULL,
  aliases TEXT NOT NULL DEFAULT '[]',
  faculty TEXT,
  department TEXT,
  campus_variant TEXT,
  entry_mode TEXT NOT NULL DEFAULT 'UTME',
  is_currently_offered INTEGER NOT NULL DEFAULT 1 CHECK (is_currently_offered IN (0,1)),
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0,1)),
  UNIQUE(institution_id, name, campus_variant)
);

CREATE TABLE sources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  issuer TEXT,
  applicable_cycle TEXT,
  publication_date TEXT,
  checked_at TEXT NOT NULL,
  source_type TEXT NOT NULL,
  notes TEXT
);

CREATE TABLE admission_rules (
  id TEXT PRIMARY KEY,
  programme_id TEXT NOT NULL REFERENCES programmes(id) ON DELETE RESTRICT,
  source_id TEXT NOT NULL REFERENCES sources(id) ON DELETE RESTRICT,
  applicable_cycle TEXT NOT NULL,
  rule_type TEXT NOT NULL,
  rule_data TEXT NOT NULL CHECK (json_valid(rule_data)),
  is_verified INTEGER NOT NULL DEFAULT 0 CHECK (is_verified IN (0,1)),
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0,1)),
  checked_at TEXT NOT NULL,
  UNIQUE(programme_id, applicable_cycle, rule_type)
);

CREATE TABLE aggregate_formula_components (
  id TEXT PRIMARY KEY,
  rule_id TEXT NOT NULL REFERENCES admission_rules(id) ON DELETE CASCADE,
  component_key TEXT NOT NULL,
  label TEXT NOT NULL,
  weight REAL NOT NULL CHECK (weight >= 0 AND weight <= 100),
  configuration TEXT NOT NULL CHECK (json_valid(configuration)),
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE admission_updates (
  id TEXT PRIMARY KEY,
  headline TEXT NOT NULL,
  issuer TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  source_url TEXT NOT NULL,
  published_at TEXT NOT NULL,
  applicable_cycle TEXT,
  deadline TEXT,
  last_checked_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('current','updated','expired','withdrawn')),
  is_published INTEGER NOT NULL DEFAULT 0 CHECK (is_published IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE admin_audit (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  change_summary TEXT NOT NULL
);

CREATE INDEX idx_programmes_institution ON programmes(institution_id);
CREATE INDEX idx_rules_programme_cycle ON admission_rules(programme_id, applicable_cycle);
CREATE INDEX idx_updates_status_date ON admission_updates(status, published_at DESC);
