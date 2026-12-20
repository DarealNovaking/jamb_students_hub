/** Canonical UTME subject names and the compulsory English Language rule. */
export function normalizeUtmeSubject(value: string): string {
  const subject = value.toLowerCase().replace(/[^a-z]/g, "");
  if (["useofenglish", "english", "englishlanguage"].includes(subject)) return "englishlanguage";
  if (["agriculturalscience", "agriculture"].includes(subject)) return "agriculturalscience";
  if (["crs", "christianreligiousstudies"].includes(subject)) return "christianreligiousstudies";
  if (["irs", "islamicreligiousstudies"].includes(subject)) return "islamicreligiousstudies";
  return subject;
}

export function includesCompulsoryEnglish(subjects: unknown): boolean {
  return Array.isArray(subjects) && subjects.some(
    subject => typeof subject === "string" && normalizeUtmeSubject(subject) === "englishlanguage"
  );
}
