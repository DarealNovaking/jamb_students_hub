import test from "node:test";
import assert from "node:assert/strict";
import { isValidOlevelRule } from "../src/lib/olevel-validation.ts";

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
