import { useEffect, useState } from "react";
import { findProgrammes, type ProgrammeOption } from "../lib/requirements";
import { calculatePublishedAggregate, getAggregateFormula, type AggregateCalculationResponse, type PublishedAggregateFormula } from "../lib/aggregate-api";

export default function AggregateCalculator({ initialProgramme, onProgrammeChange, utmeScore, onUtmeScoreChange, postUtmeScore, onPostUtmeScoreChange, olevelGrades, onOlevelGradesChange }: { initialProgramme: ProgrammeOption | null; onProgrammeChange: (programme: ProgrammeOption | null) => void; utmeScore: string; onUtmeScoreChange: (value: string) => void; postUtmeScore: string; onPostUtmeScoreChange: (value: string) => void; olevelGrades: Record<string,string>; onOlevelGradesChange: (value: Record<string,string>) => void }) {
  const [query, setQuery] = useState("");
  const [programmes, setProgrammes] = useState<ProgrammeOption[]>([]);
  const [selected, setSelected] = useState<ProgrammeOption | null>(null);
  const [formula, setFormula] = useState<PublishedAggregateFormula | null>(null);
  const [result, setResult] = useState<AggregateCalculationResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (!initialProgramme || selected?.id === initialProgramme.id) return;
    setSelected(initialProgramme); setFormula(null); setResult(null); setError(""); setLoading(true);
    getAggregateFormula(initialProgramme.id).then(setFormula).catch(e => setError(e instanceof Error ? e.message : "A verified formula is not available.")).finally(() => setLoading(false));
  }, [initialProgramme, selected?.id]);

  const search = async () => {
    setLoading(true); setError(""); setSearched(true); setProgrammes([]); setSelected(null); onProgrammeChange(null); setFormula(null); setResult(null);
    try { setProgrammes(await findProgrammes(query)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to search programmes."); }
    finally { setLoading(false); }
  };

  const choose = async (programme: ProgrammeOption) => {
    setSelected(programme); onProgrammeChange(programme); setFormula(null); setResult(null); setError(""); setLoading(true);
    try { setFormula(await getAggregateFormula(programme.id)); }
    catch (e) { setError(e instanceof Error ? e.message : "A verified formula is not available."); }
    finally { setLoading(false); }
  };

  const calculate = async () => {
    if (!selected || !formula) return;
    setLoading(true); setError(""); setResult(null);
    const input: { utmeScore?: number; postUtmeScore?: number; olevelGrades?: Record<string, string> } = {};
    if (formula.components.some(c => c.kind === "utme_normalized")) input.utmeScore = Number(utmeScore);
    if (formula.components.some(c => c.kind === "post_utme_normalized")) input.postUtmeScore = Number(postUtmeScore);
    if (formula.components.some(c => c.kind === "olevel_grade_points")) input.olevelGrades = olevelGrades;
    try { setResult(await calculatePublishedAggregate(selected.id, input)); }
    catch (e) { setError(e instanceof Error ? e.message : "Unable to calculate this aggregate."); }
    finally { setLoading(false); }
  };

  return <div className="aggregate-layout">
    <div className="form-panel">
      <p className="panel-lead">Select an institution and programme. The calculator uses the latest published, verified formula available for that programme. If the new session formula is not yet published, the previous official formula is shown as provisional.</p>
      <label>Course or institution<input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter") void search(); }} placeholder="e.g. Biochemistry or FUHSI" maxLength={100} /></label>
      <button className="primary-btn" onClick={() => void search()} disabled={loading}>{loading ? "Loading…" : "Find programmes"} <span>→</span></button>
      {programmes.map(item => <button key={item.id} className={selected?.id === item.id ? "programme-option active" : "programme-option"} onClick={() => void choose(item)}><strong>{item.programme}</strong><span>{item.institution}{item.state ? `, ${item.state}` : ""}</span></button>)}
      {searched && !loading && !error && programmes.length === 0 && <p className="muted">No published programmes matched that search yet. Try another course or institution.</p>}
      {selected && <div className="selected-programme"><span className="section-kicker">SELECTED PROGRAMME</span><strong>{selected.programme}</strong><span>{selected.institution}</span></div>}
      {error && <p className="error-message" role="alert">{error}</p>}
    </div>
    {formula && <div className="form-panel aggregate-inputs">
      <span className="section-kicker">{formula.isProvisional ? "PROVISIONAL PREVIOUS-CYCLE FORMULA" : "VERIFIED FORMULA"} / {formula.applicableCycle}</span>{formula.isProvisional && <p className="check-warning">This formula belongs to an earlier admission session. Your result is an estimate based on that session and may change when the institution publishes its new formula.</p>}
      <h2>Enter your scores</h2>
      <p className="muted">Only the inputs required by this institution's formula are requested.</p>
      {formula.components.map(component => <div className="formula-input-group" key={component.key}>
        <label>{component.label} <span className="muted">{component.weight}%</span></label>
        {component.kind === "utme_normalized" && <input type="number" min="0" max={component.max_score} value={utmeScore} onChange={e => onUtmeScoreChange(e.target.value)} placeholder={`Score out of ${component.max_score}`} />}
        {component.kind === "post_utme_normalized" && <input type="number" min="0" max={component.max_score} value={postUtmeScore} onChange={e => onPostUtmeScoreChange(e.target.value)} placeholder={`Score out of ${component.max_score}`} />}
        {component.kind === "olevel_grade_points" && component.subject_keys.map(subject => <div className="grade-row" key={subject}><span>{subject}</span><select value={olevelGrades[subject] ?? ""} onChange={e => onOlevelGradesChange({ ...olevelGrades, [subject]: e.target.value })}><option value="">Select grade</option>{Object.keys(component.grade_points).map(grade => <option key={grade} value={grade}>{grade}</option>)}</select></div>)}
      </div>)}
      <button className="primary-btn" onClick={() => void calculate()} disabled={loading}>{loading ? "Calculating…" : "Calculate my aggregate"} <span>→</span></button>
      <p className="source-note">Source: <a href={formula.sourceUrl} target="_blank" rel="noreferrer">{formula.sourceTitle} ↗</a><br/>Last checked: {formula.sourceCheckedAt}</p>
    </div>}
    {result && <div className="aggregate-result">
      <span className="section-kicker">{result.formula.isProvisional ? "PROVISIONAL SCREENING ESTIMATE" : "YOUR SCREENING AGGREGATE"}</span>
      <strong className="aggregate-total">{result.data.displayTotal}<small> / 100</small></strong>
      {result.data.breakdown.map(item => <div className="breakdown-row" key={item.key}><span>{item.label} ({item.weight}%)</span><b>{item.weightedScore.toFixed(2)}</b></div>)}
      <div className="breakdown-row total-row"><span>Total aggregate</span><b>{result.data.displayTotal}</b></div>
      <p>{result.disclaimer}</p>
    </div>}
  </div>;
}