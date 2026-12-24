import test from "node:test";
import assert from "node:assert/strict";
import { calculateAggregate, AggregateInputError } from "../src/lib/aggregate.ts";

const fuhsiFormula = [
  { key: "utme", label: "UTME", kind: "utme_normalized", weight: 70, max_score: 400 },
  { key: "olevel", label: "O'Level", kind: "olevel_grade_points", weight: 30, subject_keys: ["English", "Mathematics", "Physics", "Chemistry", "Biology"], grade_points: { A1: 8, B2: 7, B3: 6, C4: 5, C5: 4, C6: 3 }, max_points: 40 }
];

test("matches the documented FUHSI example to two decimal places", () => {
  const result = calculateAggregate(fuhsiFormula, {
    utmeScore: 273,
    olevelGrades: { English: "B2", Mathematics: "C5", Physics: "C6", Chemistry: "B2", Biology: "C6" }
  });
  assert.equal(result.displayTotal, "65.78");
  assert.ok(Math.abs(result.total - 65.775) < 0.000001);
  assert.equal(result.breakdown[0].weightedScore, 47.775);
  assert.equal(result.breakdown[1].weightedScore, 18);
});

test("rejects incomplete formula weights", () => {
  assert.throws(() => calculateAggregate([{ ...fuhsiFormula[0], weight: 60 }], { utmeScore: 300 }), AggregateInputError);
});

test("rejects missing O'Level grades instead of assuming points", () => {
  assert.throws(() => calculateAggregate(fuhsiFormula, { utmeScore: 300, olevelGrades: { English: "A1" } }), /Mathematics/);
});

test("rejects a score outside the institution's scoring scale", () => {
  assert.throws(() => calculateAggregate(fuhsiFormula, { utmeScore: 401, olevelGrades: { English: "A1", Mathematics: "A1", Physics: "A1", Chemistry: "A1", Biology: "A1" } }), /outside the scoring scale/);
});

test("supports a post-UTME component without requiring an O'Level input", () => {
  const result = calculateAggregate([
    { key: "utme", label: "UTME", kind: "utme_normalized", weight: 70, max_score: 400 },
    { key: "post", label: "Post-UTME", kind: "post_utme_normalized", weight: 30, max_score: 100 }
  ], { utmeScore: 300, postUtmeScore: 80 });
  assert.equal(result.displayTotal, "76.50");
});

test("rejects duplicate formula component keys", () => {
  assert.throws(() => calculateAggregate([
    ...fuhsiFormula,
    { ...fuhsiFormula[0], label: "Duplicate UTME" }
  ], { utmeScore: 300 }), /invalid or duplicate component/);
});

test("rejects an O'Level maximum that cannot be reached from its grade scale", () => {
  const invalid = fuhsiFormula.map(component => component.key === "olevel"
    ? { ...component, max_points: 50 }
    : component);
  assert.throws(() => calculateAggregate(invalid, {
    utmeScore: 300,
    olevelGrades: { English: "A1", Mathematics: "A1", Physics: "A1", Chemistry: "A1", Biology: "A1" }
  }), /maximum points do not match/);
});

test("rejects unsupported O'Level grade keys in a formula", () => {
  const invalid = fuhsiFormula.map(component => component.key === "olevel"
    ? { ...component, grade_points: { ...component.grade_points, D7: 2 } }
    : component);
  assert.throws(() => calculateAggregate(invalid, {
    utmeScore: 300,
    olevelGrades: { English: "A1", Mathematics: "A1", Physics: "A1", Chemistry: "A1", Biology: "A1" }
  }), /must define A1-C6/);
});


test("rejects grade-point scales that reward a lower O'Level grade more", () => {
  const invalid = fuhsiFormula.map(component => component.key === "olevel"
    ? { ...component, grade_points: { A1: 8, B2: 7, B3: 6, C4: 5, C5: 2, C6: 4 } }
    : component);
  assert.throws(() => calculateAggregate(invalid, {
    utmeScore: 300,
    olevelGrades: { English: "A1", Mathematics: "A1", Physics: "A1", Chemistry: "A1", Biology: "A1" }
  }), /do not increase as grades decline/);
});

test("requires an explicit point value for every supported O'Level credit grade", () => {
  const invalid = fuhsiFormula.map(component => component.key === "olevel"
    ? { ...component, grade_points: { A1: 8, B2: 7, B3: 6, C4: 5, C5: 4 } }
    : component);
  assert.throws(() => calculateAggregate(invalid, {
    utmeScore: 300,
    olevelGrades: { English: "A1", Mathematics: "A1", Physics: "A1", Chemistry: "A1", Biology: "A1" }
  }), /must define A1-C6/);
});


test("calculates FUSTECH's published 70/30 previous-cycle formula", () => {
  const fustechFormula = [
    { key: "utme", label: "UTME", kind: "utme_normalized", weight: 70, max_score: 400 },
    { key: "olevel", label: "O'Level", kind: "olevel_grade_points", weight: 30, subject_keys: ["English Language", "Mathematics", "Physics", "Chemistry", "Biology"], grade_points: { A1: 6, B2: 5, B3: 4, C4: 3, C5: 2, C6: 1 }, max_points: 30 }
  ];
  const result = calculateAggregate(fustechFormula, {
    utmeScore: 187,
    olevelGrades: { "English Language": "A1", Mathematics: "B2", Physics: "B3", Chemistry: "C4", Biology: "C5" }
  });
  assert.equal(result.displayTotal, "52.73");
  assert.ok(Math.abs(result.total - 52.725) < 0.000001);
});
