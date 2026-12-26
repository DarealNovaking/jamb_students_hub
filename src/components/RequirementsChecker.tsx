import { useEffect, useState } from "react";
import { findProgrammes, getProgrammeRequirements, type ProgrammeOption, type PublishedRequirement } from "../lib/requirements";
import { normalizeUtmeSubject } from "../lib/utme-subjects";
import { selectSittingGrade } from "../lib/olevel-sitting";
import { isValidOlevelRule } from "../lib/olevel-validation";

function parseRule(value: string): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(value);
    return parsed && typeof parsed === "object" ? parsed as Record<string, unknown> : {};
  } catch {
    return {};
  }
}


const subjectChoices = ["Use of English","Agriculture","Arabic","Art","Biology","Chemistry","Christian Religious Studies","Commerce","Economics","French","Geography","Government","Hausa Language","History","Home Economics","Igbo Language","Islamic Religious Studies","Literature in English","Mathematics","Music","Physics","Principles of Accounts","Yoruba Language"];
const normalize = normalizeUtmeSubject;
function UtmeSubjectCheck({ rule, chosen, onChosenChange }: { rule: PublishedRequirement; chosen: string[]; onChosenChange: (next: string[]) => void }) {
  const [checked, setChecked] = useState(false);
  const data = parseRule(rule.rule_data);
  const required = Array.isArray(data.required_subjects) ? data.required_subjects as string[] : [];
  const alternatives = Array.isArray(data.alternative_subject_groups) ? data.alternative_subject_groups as (string[] | { subjects: string[]; minimum?: number })[] : [];
  const toggle = (subject: string) => {
    if (normalize(subject) === "englishlanguage") return;
    setChecked(false);
    onChosenChange(chosen.includes(subject) ? chosen.filter(x => normalize(x) !== "englishlanguage" && x !== subject) : chosen.length < 4 ? [...chosen, subject] : chosen);
  };
  const missing = required.filter(subject => !chosen.some(item => normalize(item) === normalize(subject)));
  const missingAlternatives = alternatives.filter(group => { if (Array.isArray(group)) return !group.some(subject => chosen.some(item => normalize(item) === normalize(subject))); if (group && Array.isArray(group.subjects)) return group.subjects.filter(subject => chosen.some(item => normalize(item) === normalize(subject))).length < (group.minimum ?? 1); return true; });
  return <div className="rule-checker">
    <strong>Check your own UTME subjects</strong>
    <p>Use of English is compulsory and is already included. Select the other three subjects you registered for.</p>
    <div className="subject-grid">{subjectChoices.map(subject => <button type="button" key={subject} className={chosen.includes(subject) ? "subject selected" : "subject"} aria-pressed={chosen.includes(subject)} onClick={() => toggle(subject)}>{chosen.includes(subject) ? "✓ " : "+ "}{subject}{normalize(subject) === "englishlanguage" ? " · compulsory" : ""}</button>)}</div>
    <button className="secondary-action" type="button" disabled={chosen.length !== 4} onClick={() => setChecked(true)}>Check my combination</button>
    {checked && <p className={missing.length === 0 && missingAlternatives.length === 0 ? "check-pass" : "check-warning"}>{missing.length === 0 && missingAlternatives.length === 0 ? "Your selected subjects satisfy the published combination for this programme." : `This combination does not match the published rule. ${missing.length ? `Required subjects missing: ${missing.join(", ")}. ` : ""}${missingAlternatives.length ? "Choose at least one subject from each accepted alternative group." : ""}`}</p>}
    <small>Based on the institution's published requirement for {rule.applicable_cycle}; not a guarantee of admission.</small>
  </div>;
}


