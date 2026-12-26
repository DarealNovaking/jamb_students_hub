import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("Requirements Checker keeps the candidate verification journey inside JAMB Match Hub", async () => {
  const source = await readFile(new URL("../src/components/RequirementsChecker.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(source, /eligibility\.jamb\.gov\.ng/);
  assert.doesNotMatch(source, /JAMB's official IBASS eligibility checker/);
  assert.match(source, /Check your own UTME subjects/);
  assert.match(source, /Check your O'Level results/);
  assert.match(source, /No verified requirements are available yet/);
});
