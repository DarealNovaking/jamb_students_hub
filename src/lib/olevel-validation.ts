const CREDIT_GRADES = new Set(["A1", "B2", "B3", "C4", "C5", "C6"]);
const normalize = (value: string) => value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");

/** Validate the exact O'Level rule subset the candidate checker can execute. */
export function isValidOlevelRule(data: Record<string, unknown>): boolean {
  const required = data.required_credits;
  const groups = data.optional_credit_groups ?? [];
  const bodies = data.accepted_exam_bodies;
  const grade = typeof data.minimum_grade === "string" ? data.minimum_grade.toUpperCase() : "";
  if (!Array.isArray(required) || required.length === 0 ||
      !required.every(subject => typeof subject === "string" && subject.trim()) ||
      new Set(required.map(subject => normalize(subject as string))).size !== required.length ||
      !Array.isArray(groups) ||
      !CREDIT_GRADES.has(grade) ||
      (data.max_sittings !== 1 && data.max_sittings !== 2) ||
      !Array.isArray(bodies) || bodies.length === 0 ||
      !bodies.every(body => typeof body === "string" && body.trim()) ||
      new Set(bodies.map(body => String(body).trim().toLowerCase())).size !== bodies.length ||
      typeof data.allow_combined_bodies !== "boolean") return false;

  const used = new Set((required as string[]).map(normalize));
  for (const rawGroup of groups) {
    if (!rawGroup || typeof rawGroup !== "object" || Array.isArray(rawGroup)) return false;
    const group = rawGroup as Record<string, unknown>;
    const subjects = group.subjects;
    const minimum = group.minimum;
    if (!Array.isArray(subjects) || subjects.length === 0 ||
        !subjects.every(subject => typeof subject === "string" && subject.trim()) ||
        typeof minimum !== "number" || !Number.isInteger(minimum) ||
        minimum < 1 || minimum > subjects.length) return false;
    for (const subject of subjects as string[]) {
      const key = normalize(subject);
      if (!key || used.has(key)) return false;
      used.add(key);
    }
  }
  return true;
}
