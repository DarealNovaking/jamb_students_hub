import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("programme requirements point candidates to the official JAMB IBASS checker", async () => {
  const source = await readFile(new URL("../src/components/RequirementsChecker.tsx", import.meta.url), "utf8");
  assert.match(source, /https:\/\/eligibility\.jamb\.gov\.ng\//);
  assert.match(source, /JAMB's official IBASS eligibility checker/);
  assert.match(source, /your selections here are not transferred/);
});
