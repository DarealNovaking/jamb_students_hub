import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync(new URL("../migrations/0005_funaab_utme_drafts.sql", import.meta.url), "utf8");

test("FUNAAB starter migration contains ten programme drafts", () => {
  assert.equal((sql.match(/\('funaab-[^']+'\s*,\s*'funaab'\s*,/g) ?? []).length, 10);
});

test("each FUNAAB programme has one source-linked previous-cycle UTME rule", () => {
  assert.equal((sql.match(/'funaab-[^']+-utme'\s*,\s*'funaab-[^']+'\s*,\s*'funaab-2026-27-programme-requirements'\s*,\s*'2026\/2027'\s*,\s*'utme'/g) ?? []).length, 10);
});

test("all FUNAAB draft programme and rule records remain unpublished", () => {
  assert.equal((sql.match(/,\s*'UTME'\s*,\s*1\s*,\s*0\)/g) ?? []).length, 10);
  assert.equal((sql.match(/,\s*1\s*,\s*0\s*,\s*'2026-12-24'\)/g) ?? []).length, 10);
});

test("FUNAAB migration does not invent an O'Level rule or aggregate formula", () => {
  assert.doesNotMatch(sql, /'olevel'/);
  assert.doesNotMatch(sql, /'aggregate'/);
  assert.match(sql, /O'Level sitting\/body/);
  assert.match(sql, /details are not encoded here/);
  assert.match(sql, /No aggregate formula is confirmed by the current admission portal/);
});

test("FUNAAB draft UTME subject combinations are explicit and source-backed", () => {
  assert.match(sql, /"required_subjects":\["Chemistry","Biology","Mathematics"\]/);
  assert.match(sql, /"required_subjects":\["Chemistry","Mathematics","Physics"\]/);
  assert.match(sql, /"required_subjects":\["Chemistry","Biology","Physics"\]/);
  assert.equal((sql.match(/"Use of English is compulsory\."/g) ?? []).length, 10);
});
