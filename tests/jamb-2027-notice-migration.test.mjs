import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const sql = await readFile(new URL("../migrations/0007_jamb_2027_utme_notice.sql", import.meta.url), "utf8");

test("seeds the official 2027 UTME announcement for the 2027/2028 cycle", () => {
  assert.match(sql, /jamb-2027-utme-registration/);
  assert.match(sql, /2027\/2028/);
  assert.match(sql, /2027-01-17/);
  assert.match(sql, /15–25 March 2027/);
});

test("uses JAMB's official source and keeps the notice current and published", () => {
  assert.match(sql, /https:\/\/www\.jamb\.gov\.ng\/uploads\/news\//);
  assert.match(sql, /'current',\s*1\s*\)/);
  assert.match(sql, /2026-12-26/);
});
