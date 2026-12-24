import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync(new URL("../migrations/0004_futminna_utme_drafts.sql", import.meta.url), "utf8");

test("FUTMINNA starter migration contains ten programme drafts", () => {
  assert.equal((sql.match(/\('futminna-[^']+'\s*,\s*'futminna'\s*,/g) ?? []).length, 10);
});

test("each FUTMINNA programme has one source-linked previous-cycle UTME rule", () => {
  assert.equal((sql.match(/'futminna-[^']+-utme'\s*,\s*'futminna-[^']+'\s*,\s*'futminna-2026-27-screening-portal'\s*,\s*'2026\/2027'\s*,\s*'utme'/g) ?? []).length, 10);
});

test("FUTMINNA programme and rule records remain unpublished", () => {
  assert.equal((sql.match(/,\s*'UTME'\s*,\s*1\s*,\s*0\)/g) ?? []).length, 10);
  assert.equal((sql.match(/,\s*1\s*,\s*0\s*,\s*'2026-12-24'\)/g) ?? []).length, 10);
});

test("no unsupported O'Level or aggregate rules are fabricated", () => {
  assert.doesNotMatch(sql, /'olevel'/);
  assert.doesNotMatch(sql, /'aggregate'/);
  assert.match(sql, /does not make the number of required credits or compulsory\/alternative subject logic sufficiently clear/);
  assert.match(sql, /No aggregate formula or grade conversion is published/);
});

test("the ten programme-specific cut-offs are included", () => {
  for (const score of [220,250,200,180,180,230,200,200,200,200]) {
    assert.match(sql, new RegExp('"min_utme_score":' + score));
  }
});

test("core and option subject groups are represented explicitly", () => {
  assert.match(sql, /"required_subjects":\["Physics","Chemistry","Mathematics"\],"alternative_subject_groups":\[\]/);
  assert.match(sql, /"subjects":\["Chemistry","Geography","Biology","Economics"\],"minimum":1/);
  assert.match(sql, /"subjects":\["Physics","Mathematics"\],"minimum":1/);
});
