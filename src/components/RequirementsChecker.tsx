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


const subjectChoices = ["Use of English","Mathematics","Physics","Chemistry","Biology","Agricultural Science","Government","Economics","Literature in English","Geography","Commerce","CRS","IRS","History","French"];
const normalize = (value: string) => {
  const s = value.toLowerCase().replace(/[^a-z]/g, "");
  if (["useofenglish","english","englishlanguage"].includes(s)) return "englishlanguage";
  if (["agriculturalscience","agriculture"].includes(s)) return "agriculturalscience";
  if (["crs","christianreligiousstudies"].includes(s)) return "christianreligiousstudies";
  if (["irs","islamicreligiousstudies"].includes(s)) return "islamicreligiousstudies";
  return s;
};
function UtmeSubjectCheck({ rule }: { rule: PublishedRequirement }) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const data = parseRule(rule.rule_data);
  const required = Array.isArray(data.required_subjects) ? data.required_subjects as string[] : [];
  const alternatives = Array.isArray(data.alternative_subject_groups) ? data.alternative_subject_groups as string[][] : [];
  const toggle = (subject: string) => {
    setChecked(false);
    setChosen(current => current.includes(subject) ? current.filter(x => x !== subject) : current.length < 4 ? [...current, subject] : current);
  };
  const missing = required.filter(subject => !chosen.some(item => normalize(item) === normalize(subject)));
  const missingAlternatives = alternatives.filter(group => !group.some(subject => chosen.some(item => normalize(item) === normalize(subject))));
  return <div className="rule-checker">
    <strong>Check your own UTME subjects</strong>
    <p>Select the four subjects you registered for in UTME.</p>
    <div className="subject-grid">{subjectChoices.map(subject => <button type="button" key={subject} className={chosen.includes(subject) ? "subject selected" : "subject"} onClick={() => toggle(subject)}>{chosen.includes(subject) ? "✓ " : "+ "}{subject}</button>)}</div>
    <button className="secondary-action" type="button" disabled={chosen.length !== 4} onClick={() => setChecked(true)}>Check my combination</button>
    {checked && <p className={missing.length === 0 && missingAlternatives.length === 0 ? "check-pass" : "check-warning"}>{missing.length === 0 && missingAlternatives.length === 0 ? "Your selected subjects satisfy the published combination for this programme." : `This combination does not match the published rule. ${missing.length ? `Required subjects missing: ${missing.join(", ")}. ` : ""}${missingAlternatives.length ? "Choose at least one subject from each accepted alternative group." : ""}`}</p>}
    <small>Based on the institution's published requirement for {rule.applicable_cycle}; not a guarantee of admission.</small>
  </div>;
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
          {rule.rule_type === "utme" && <UtmeSubjectCheck rule={rule} />}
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