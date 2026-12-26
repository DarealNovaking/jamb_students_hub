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

/**
 * Strict server-side admission-rule validation for the supported UTME schema.
 * Use of English is enforced globally by the candidate form, so institution
 * rules may list either three additional subjects or all four UTME subjects.
 */
export function isValidUtmeRule(data: Record<string, unknown>): boolean {
  if ((data.min_utme_score !== undefined &&
       (typeof data.min_utme_score !== "number" || !Number.isInteger(data.min_utme_score) ||
        data.min_utme_score < 0 || data.min_utme_score > 400)) ||
      !Array.isArray(data.required_subjects) || data.required_subjects.length === 0 ||
      !data.required_subjects.every(subject => typeof subject === "string" && subject.trim().length > 0)) return false;

  const required = data.required_subjects.map(subject => normalizeUtmeSubject(subject as string));
  const nonEnglishRequired = required.filter(subject => subject !== "englishlanguage");
  const seen = new Set(nonEnglishRequired);
  if (new Set(required).size !== required.length || seen.has("") || nonEnglishRequired.length === 0) return false;

  const groups = data.alternative_subject_groups ?? [];
  if (!Array.isArray(groups)) return false;
  let minimumSelections = nonEnglishRequired.length;
  for (const group of groups) {
    const subjects = Array.isArray(group) ? group :
      group && typeof group === "object" ? (group as Record<string, unknown>).subjects : null;
    const minimum = Array.isArray(group) ? 1 :
      group && typeof group === "object" ? (group as Record<string, unknown>).minimum ?? 1 : 0;
    if (!Array.isArray(subjects) || subjects.length === 0 ||
        !subjects.every(subject => typeof subject === "string" && subject.trim().length > 0) ||
        typeof minimum !== "number" || !Number.isInteger(minimum) ||
        minimum < 1 || minimum > subjects.length) return false;
    const normalized = subjects.map(subject => normalizeUtmeSubject(subject as string));
    if (new Set(normalized).size !== normalized.length ||
        normalized.some(subject => !subject || subject === "englishlanguage" || seen.has(subject))) return false;
    normalized.forEach(subject => seen.add(subject));
    minimumSelections += minimum;
  }
  // English is supplied by the candidate form; only three additional UTME
  // subjects can be required or selected from alternative groups.
  return minimumSelections <= 3;
}
