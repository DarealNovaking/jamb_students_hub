export type ProgrammeOption = { id: string; programme: string; institution: string; state: string | null };
export type PublishedRequirement = {
  rule_type: "utme" | "olevel" | "aggregate" | string;
  rule_data: string;
  applicable_cycle: string;
  source_title: string;
  source_url: string;
  checked_at: string;
  is_provisional: boolean;
};
export async function findProgrammes(search: string): Promise<ProgrammeOption[]> {
  const response = await fetch(`/api/programmes?search=${encodeURIComponent(search)}`);
  const payload: unknown = await response.json();
  if (!response.ok) throw new Error("Unable to load programmes right now.");
  return (payload as { data: ProgrammeOption[] }).data;
}
export async function getProgrammeRequirements(id: string): Promise<PublishedRequirement[]> {
  const response = await fetch(`/api/programmes/${encodeURIComponent(id)}/requirements`);
  const payload: unknown = await response.json();
  if (!response.ok) {
    const message = payload && typeof payload === "object" && "error" in payload ? String(payload.error) : "Requirements are unavailable.";
    throw new Error(message);
  }
  return (payload as { data: PublishedRequirement[] }).data;
}