import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isValidUtmeRule } from "../src/lib/utme-subjects.ts";

const migrations = [
  ["0003_fustech_provisional_drafts.sql", 10],
  ["0004_futminna_utme_drafts.sql", 10],
  ["0005_funaab_utme_drafts.sql", 10],
  ["0006_fuoye_utme_drafts.sql", 13]
];

function readUtmeRows(filename) {
  const sql = readFileSync(new URL("../migrations/" + filename, import.meta.url), "utf8");
  const pattern = /\('([^']+-utme)'\s*,\s*'[^']+'\s*,\s*'[^']+'\s*,\s*'[^']+'\s*,\s*'utme'\s*,\s*'((?:[^']|'')*)'\s*,\s*([01])\s*,\s*([01])\s*,\s*'[^']+'\)/g;
  return [...sql.matchAll(pattern)].map(match => ({
    id: match[1],
    data: JSON.parse(match[2].replace(/''/g, "'")),
    verified: Number(match[3]),
    published: Number(match[4])
  }));
}

test("all institution UTME draft rows satisfy the production rule validator", () => {
  let total = 0;
  for (const [filename, expectedCount] of migrations) {
    const rows = readUtmeRows(filename);
    assert.equal(rows.length, expectedCount, filename + " row count");
    for (const row of rows) {
      assert.equal(isValidUtmeRule(row.data), true, filename + ": " + row.id);
      assert.equal(row.verified, 1, filename + ": " + row.id + " verification state");
      assert.equal(row.published, 0, filename + ": " + row.id + " publication state");
    }
    total += rows.length;
  }
  assert.equal(total, 43);
});

test("FUNAAB subject-combination drafts do not invent a minimum UTME score", () => {
  const rows = readUtmeRows("0005_funaab_utme_drafts.sql");
  assert.equal(rows.length, 10);
  assert.ok(rows.every(row => row.data.min_utme_score === undefined));
});

test("Admission Finder continues to exclude rules without a published minimum score", () => {
  const worker = readFileSync(new URL("../worker/index.ts", import.meta.url), "utf8");
  assert.match(worker, /typeof rule\.min_utme_score\s*!==\s*"number"/);
});

test("Requirements Checker tells candidates when a minimum score is not stated", () => {
  const checker = readFileSync(new URL("../src/components/RequirementsChecker.tsx", import.meta.url), "utf8");
  assert.match(checker, /Minimum UTME score:\s*<b>Not stated in this source\.<\/b>/);
  assert.match(checker, /does not confirm a score threshold/);
});

test("admin editor allows subject-only UTME rules without converting a blank score to zero", () => {
  const editor = readFileSync(new URL("../src/components/ProgrammeDataEditor.tsx", import.meta.url), "utf8");
  assert.match(editor, /form\.minScore\.trim\(\) \|\| form\.utmeSubjects\.trim\(\)/);
  assert.match(editor, /\.\.\.\(form\.minScore\.trim\(\) \? \{ min_utme_score: Number\(form\.minScore\) \} : \{\}\)/);
});
