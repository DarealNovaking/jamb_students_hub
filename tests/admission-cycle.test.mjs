import test from "node:test";
import assert from "node:assert/strict";
import { expectedAdmissionCycle, isProvisionalAdmissionCycle } from "../src/lib/admission-cycle.ts";

test("maps December UTME registration to the following academic session", () => {
  assert.equal(expectedAdmissionCycle(new Date("2026-12-24T12:00:00Z")), "2027/2028");
  assert.equal(expectedAdmissionCycle(new Date("2027-01-15T12:00:00Z")), "2027/2028");
  assert.equal(expectedAdmissionCycle(new Date("2027-11-30T12:00:00Z")), "2027/2028");
  assert.equal(expectedAdmissionCycle(new Date("2027-12-01T12:00:00Z")), "2028/2029");
});

test("marks older official cycles provisional, but not the expected cycle", () => {
  const now = new Date("2026-12-24T12:00:00Z");
  assert.equal(isProvisionalAdmissionCycle("2026/2027", now), true);
  assert.equal(isProvisionalAdmissionCycle("2027/2028", now), false);
  assert.equal(isProvisionalAdmissionCycle("2028/2029", now), true);
  assert.equal(isProvisionalAdmissionCycle("bad-cycle", now), true);
});
