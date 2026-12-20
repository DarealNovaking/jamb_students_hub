import test from "node:test";
import assert from "node:assert/strict";
import { includesCompulsoryEnglish, normalizeUtmeSubject } from "../src/lib/utme-subjects.ts";

test("normalizes the common English subject labels to one canonical value", () => {
  assert.equal(normalizeUtmeSubject("Use of English"), "englishlanguage");
  assert.equal(normalizeUtmeSubject("English Language"), "englishlanguage");
  assert.equal(normalizeUtmeSubject("English"), "englishlanguage");
});

test("recognizes compulsory English only when present in the selected subjects", () => {
  assert.equal(includesCompulsoryEnglish(["Use of English", "Biology", "Chemistry", "Physics"]), true);
  assert.equal(includesCompulsoryEnglish(["English Language", "Biology"]), true);
  assert.equal(includesCompulsoryEnglish(["Biology", "Chemistry", "Physics", "Mathematics"]), false);
  assert.equal(includesCompulsoryEnglish(null), false);
});
