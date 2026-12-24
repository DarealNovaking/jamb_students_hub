import type { FormulaComponent, AggregateInput, AggregateResult } from "./aggregate";
export type PublishedAggregateFormula = {
  applicableCycle: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceCheckedAt: string;
  isProvisional: boolean;
  components: FormulaComponent[];
};
export type AggregateCalculationResponse = {
  data: AggregateResult;
  formula: Omit<PublishedAggregateFormula, "components">;
  disclaimer: string;
};
async function readError(response: Response, fallback: string): Promise<never> {
  const payload: unknown = await response.json();
  const message = payload && typeof payload === "object" && "error" in payload ? String(payload.error) : fallback;
  throw new Error(message);
}
export async function getAggregateFormula(programmeId: string): Promise<PublishedAggregateFormula> {
  const response = await fetch(`/api/aggregate/${encodeURIComponent(programmeId)}/formula`);
  if (!response.ok) return readError(response, "Aggregate formula is unavailable.");
  return (await response.json() as { data: PublishedAggregateFormula }).data;
}
export async function calculatePublishedAggregate(programmeId: string, input: AggregateInput): Promise<AggregateCalculationResponse> {
  const response = await fetch(`/api/aggregate/${encodeURIComponent(programmeId)}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input)
  });
  if (!response.ok) return readError(response, "Unable to calculate this aggregate.");
  return await response.json() as AggregateCalculationResponse;
}