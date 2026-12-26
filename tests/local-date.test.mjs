import test from "node:test";
import assert from "node:assert/strict";
import { formatLocalDate } from "../src/lib/local-date.ts";

test("formats the browser-local calendar date as an ISO date input value", () => {
  assert.equal(formatLocalDate(new Date(2026, 11, 26, 0, 30)), "2026-12-26");
});

test("zero-pads single-digit month and day values", () => {
  assert.equal(formatLocalDate(new Date(2027, 0, 5, 12)), "2027-01-05");
});
