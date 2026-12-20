-- Enforce the case-insensitive catalogue identity used by the admin API.
-- This closes race conditions between the API's duplicate pre-check and insert.
CREATE UNIQUE INDEX IF NOT EXISTS idx_institutions_name_normalized
  ON institutions (lower(trim(name)));

CREATE UNIQUE INDEX IF NOT EXISTS idx_programmes_identity_normalized
  ON programmes (
    institution_id,
    lower(trim(name)),
    lower(trim(COALESCE(campus_variant, '')))
  );
