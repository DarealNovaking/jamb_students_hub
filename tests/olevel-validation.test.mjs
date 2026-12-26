import test from "node:test";
import assert from "node:assert/strict";
import { evaluateOlevelRule, isValidOlevelRule } from "../src/lib/olevel-validation.ts";

const base = {
  required_credits: ["English Language", "Mathematics", "Physics"],
  minimum_grade: "C6",
  max_sittings: 2,
  accepted_exam_bodies: ["WAEC", "NECO", "NABTEB"],
  allow_combined_bodies: true
};

test("accepts fixed credits plus a minimum from an official optional subject pool", () => {
  assert.equal(isValidOlevelRule({
    ...base,
    optional_credit_groups: [{ minimum: 2, subjects: ["Chemistry", "Biology", "Agricultural Science", "Geography"] }]
  }), true);
});

test("keeps legacy fixed-credit rules valid without optional groups", () => {
  assert.equal(isValidOlevelRule({
    ...base,
    required_credits: [...base.required_credits, "Chemistry", "Biology"]
  }), true);
});

test("rejects optional groups with impossible minimums or duplicate subject overlap", () => {
  assert.equal(isValidOlevelRule({ ...base, optional_credit_groups: [{ minimum: 5, subjects: ["Chemistry", "Biology"] }] }), false);
  assert.equal(isValidOlevelRule({ ...base, optional_credit_groups: [{ minimum: 1, subjects: ["Physics", "Biology"] }] }), false);
  assert.equal(isValidOlevelRule({ ...base, optional_credit_groups: [{ minimum: 1, subjects: ["Biology", "biology"] }] }), false);
});

test("rejects malformed groups and unsupported grade/sitting/body rules", () => {
  assert.equal(isValidOlevelRule({ ...base, optional_credit_groups: ["Biology"] }), false);
  assert.equal(isValidOlevelRule({ ...base, minimum_grade: "D7" }), false);
  assert.equal(isValidOlevelRule({ ...base, max_sittings: 3 }), false);
  assert.equal(isValidOlevelRule({ ...base, accepted_exam_bodies: [] }), false);
});


const groupedRule = {
  ...base,
  optional_credit_groups: [{ minimum: 2, subjects: ["Chemistry", "Biology", "Agricultural Science", "Geography"] }]
};

test("candidate evaluation passes when enough optional-group subjects meet the credit grade", () => {
  const grades = {
    "1|English Language": "C6",
    "1|Mathematics": "B3",
    "1|Physics": "C5",
    "1|Chemistry": "C6",
    "1|Biology": "A1"
  };
  const result = evaluateOlevelRule(groupedRule, grades, 1, "WAEC", "");
  assert.equal(result.supported, true);
  assert.equal(result.passed, true);
  assert.deepEqual(result.missingRequired, []);
  assert.deepEqual(result.missingGroups, []);
});

test("candidate evaluation does not pass when the optional-group minimum is unmet", () => {
  const grades = {
    "1|English Language": "C6",
    "1|Mathematics": "B3",
    "1|Physics": "C5",
    "1|Chemistry": "C6",
    "1|Biology": "D7"
  };
  const result = evaluateOlevelRule(groupedRule, grades, 1, "WAEC", "");
  assert.equal(result.passed, false);
  assert.deepEqual(result.missingGroups, [{ minimum: 2, subjects: ["Chemistry", "Biology", "Agricultural Science", "Geography"] }]);
});

test("candidate evaluation respects the no-combined-exam-body rule across sittings", () => {
  const rule = { ...groupedRule, allow_combined_bodies: false };
  const grades = {
    "1|English Language": "C6",
    "1|Mathematics": "B3",
    "1|Physics": "C5",
    "1|Chemistry": "C6",
    "2|Biology": "A1"
  };
  const result = evaluateOlevelRule(rule, grades, 2, "WAEC", "NECO");
  assert.equal(result.passed, false);
  assert.equal(result.bodyIssue, true);
});

import { readFileSync } from "node:fs";

test("candidate checker uses the shared O'Level evaluator and renders group choices", () => {
  const checker = readFileSync(new URL("../src/components/RequirementsChecker.tsx", import.meta.url), "utf8");
  assert.match(checker, /evaluateOlevelRule\(data, grades, sittings, bodyOne, bodyTwo\)/);
  assert.match(checker, /Choose \$\{group\.minimum\} from:/);
  assert.match(checker, /choice-group, sitting and examination-body rules/);
});

test("admin editor round-trips optional O'Level credit groups", () => {
  const editor = readFileSync(new URL("../src/components/ProgrammeDataEditor.tsx", import.meta.url), "utf8");
  assert.match(editor, /olevelAlternativeGroups/);
  assert.match(editor, /optional_credit_groups/);
  assert.match(editor, /minimum \| subject 1, subject 2/);
});

test("rejects required subject labels that normalize to an empty value", () => {
  assert.equal(isValidOlevelRule({ ...base, required_credits: ["---", "Mathematics"] }), false);
});

test("candidate UI safely treats malformed optional groups as unsupported data", () => {
  const checker = readFileSync(new URL("../src/components/RequirementsChecker.tsx", import.meta.url), "utf8");
  assert.match(checker, /rawGroups\.filter\(group => group && typeof group === "object"/);
});

test("admin editor does not silently ignore optional groups without fixed required credits", () => {
  const editor = readFileSync(new URL("../src/components/ProgrammeDataEditor.tsx", import.meta.url), "utf8");
  assert.match(editor, /form\.olevelSubjects\.trim\(\) \|\| form\.olevelAlternativeGroups\.trim\(\)/);
  assert.match(editor, /Add at least one fixed required O'Level credit/);
});

test("all FUSTECH O'Level draft rules remain valid but unpublished under the expanded schema", () => {
  const sql = readFileSync(new URL("../migrations/0003_fustech_provisional_drafts.sql", import.meta.url), "utf8");
  const pattern = /\('([^']+-olevel)'\s*,\s*'[^']+'\s*,\s*'[^']+'\s*,\s*'[^']+'\s*,\s*'olevel'\s*,\s*'((?:[^']|'')*)'\s*,\s*([01])\s*,\s*([01])\s*,\s*'[^']+'\)/g;
  const rows = [...sql.matchAll(pattern)].map(match => ({
    id: match[1],
    data: JSON.parse(match[2].replace(/''/g, "'")),
    verified: Number(match[3]),
    published: Number(match[4])
  }));
  assert.equal(rows.length, 10);
  for (const row of rows) {
    assert.equal(isValidOlevelRule(row.data), true, row.id);
    assert.equal(row.verified, 0, row.id + " verification state");
    assert.equal(row.published, 0, row.id + " publication state");
  }
});
