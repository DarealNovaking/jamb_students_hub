import { useState } from "react";
import { findProgrammes, getProgrammeRequirements, type ProgrammeOption, type PublishedRequirement } from "../lib/requirements";

function parseRule(value: string): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object" ? parsed as Record<string, unknown> : {};
  } catch {
    return {};
  }
}

export default function RequirementsChecker() {
  const [query, setQuery] = useState("");
  const [programmes, setProgrammes] = useState<ProgrammeOption[]>([]);
  const [selected, setSelected] = useState<ProgrammeOption | null>(null);
  const [rules, setRules] = useState<PublishedRequirement[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const search = async () => {
    setLoading(true); setError(""); setSelected(null); setRules([]); setSearched(true);
    try { setProgrammes(await findProgrammes(query)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to search."); }
    finally { setLoading(false); }
  };

  const choose = async (programme: ProgrammeOption) => {
    setSelected(programme); setRules([]); setLoading(true); setError("");
    try { setRules(await getProgrammeRequirements(programme.id)); }
    catch (e) { setError(e instanceof Error ? e.message : "Requirements are unavailable."); }
    finally { setLoading(false); }
  };

  return <div className="requirements-layout">
    <div className="form-panel">
      <p className="panel-lead">Search for a course or institution. Choose a programme to view its latest verified UTME and O'Level requirements.</p>
      <label>Course or institution<input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter") void search(); }} placeholder="e.g. Biochemistry or FUTA" maxLength={100} /></label>
      <button className="primary-btn" onClick={() => void search()} disabled={loading}>{loading ? "Loading…" : "Search programmes"} <span>→</span></button>
      {error && <p className="error-message" role="alert">{error}</p>}
      {searched && !loading && programmes.length === 0 && !error && <p className="muted">No published programmes matched that search yet.</p>}
      {programmes.length > 0 && <div className="programme-options">
        <span className="section-kicker">SELECT A PROGRAMME</span>
        {programmes.map(item => <button key={item.id} className={selected?.id === item.id ? "programme-option active" : "programme-option"} onClick={() => void choose(item)}>
          <strong>{item.programme}</strong><span>{item.institution}{item.state ? `, ${item.state}` : ""}</span>
        </button>)}
      </div>}
    </div>
    {selected && <div className="requirements-results">
      <span className="section-kicker">REQUIREMENTS / {selected.institution}</span>
      <h2>{selected.programme}</h2>
      {loading && <p className="muted">Loading verified requirements…</p>}
      {!loading && rules.length === 0 && !error && <p className="muted">No verified requirements are available yet.</p>}
      {rules.map(rule => {
        const data = parseRule(rule.rule_data);
        return <article className="requirement-card" key={rule.rule_type}>
          <div className="requirement-heading"><strong>{rule.rule_type === "utme" ? "UTME subject combination" : rule.rule_type === "olevel" ? "O'Level requirements" : rule.rule_type.replaceAll("_", " ")}</strong><span>{rule.applicable_cycle}</span></div>
          {rule.rule_type === "utme" && <>
            {typeof data.min_utme_score === "number" && <p>Minimum UTME score: <b>{data.min_utme_score}</b></p>}
            {Array.isArray(data.required_subjects) && <p>Required subjects: <b>{(data.required_subjects as string[]).join(", ")}</b></p>}
            {Array.isArray(data.alternative_subject_groups) && <p>Accepted alternatives: <b>{(data.alternative_subject_groups as string[][]).map(group => group.join(" / ")).join("; ")}</b></p>}
          </>}
          {rule.rule_type === "olevel" && <>
            {Array.isArray(data.required_credits) && <p>Required credits: <b>{(data.required_credits as string[]).join(", ")}</b></p>}
            {typeof data.max_sittings === "number" && <p>Maximum sittings: <b>{data.max_sittings}</b></p>}
            {Array.isArray(data.accepted_exam_bodies) && <p>Accepted examination bodies: <b>{(data.accepted_exam_bodies as string[]).join(", ")}</b></p>}
            {typeof data.allow_combined_bodies === "boolean" && <p>Combining examination bodies: <b>{data.allow_combined_bodies ? "Allowed" : "Not allowed"}</b></p>}
          </>}
          <a href={rule.source_url} target="_blank" rel="noreferrer">Source: {rule.source_title} ↗</a>
          <small>Last checked: {rule.checked_at}</small>
        </article>;
      })}
      <p className="muted small">Requirements are shown only when a source-backed rule has been verified and published. Always confirm details with the institution's current admission notice.</p>
    </div>}
  </div>;
}