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

/**
 * Calculates only from an institution's already-verified formula components.
 * The caller must enforce the rule's verified/published/current status before
 * passing formula components to this function.
 */
export function calculateAggregate(
  components: FormulaComponent[],
  input: AggregateInput
): AggregateResult {
  if (!components.length) throw new AggregateInputError("This programme has no published aggregate formula.");
  const totalWeight = components.reduce((sum, component) => sum + component.weight, 0);
  if (components.some(component => !validNumber(component.weight) || component.weight < 0 || component.weight > 100) ||
      Math.abs(totalWeight - 100) > 0.01) {
    throw new AggregateInputError("The published formula is incomplete or its component weights do not total 100%.");
  }

  const breakdown = components.map(component => {
    if (component.kind === "utme_normalized" || component.kind === "post_utme_normalized") {
      const raw = component.kind === "utme_normalized" ? input.utmeScore : input.postUtmeScore;
      const label = component.kind === "utme_normalized" ? "JAMB score" : "Post-UTME score";
      if (!validNumber(raw)) throw new AggregateInputError(`Enter your ${label}.`);
      if (!validNumber(component.max_score) || component.max_score <= 0 || raw < 0 || raw > component.max_score) {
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

    if (!Array.isArray(component.subject_keys) || !validNumber(component.max_points) || component.max_points <= 0) {
      throw new AggregateInputError("The O'Level scoring configuration is incomplete.");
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
