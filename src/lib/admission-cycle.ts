/** The current UTME registration year maps to that year's following academic session. */
export function expectedAdmissionCycle(now: Date = new Date()): string {
  const year = now.getUTCFullYear() + (now.getUTCMonth() === 11 ? 1 : 0);
  return `${year}/${year + 1}`;
}

/** Older official cycles may be shown as provisional guidance until the new cycle is published. */
export function isProvisionalAdmissionCycle(cycle: string, now: Date = new Date()): boolean {
  const match = /^(\d{4})\/(\d{4})$/.exec(cycle);
  if (!match) return true;
  return Number(match[1]) < Number(expectedAdmissionCycle(now).slice(0, 4));
}
