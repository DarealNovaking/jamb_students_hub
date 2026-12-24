/** Select the best qualifying O'Level grade while preserving its actual exam sitting. */
export type SittingGradeSelection = {
  passed: boolean;
  grade?: string;
  body: string;
};

const gradeRank: Record<string, number> = {
  A1: 1, B2: 2, B3: 3, C4: 4, C5: 5, C6: 6, D7: 7, E8: 8, F9: 9
};

export function selectSittingGrade(
  grades: Record<string, string>,
  subject: string,
  sittings: 1 | 2,
  bodyOne: string,
  bodyTwo: string,
  minimumGrade: string
): SittingGradeSelection {
  const minimumRank = gradeRank[minimumGrade.toUpperCase()] ?? Number.POSITIVE_INFINITY;
  const options = [
    { grade: grades[`1|${subject}`] ?? (sittings === 1 ? grades[subject] : undefined), body: bodyOne },
    ...(sittings === 2 ? [{ grade: grades[`2|${subject}`], body: bodyTwo }] : [])
  ].filter((item): item is { grade: string; body: string } =>
    typeof item.grade === "string" && Boolean(gradeRank[item.grade]) && gradeRank[item.grade] <= minimumRank
  ).sort((a, b) => gradeRank[a.grade] - gradeRank[b.grade]);
  return options.length
    ? { passed: true, grade: options[0].grade, body: options[0].body }
    : { passed: false, body: "" };
}