const gradeOptions = ["A1","B2","B3","C4","C5","C6","D7","E8","F9"];
const gradeRank: Record<string, number> = { A1: 1, B2: 2, B3: 3, C4: 4, C5: 5, C6: 6, D7: 7, E8: 8, F9: 9 };
function OlevelRuleCheck({ rule, grades, onGradesChange }: { rule: PublishedRequirement; grades: Record<string, string>; onGradesChange: (next: Record<string, string>) => void }) {
  const [sittings, setSittings] = useState<1 | 2>(1);
  const [bodyOne, setBodyOne] = useState("");
  const [bodyTwo, setBodyTwo] = useState("");
  const [checked, setChecked] = useState(false);
  const data = parseRule(rule.rule_data);
  const required = Array.isArray(data.required_credits) ? data.required_credits as string[] : [];
  const groups = Array.isArray(data.optional_credit_groups) ? data.optional_credit_groups as { subjects: string[]; minimum: number }[] : [];
  const allSubjects = [...required, ...groups.flatMap(group => group.subjects)];
  const bodies = Array.isArray(data.accepted_exam_bodies) ? data.accepted_exam_bodies as string[] : [];
  const maxSittings = typeof data.max_sittings === "number" ? data.max_sittings : 0;
  const minimumGrade = typeof data.minimum_grade === "string" ? data.minimum_grade.toUpperCase() : "";
  const unsupported = !isValidOlevelRule(data);
  const updateGrade = (key: string, value: string) => {
    const next = { ...grades, [key]: value };
    for (const subject of allSubjects) {
      const candidates = [next[`1|${subject}`], next[`2|${subject}`]].filter((grade): grade is string => Boolean(grade) && Boolean(gradeRank[grade])).sort((a,b) => gradeRank[a] - gradeRank[b]);
      if (candidates[0]) next[subject] = candidates[0]; else delete next[subject];
    }
    onGradesChange(next); setChecked(false);
  };
  const selectedResults = allSubjects.map(subject => ({
    subject,
    ...selectSittingGrade(grades, subject, sittings, bodyOne, bodyTwo, minimumGrade)
  }));
  const missing = selectedResults.filter(item => required.includes(item.subject) && !item.passed).map(item => item.subject);
  const missingGroups = groups.filter(group => group.subjects.filter(subject => selectedResults.some(item => item.subject === subject && item.passed)).length < group.minimum);
  const usedBodies = [...new Set(selectedResults.filter(item => item.passed).map(item => item.body))];
  const sittingIssue = sittings > maxSittings;
  const hasSittingOneGrades = allSubjects.some(subject => Boolean(grades[`1|${subject}`] ?? (sittings === 1 ? grades[subject] : undefined)));
  const hasSittingTwoGrades = sittings === 2 && allSubjects.some(subject => Boolean(grades[`2|${subject}`]));
  const bodyIssue = (hasSittingOneGrades && !bodyOne) || (hasSittingTwoGrades && !bodyTwo) ||
    (sittings === 2 && !Boolean(data.allow_combined_bodies) && bodyOne !== bodyTwo && usedBodies.length > 1);
  const passed = !unsupported && !sittingIssue && !bodyIssue && missing.length === 0 && missingGroups.length === 0;
  return <div className="rule-checker olevel-checker">
    <strong>Check your O'Level results</strong>
    <p>Enter grades for every required subject and the accepted alternatives you have. You must meet each choice group's minimum.</p>
    {unsupported ? <p className="check-warning">This programme's O'Level rule is missing information or contains a condition this checker cannot safely calculate.</p> : <>
      <label>Number of sittings<select value={sittings} onChange={e => { setSittings(Number(e.target.value) as 1 | 2); setChecked(false); }}>{[1,2].filter(n => n <= Math.min(maxSittings,2)).map(n => <option key={n} value={n}>{n}</option>)}</select></label>
      <label>Examination body — sitting 1<select value={bodyOne} onChange={e => { setBodyOne(e.target.value); setChecked(false); }}><option value="">Choose body</option>{bodies.map(body => <option key={body}>{body}</option>)}</select></label>
      {sittings === 2 && <label>Examination body — sitting 2<select value={bodyTwo} onChange={e => { setBodyTwo(e.target.value); setChecked(false); }}><option value="">Choose body</option>{bodies.map(body => <option key={body}>{body}</option>)}</select></label>}
      <div className="olevel-grade-grid"><div className="olevel-grade-head"><span>Subject / credit rule</span><span>Sitting 1</span>{sittings === 2 && <span>Sitting 2</span>}</div>
        {allSubjects.map(subject => {
          const group = groups.find(item => item.subjects.includes(subject));
          return <div className="olevel-grade-row" key={subject}><strong>{subject}{required.includes(subject) ? " · required" : ` · choose ${group?.minimum ?? 1} from group`}</strong><select aria-label={`${subject} sitting 1 grade`} value={grades[`1|${subject}`] ?? grades[subject] ?? ""} onChange={e => updateGrade(`1|${subject}`,e.target.value)}><option value="">Grade</option>{gradeOptions.map(g => <option key={g}>{g}</option>)}</select>{sittings === 2 && <select aria-label={`${subject} sitting 2 grade`} value={grades[`2|${subject}`] ?? ""} onChange={e => updateGrade(`2|${subject}`,e.target.value)}><option value="">Grade</option>{gradeOptions.map(g => <option key={g}>{g}</option>)}</select>}</div>;
        })}
      </div>
      <button className="secondary-action" type="button" onClick={() => setChecked(true)}>Check my O'Level results</button>
      {checked && <p className={passed ? "check-pass" : "check-warning"}>{passed ? "Your entered grades satisfy the published O'Level credit, choice-group, sitting and examination-body rules." : `${sittingIssue ? `This programme allows a maximum of ${maxSittings} sitting(s). ` : ""}${bodyIssue ? "Your selected examination bodies or sitting details do not satisfy the published rule. " : ""}${missing.length ? `Required credits not met in: ${missing.join(", ")}. ` : ""}${missingGroups.length ? missingGroups.map(group => `Choose at least ${group.minimum} credit(s) from: ${group.subjects.join(", ")}.`).join(" ") : ""}`}</p>}
    </>}
    <small>Grade comparison uses the published minimum of {minimumGrade || "not specified"} for {rule.applicable_cycle}. Results are checked in your browser and are not saved.</small>{rule.is_provisional && <p className="check-warning">Provisional guidance: these are the latest official previous-cycle requirements available. Confirm with the institution when the new session requirements are released.</p>}
  </div>;
}

