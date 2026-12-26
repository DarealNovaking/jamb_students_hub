import test from "node:test";
import assert from "node:assert/strict";
import { includesCompulsoryEnglish, isValidUtmeRule, normalizeUtmeSubject } from "../src/lib/utme-subjects.ts";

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

test("accepts a complete UTME rule with compulsory English and four subject slots", () => {
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["English Language", "Physics", "Chemistry", "Biology"]
  }), true);
});

test("accepts three programme subjects because Use of English is enforced globally", () => {
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["Physics", "Chemistry", "Biology"]
  }), true);
});

test("accepts a verified subject-combination rule when no minimum score is published", () => {
  assert.equal(isValidUtmeRule({
    required_subjects: ["Chemistry", "Biology", "Mathematics"],
    alternative_subject_groups: []
  }), true);
});

test("rejects an invalid minimum score when one is supplied", () => {
  assert.equal(isValidUtmeRule({ min_utme_score: 401, required_subjects: ["Physics", "Chemistry", "Biology"] }), false);
  assert.equal(isValidUtmeRule({ min_utme_score: "180", required_subjects: ["Physics", "Chemistry", "Biology"] }), false);
});

test("rejects a rule that requires four additional subjects beyond compulsory English", () => {
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["Physics", "Chemistry", "Biology", "Mathematics"]
  }), false);
});

test("rejects duplicate English aliases and impossible alternative subject counts", () => {
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["English Language", "Use of English", "Physics"]
  }), false);
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["English Language", "Physics", "Chemistry"],
    alternative_subject_groups: [{ subjects: ["Biology", "Agriculture", "Geography"], minimum: 2 }]
  }), false);
});

test("accepts a valid optional subject group within the four UTME slots", () => {
  assert.equal(isValidUtmeRule({
    min_utme_score: 180,
    required_subjects: ["English Language", "Physics", "Chemistry"],
    alternative_subject_groups: [{ subjects: ["Biology", "Agriculture", "Geography"], minimum: 1 }]
  }), true);
});
