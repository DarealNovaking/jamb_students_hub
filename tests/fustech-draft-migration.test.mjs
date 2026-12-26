import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const sql = readFileSync(new URL("../migrations/0003_fustech_provisional_drafts.sql", import.meta.url), "utf8");

test("FUSTECH starter migration contains ten programme drafts", () => {
  assert.equal((sql.match(/\('fustech-[^']+'\s*,\s*'fustech-epe'/g) ?? []).length, 10);
});

test("every FUSTECH draft has UTME, O'Level and aggregate rules for 2026/2027", () => {
  assert.equal((sql.match(/'fustech-[^']+-utme'\s*,\s*'fustech-[^']+'\s*,\s*'fustech-2026-27-portal'\s*,\s*'2026\/2027'\s*,\s*'utme'/g) ?? []).length, 10);
  assert.equal((sql.match(/'fustech-[^']+-olevel'\s*,\s*'fustech-[^']+'\s*,\s*'fustech-2026-27-portal'\s*,\s*'2026\/2027'\s*,\s*'olevel'/g) ?? []).length, 10);
  assert.equal((sql.match(/'fustech-[^']+-aggregate'\s*,\s*'fustech-[^']+'\s*,\s*'fustech-2026-27-guidelines'\s*,\s*'2026\/2027'\s*,\s*'aggregate'/g) ?? []).length, 10);
});

test("all draft programme and rule records remain unpublished", () => {
  assert.equal((sql.match(/,\s*'UTME'\s*,\s*1\s*,\s*0\)/g) ?? []).length, 10);
  assert.equal((sql.match(/,\s*1\s*,\s*0\s*,\s*'2026-12-26'\)/g) ?? []).length, 10);
  assert.equal((sql.match(/,\s*0\s*,\s*0\s*,\s*'2026-12-26'\)/g) ?? []).length, 20);
});

test("each draft aggregate formula has two supported components", () => {
  assert.equal((sql.match(/'fustech-[^']+-(?:utme|olevel)-component'\s*,\s*'fustech-[^']+-aggregate'/g) ?? []).length, 20);
  assert.equal((sql.match(/"kind":"utme_normalized"/g) ?? []).length, 10);
  assert.equal((sql.match(/"kind":"olevel_grade_points"/g) ?? []).length, 10);
});

test("every FUSTECH O'Level rule preserves the one-sitting restriction", () => {
  assert.equal((sql.match(/"max_sittings":1/g) ?? []).length, 10);
  assert.equal((sql.match(/"allow_combined_bodies":false/g) ?? []).length, 10);
});

test("only programme-level UTME drafts are verified; O'Level and dependent aggregate rules stay blocked", () => {
  const lines = sql.split("\n");
  const ruleRows = [];
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^\s*\('(fustech-[^']+-(utme|olevel|aggregate))'/);
    if (!match) continue;
    let statusLine = "";
    for (let j = i; j < lines.length && j <= i + 4; j += 1) {
      if (/[01],\s*0,\s*'2026-12-26'\)/.test(lines[j])) {
        statusLine = lines[j];
        break;
      }
    }
    assert.ok(statusLine, \`Missing verification status for \${match[1]}\`);
    ruleRows.push({ id: match[1], type: match[2], verified: /(?:^\s*1,\s*0,|,\s*1,0,)/.test(statusLine) });
  }
  assert.equal(ruleRows.length, 30);
  assert.equal(ruleRows.filter(row => row.type === "utme" && row.verified).length, 10);
  assert.equal(ruleRows.filter(row => row.type !== "utme" && !row.verified).length, 20);
  assert.equal(ruleRows.filter(row => row.type === "utme" && !row.verified).length, 0);
  assert.equal(ruleRows.filter(row => row.type !== "utme" && row.verified).length, 0);
  assert.match(sql, /does not expose each programme''s exact five O''Level subjects/);
  assert.match(sql, /Dependent aggregate rules remain unverified/);
});
test("FUSTECH source note distinguishes CAPS document upload from combining results", () => {
  assert.match(sql, /FAQ explicitly says the results cannot be combined for admission/);
  assert.doesNotMatch(sql, /conflicts with the one-sitting rule/);
  assert.match(sql, /Provisional previous-cycle guidance only/);
});
