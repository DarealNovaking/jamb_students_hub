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
      required.some(subject => !normalize(subject as string)) ||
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


export type OlevelCheckResult = {
  supported: boolean;
  passed: boolean;
  missingRequired: string[];
  missingGroups: { minimum: number; subjects: string[] }[];
  sittingIssue: boolean;
  bodyIssue: boolean;
};

/** Apply a validated O'Level rule to candidate-entered grades without saving them. */
export function evaluateOlevelRule(
  data: Record<string, unknown>,
  grades: Record<string, string>,
  sittings: 1 | 2,
  bodyOne: string,
  bodyTwo: string
): OlevelCheckResult {
  if (!isValidOlevelRule(data)) {
    return { supported: false, passed: false, missingRequired: [], missingGroups: [], sittingIssue: false, bodyIssue: false };
  }
  const required = data.required_credits as string[];
  const groups = data.optional_credit_groups as { subjects: string[]; minimum: number }[];
  const allSubjects = [...required, ...groups.flatMap(group => group.subjects)];
  const minimumGrade = String(data.minimum_grade);
  const gradeRank: Record<string, number> = { A1: 1, B2: 2, B3: 3, C4: 4, C5: 5, C6: 6, D7: 7, E8: 8, F9: 9 };
  const rank = gradeRank[minimumGrade];
  const selected = allSubjects.map(subject => {
    const options = [
      { grade: grades[`1|${subject}`] ?? (sittings === 1 ? grades[subject] : undefined), body: bodyOne },
      ...(sittings === 2 ? [{ grade: grades[`2|${subject}`], body: bodyTwo }] : [])
    ].filter(item => typeof item.grade === "string" && Boolean(gradeRank[item.grade]) && gradeRank[item.grade] <= rank)
      .sort((a, b) => gradeRank[a.grade as string] - gradeRank[b.grade as string]);
    return { subject, passed: options.length > 0, body: options[0]?.body ?? "" };
  });
  const missingRequired = selected.filter(item => required.includes(item.subject) && !item.passed).map(item => item.subject);
  const missingGroups = groups.filter(group =>
    group.subjects.filter(subject => selected.some(item => item.subject === subject && item.passed)).length < group.minimum
  );
  const usedBodies = [...new Set(selected.filter(item => item.passed).map(item => item.body))];
  const hasSittingOneGrades = allSubjects.some(subject => Boolean(grades[`1|${subject}`] ?? (sittings === 1 ? grades[subject] : undefined)));
  const hasSittingTwoGrades = sittings === 2 && allSubjects.some(subject => Boolean(grades[`2|${subject}`]));
  const bodyIssue = (hasSittingOneGrades && !bodyOne) || (hasSittingTwoGrades && !bodyTwo) ||
    (sittings === 2 && data.allow_combined_bodies === false && bodyOne !== bodyTwo && usedBodies.length > 1);
  const sittingIssue = sittings > Number(data.max_sittings);
  return {
    supported: true,
    passed: !sittingIssue && !bodyIssue && missingRequired.length === 0 && missingGroups.length === 0,
    missingRequired,
    missingGroups,
    sittingIssue,
    bodyIssue
  };
}
