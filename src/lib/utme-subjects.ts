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

/** Strict server-side admission-rule validation for the supported UTME schema. */
export function isValidUtmeRule(data: Record<string, unknown>): boolean {
  if (typeof data.min_utme_score !== "number" || !Number.isInteger(data.min_utme_score) ||
      data.min_utme_score < 0 || data.min_utme_score > 400 ||
      !Array.isArray(data.required_subjects) || data.required_subjects.length === 0 ||
      !data.required_subjects.every(subject => typeof subject === "string" && subject.trim().length > 0)) return false;

  const seen = new Set(data.required_subjects.map(subject => normalizeUtmeSubject(subject as string)));
  if (seen.size !== data.required_subjects.length || seen.has("") ||
      !includesCompulsoryEnglish(data.required_subjects)) return false;

  const groups = data.alternative_subject_groups ?? [];
  if (!Array.isArray(groups)) return false;
  let minimumSelections = data.required_subjects.length;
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
        normalized.some(subject => !subject || seen.has(subject))) return false;
    normalized.forEach(subject => seen.add(subject));
    minimumSelections += minimum;
  }
  return minimumSelections <= 4;
}
