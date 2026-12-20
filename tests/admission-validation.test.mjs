import test from "node:test";
import assert from "node:assert/strict";
import { isValidAdmissionCycle, isValidIsoDate } from "../src/lib/admission-validation.ts";

test("accepts consecutive academic admission cycles", () => {
  assert.equal(isValidAdmissionCycle("2026/2027"), true);
  assert.equal(isValidAdmissionCycle("2027/2028"), true);
});
test("rejects malformed or non-consecutive admission cycles", () => {
  for (const value of ["2026-2027", "2026/2026", "2026/2028", "", "2026/27"]) {
    assert.equal(isValidAdmissionCycle(value), false);
  }
});
test("accepts real ISO calendar dates only", () => {
  assert.equal(isValidIsoDate("2026-12-20"), true);
  assert.equal(isValidIsoDate("2024-02-29"), true);
  assert.equal(isValidIsoDate("2026-02-29"), false);
  assert.equal(isValidIsoDate("2026-13-01"), false);
  assert.equal(isValidIsoDate("20-12-2026"), false);
});
