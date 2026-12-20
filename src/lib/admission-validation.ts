/** Strict date and admission-cycle validation shared by admin API routes. */
export function isValidIsoDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00.000Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function isValidAdmissionCycle(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})\/(\d{4})$/.exec(value);
  if (!match) return false;
  return Number(match[2]) === Number(match[1]) + 1;
}