export default function RequirementsChecker({ initialProgramme, onProgrammeChange, subjects, onSubjectsChange, olevelGrades, onOlevelGradesChange }: { initialProgramme: ProgrammeOption | null; onProgrammeChange: (programme: ProgrammeOption | null) => void; subjects: string[]; onSubjectsChange: (next: string[]) => void; olevelGrades: Record<string,string>; onOlevelGradesChange: (next: Record<string,string>) => void }) {
  const [query, setQuery] = useState("");
  const [programmes, setProgrammes] = useState<ProgrammeOption[]>([]);
  const [selected, setSelected] = useState<ProgrammeOption | null>(null);
  const [rules, setRules] = useState<PublishedRequirement[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!initialProgramme || selected?.id === initialProgramme.id) return;
    setSelected(initialProgramme); setProgrammes([initialProgramme]); setLoading(true); setError("");
    getProgrammeRequirements(initialProgramme.id).then(setRules).catch(e => setError(e instanceof Error ? e.message : "Requirements are unavailable.")).finally(() => setLoading(false));
  }, [initialProgramme, selected?.id]);

  const search = async () => {
    setLoading(true); setError(""); setSelected(null); setRules([]); setSearched(true);
    try { setProgrammes(await findProgrammes(query)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to search."); }
    finally { setLoading(false); }
  };

  const choose = async (programme: ProgrammeOption) => {
    setSelected(programme); onProgrammeChange(programme); setRules([]); setLoading(true); setError("");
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
      {!rules.some(rule => rule.rule_type === "utme") && <article className="requirement-card"><div className="requirement-heading"><strong>UTME subject combination</strong><span>Not verified</span></div><p>A verified UTME subject-combination rule is not available for the latest published programme cycle. We do not mix UTME and O'Level requirements from different admission cycles.</p></article>}
      {!rules.some(rule => rule.rule_type === "olevel") && <article className="requirement-card"><div className="requirement-heading"><strong>O'Level requirements</strong><span>Not verified</span></div><p>A verified O'Level rule is not available for the latest published programme cycle. We do not mix UTME and O'Level requirements from different admission cycles.</p></article>}
      {rules.map(rule => {
        const data = parseRule(rule.rule_data);
        return <article className="requirement-card" key={rule.rule_type}>
          <div className="requirement-heading"><strong>{rule.rule_type === "utme" ? "UTME subject combination" : rule.rule_type === "olevel" ? "O'Level requirements" : rule.rule_type.replaceAll("_", " ")}</strong><span>{rule.applicable_cycle}</span></div>
          {rule.is_provisional && <p className="check-warning">Provisional guidance: this is the latest official previous-cycle rule available. Confirm with the institution when the new session requirements are released.</p>}
          {rule.rule_type === "utme" && <UtmeSubjectCheck rule={rule} chosen={subjects} onChosenChange={onSubjectsChange} />}
          {rule.rule_type === "olevel" && <OlevelRuleCheck rule={rule} grades={olevelGrades} onGradesChange={onOlevelGradesChange} />}
          {rule.rule_type === "utme" && <>
            {typeof data.min_utme_score === "number" ? <p>Minimum UTME score: <b>{data.min_utme_score}</b></p> : <p>Minimum UTME score: <b>Not stated in this source.</b> This subject-combination check does not confirm a score threshold.</p>}
            {Array.isArray(data.required_subjects) && <p>Required subjects: <b>{(data.required_subjects as string[]).join(", ")}</b></p>}
            {Array.isArray(data.alternative_subject_groups) && <p>Accepted alternatives: <b>{(data.alternative_subject_groups as (string[] | {subjects:string[];minimum?:number})[]).map(group => Array.isArray(group) ? group.join(" / ") : `Choose ${group.minimum ?? 1} from: ${group.subjects.join(", ")}`).join("; ")}</b></p>}
          </>}
          {rule.rule_type === "utme" && Array.isArray(data.other_conditions) && data.other_conditions.length > 0 && <p>Other eligibility conditions: <b>{(data.other_conditions as string[]).join("; ")}</b></p>}
          {rule.rule_type === "olevel" && <>
            {Array.isArray(data.required_credits) && <p>Required credits: <b>{(data.required_credits as string[]).join(", ")}</b></p>}
            {Array.isArray(data.optional_credit_groups) && data.optional_credit_groups.length > 0 && <p>Additional choice requirements: <b>{(data.optional_credit_groups as {minimum:number;subjects:string[]}[]).map(group => `Choose ${group.minimum} from: ${group.subjects.join(", ")}`).join("; ")}</b></p>}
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