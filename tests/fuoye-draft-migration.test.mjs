import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isValidUtmeRule } from "../src/lib/utme-subjects.ts";

const sql = readFileSync(new URL("../migrations/0006_fuoye_utme_drafts.sql", import.meta.url), "utf8");

test("FUOYE migration contains only programmes with explicit three-subject UTME core combinations", () => {
  assert.equal((sql.match(/\('fuoye-[^']+'\s*,\s*'fuoye'\s*,/g) ?? []).length, 13);
  assert.equal((sql.match(/'fuoye-[^']+-utme'\s*,\s*'fuoye-[^']+'\s*,\s*'fuoye-2026-27-requirements-pdf'\s*,\s*'2026\/2027'\s*,\s*'utme'/g) ?? []).length, 13);
});

test("all FUOYE draft rows remain unpublished and source-linked", () => {
  assert.equal((sql.match(/,\s*'UTME'\s*,\s*1\s*,\s*0\)/g) ?? []).length, 13);
  assert.equal((sql.match(/,\s*1\s*,\s*0\s*,\s*'2026-12-24'\)/g) ?? []).length, 3);
  assert.equal((sql.match(/,\s*1\s*,\s*0\s*,\s*'2026-12-26'\)/g) ?? []).length, 10);
  assert.match(sql, /portal is closed/);
});

test("programme cut-offs and core subject combinations are explicit", () => {
  assert.equal((sql.match(/"min_utme_score":150/g) ?? []).length, 3);
  assert.match(sql, /"required_subjects":\["Physics","Chemistry","Mathematics"\]/);
  assert.match(sql, /"required_subjects":\["Mathematics","Physics","Chemistry"\]/);
  assert.match(sql, /"required_subjects":\["Physics","Mathematics","Chemistry"\]/);
  assert.match(sql, /"min_utme_score":280/);
  assert.match(sql, /"min_utme_score":240/);
  assert.match(sql, /"min_utme_score":230/);
  assert.match(sql, /"min_utme_score":200/);
  assert.match(sql, /"min_utme_score":190/);
  assert.match(sql, /FUOYE_2026_2027_UPASE_Admission_Requirements_A4_Bold\.pdf/);
});

test("FUOYE migration does not invent O'Level option counts or aggregate scoring", () => {
  assert.doesNotMatch(sql, /'olevel'/);
  assert.doesNotMatch(sql, /'aggregate'/);
  assert.match(sql, /O'Level option-count logic/);
  assert.match(sql, /aggregate formula are not inferred/);
  assert.match(sql, /No official aggregate formula\/scoring mechanics are established/);
});


test("all FUOYE programme UTME drafts satisfy the supported three-subject rule schema", () => {
  const rows = [...sql.matchAll(/\('fuoye-[^']+-utme','fuoye-[^']+','fuoye-2026-27-requirements-pdf','2026\/2027','utme',\s*'({[^']+})',1,0,'[^']+'\)/g)];
  assert.equal(rows.length, 13);
  for (const row of rows) {
    const data = JSON.parse(row[1]);
    assert.equal(isValidUtmeRule(data), true, row[0]);
  }
});
