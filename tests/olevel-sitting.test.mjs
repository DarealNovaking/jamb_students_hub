import test from "node:test";
import assert from "node:assert/strict";
import { selectSittingGrade } from "../src/lib/olevel-sitting.ts";

test("does not attribute a second-sitting grade to the first exam body", () => {
  const result = selectSittingGrade(
    { "2|Mathematics": "B2", Mathematics: "B2" },
    "Mathematics", 2, "WAEC", "NECO", "C6"
  );
  assert.deepEqual(result, { passed: true, grade: "B2", body: "NECO" });
});

test("chooses the best qualifying grade together with its actual sitting", () => {
  const result = selectSittingGrade(
    { "1|English": "C5", "2|English": "B2" },
    "English", 2, "WAEC", "NECO", "C6"
  );
  assert.deepEqual(result, { passed: true, grade: "B2", body: "NECO" });
});

test("uses the legacy shared grade only for a single-sitting check", () => {
  const single = selectSittingGrade(
    { English: "C5" }, "English", 1, "WAEC", "", "C6"
  );
  const two = selectSittingGrade(
    { English: "C5" }, "English", 2, "WAEC", "NECO", "C6"
  );
  assert.deepEqual(single, { passed: true, grade: "C5", body: "WAEC" });
  assert.deepEqual(two, { passed: false, body: "" });
});

test("does not treat a grade below the required credit as a pass", () => {
  const result = selectSittingGrade(
    { "1|English": "D7" }, "English", 1, "WAEC", "", "C6"
  );
  assert.deepEqual(result, { passed: false, body: "" });
});
