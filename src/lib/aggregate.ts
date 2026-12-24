export type FormulaComponent =
  | { key: string; label: string; weight: number; kind: "utme_normalized"; max_score: number }
  | { key: string; label: string; weight: number; kind: "post_utme_normalized"; max_score: number }
  | { key: string; label: string; weight: number; kind: "olevel_grade_points"; subject_keys: string[]; grade_points: Record<string, number>; max_points: number };

export type AggregateInput = {
  utmeScore?: number;
  postUtmeScore?: number;
  olevelGrades?: Record<string, string>;
};

export type AggregateBreakdown = {
  key: string;
  label: string;
  weight: number;
  rawScore: number;
  maximumRawScore: number;
  weightedScore: number;
};

export type AggregateResult = {
  total: number;
  displayTotal: string;
  breakdown: AggregateBreakdown[];
};

export class AggregateInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AggregateInputError";
  }
}

function validNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

/** Validate the supported formula subset before any arithmetic is performed. */
function validateFormula(components: FormulaComponent[]): void {
  if (!Array.isArray(components) || components.length === 0) {
    throw new AggregateInputError("This programme has no published aggregate formula.");
  }
  const keys = new Set<string>();
  for (const component of components) {
    if (!component || typeof component.key !== "string" || !component.key.trim() ||
        typeof component.label !== "string" || !component.label.trim() ||
        keys.has(component.key) || !validNumber(component.weight) ||
        component.weight < 0 || component.weight > 100) {
      throw new AggregateInputError("The published formula contains an invalid or duplicate component.");
    }
    keys.add(component.key);
    if (component.kind === "utme_normalized" || component.kind === "post_utme_normalized") {
      if (!validNumber(component.max_score) || component.max_score <= 0) {
        throw new AggregateInputError("The published scoring scale is incomplete.");
      }
      continue;
    }
    if (component.kind !== "olevel_grade_points" ||
        !Array.isArray(component.subject_keys) || component.subject_keys.length === 0 ||
        component.subject_keys.some(subject => typeof subject !== "string" || !subject.trim()) ||
        new Set(component.subject_keys).size !== component.subject_keys.length ||
        !component.grade_points || typeof component.grade_points !== "object" ||
        !validNumber(component.max_points) || component.max_points <= 0) {
      throw new AggregateInputError("The O'Level scoring configuration is incomplete.");
    }
    const gradeOrder = ["A1", "B2", "B3", "C4", "C5", "C6"];
    const grades = component.grade_points;
    if (Object.keys(grades).length !== gradeOrder.length ||
        gradeOrder.some(grade => !Object.prototype.hasOwnProperty.call(grades, grade)) ||
        Object.entries(grades).some(([grade, points]) =>
          !gradeOrder.includes(grade) || !validNumber(points) || points < 0) ||
        gradeOrder.some((grade, index) => index > 0 && grades[grade] > grades[gradeOrder[index - 1]])) {
      throw new AggregateInputError("The O'Level grade-point table must define A1-C6 with points that do not increase as grades decline.");
    }
    const maximumPossible = grades.A1 * component.subject_keys.length;
    if (Math.abs(maximumPossible - component.max_points) > 0.000001) {
      throw new AggregateInputError("The O'Level maximum points do not match the configured subjects and grade scale.");
    }
  }
  const totalWeight = components.reduce((sum, component) => sum + component.weight, 0);
  if (Math.abs(totalWeight - 100) > 0.01) {
    throw new AggregateInputError("The published formula is incomplete or its component weights do not total 100%.");
  }
}

/**
 * Calculates only from an institution's already-verified formula components.
 * The caller must enforce the rule's verified/published status before passing
 * the latest available cycle's formula. Previous-cycle formulas must be labelled provisional.
 */
export function calculateAggregate(
  components: FormulaComponent[],
  input: AggregateInput
): AggregateResult {
  validateFormula(components);

  const breakdown = components.map(component => {
    if (component.kind === "utme_normalized" || component.kind === "post_utme_normalized") {
      const raw = component.kind === "utme_normalized" ? input.utmeScore : input.postUtmeScore;
      const label = component.kind === "utme_normalized" ? "JAMB score" : "Post-UTME score";
      if (!validNumber(raw)) throw new AggregateInputError(`Enter your ${label}.`);
      if (raw < 0 || raw > component.max_score) {
        throw new AggregateInputError(`The ${label} is outside the scoring scale published for this programme.`);
      }
      return {
        key: component.key,
        label: component.label,
        weight: component.weight,
        rawScore: raw,
        maximumRawScore: component.max_score,
        weightedScore: (raw / component.max_score) * component.weight
      };
    }

    const grades = input.olevelGrades ?? {};
    let rawScore = 0;
    for (const subject of component.subject_keys) {
      const grade = grades[subject]?.toUpperCase();
      if (!grade) throw new AggregateInputError(`Enter the O'Level grade for ${subject}.`);
      const points = component.grade_points[grade];
      if (!validNumber(points) || points < 0) {
        throw new AggregateInputError(`The grade ${grade} has no verified point value in this institution's formula.`);
      }
      rawScore += points;
    }
    if (rawScore > component.max_points) {
      throw new AggregateInputError("The O'Level points exceed the maximum defined by the published formula.");
    }
    return {
      key: component.key,
      label: component.label,
      weight: component.weight,
      rawScore,
      maximumRawScore: component.max_points,
      weightedScore: (rawScore / component.max_points) * component.weight
    };
  });

  const total = breakdown.reduce((sum, item) => sum + item.weightedScore, 0);
  return { total, displayTotal: total.toFixed(2), breakdown };
}
