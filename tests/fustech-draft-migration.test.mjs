import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync(new URL("../migrations/0003_fustech_provisional_drafts.sql", import.meta.url), "utf8");

test("FUSTECH starter migration contains ten programme drafts", () => {
  assert.equal((sql.match(/\('fustech-[^']+'\\s*,\\s*'fustech-epe'/g) ?? []).length, 10);
});

test("every FUSTECH draft has UTME, O'Level and aggregate rules for 2026/2027", () => {
  assert.equal((sql.match(/'fustech-[^']+-utme','fustech-[^']+','fustech-2026-27-portal','2026\/2027','utme'/g) ?? []).length, 10);
  assert.equal((sql.match(/'fustech-[^']+-olevel','fustech-[^']+','fustech-2026-27-portal','2026\/2027','olevel'/g) ?? []).length, 10);
  assert.equal((sql.match(/'fustech-[^']+-aggregate','fustech-[^']+','fustech-2026-27-guidelines','2026\/2027','aggregate'/g) ?? []).length, 10);
});

test("all draft programme and rule records remain unpublished", () => {
  assert.equal((sql.match(/,'UTME',1,0\)/g) ?? []).length, 10);
  assert.equal((sql.match(/,1,0,'2026-12-24'\)/g) ?? []).length, 30);
});

test("each draft aggregate formula has two supported components", () => {
  assert.equal((sql.match(/'fustech-[^']+-(?:utme|olevel)-component'\\s*,\\s*'fustech-[^']+-aggregate'/g) ?? []).length, 20);
  assert.equal((sql.match(/\"kind\":\"utme_normalized\"/g) ?? []).length, 10);
  assert.equal((sql.match(/\"kind\":\"olevel_grade_points\"/g) ?? []).length, 10);
});

test("every FUSTECH O'Level rule preserves the one-sitting restriction", () => {
  assert.equal((sql.match(/"max_sittings":1/g) ?? []).length, 10);
  assert.equal((sql.match(/"allow_combined_bodies":false/g) ?? []).length, 10);
});

test("migration retains the sitting-policy source caveat for owner review", () => {
  assert.match(sql, /conflicts with the one-sitting rule/);
  assert.match(sql, /Provisional previous-cycle guidance only/);
});
