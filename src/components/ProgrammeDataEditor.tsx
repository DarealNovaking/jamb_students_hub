import { useEffect, useState, type FormEvent } from "react";
import { formatLocalDate } from "../lib/local-date";

const split = (value: string) => value.split(",").map(item => item.trim()).filter(Boolean);
const today = () => formatLocalDate();
const sourceTypes = ["official_admission_notice","jamb_ibass","official_admissions_portal","prospectus","written_admissions_clarification"];
function ruleSourceOverride(title: string, url: string, publicationDate: string, sourceType: string) {
  if (!title.trim() && !url.trim()) return undefined;
  if (!title.trim() || !url.trim()) throw new Error("Complete both the rule-specific source title and URL, or leave both blank.");
  return { title: title.trim(), url: url.trim(), publication_date: publicationDate || null, source_type: sourceType };
}
const initial = () => ({
  institutionName: "", institutionType: "University", state: "", website: "",
  programmeName: "", aliases: "", faculty: "", department: "", campusVariant: "", currentlyOffered: true,
  sourceTitle: "", sourceUrl: "", sourceType: "official_admission_notice", sourceNotes: "", cycle: "", publicationDate: "", checkedAt: today(),
  utmeSourceTitle: "", utmeSourceUrl: "", utmeSourceType: "jamb_ibass", utmeSourcePublicationDate: "",
  olevelSourceTitle: "", olevelSourceUrl: "", olevelSourceType: "jamb_ibass", olevelSourcePublicationDate: "",
  aggregateSourceTitle: "", aggregateSourceUrl: "", aggregateSourceType: "official_admission_notice", aggregateSourcePublicationDate: "",
  minScore: "", utmeSubjects: "", alternativeGroups: "", otherConditions: "", olevelSubjects: "", olevelAlternativeGroups: "", minimumGrade: "C6",
  maxSittings: "2", examBodies: "WAEC, NECO, NABTEB", allowCombined: true,
  aggregateComponents: "", publish: false
});

export default function ProgrammeDataEditor() {
  const [form, setForm] = useState(initial);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [records, setRecords] = useState<{id:string;programme:string;institution:string;state:string|null;is_published:number;is_currently_offered:number}[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const change = (key: keyof ReturnType<typeof initial>, value: string | boolean) => setForm(current => ({ ...current, [key]: value }));
  const loadRecords = async () => {
    const response = await fetch("/api/admin/programmes");
    if (!response.ok) throw new Error("Unable to load programme records.");
    const payload = await response.json() as { data: typeof records };
    setRecords(payload.data);
  };
  useEffect(() => { void loadRecords().catch(e => setError(e instanceof Error ? e.message : "Unable to load programme records.")); }, []);
  const editRecord = async (id: string) => {
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(`/api/admin/programme-records/${encodeURIComponent(id)}`);
      const payload = await response.json() as { institution: Record<string, unknown>; programme: Record<string, unknown>; source: Record<string, unknown> | null; cycle: string | null; rules: Record<string, unknown>[]; error?: string };
      if (!response.ok) throw new Error(payload.error ?? "Unable to load programme record.");
      if (payload.programme.entry_mode !== "UTME") throw new Error("This editor currently supports UTME programmes only. This record was left unchanged.");
      const utme = payload.rules.find(rule => rule.rule_type === "utme")?.rule_data as Record<string, unknown> | undefined;
      const olevel = payload.rules.find(rule => rule.rule_type === "olevel")?.rule_data as Record<string, unknown> | undefined;
      const aggregate = payload.rules.find(rule => rule.rule_type === "aggregate")?.components as unknown[] | undefined;
      const source = payload.source ?? {};
      const overrideFor = (type: string, fallbackType: string) => {
        const item = payload.rules.find(rule => rule.rule_type === type)?.source as Record<string, unknown> | undefined;
        const same = !item || (item.title === source.title && item.url === source.url && item.publication_date === source.publication_date && item.source_type === source.source_type);
        return { title: same ? "" : String(item?.title ?? ""), url: same ? "" : String(item?.url ?? ""), sourceType: String(item?.source_type ?? fallbackType), publicationDate: same ? "" : String(item?.publication_date ?? "") };
      };
      const utmeSource = overrideFor("utme", "jamb_ibass");
      const olevelSource = overrideFor("olevel", "jamb_ibass");
      const aggregateSource = overrideFor("aggregate", "official_admission_notice");
      setForm({
        institutionName: String(payload.institution.name ?? ""),
        institutionType: String(payload.institution.institution_type ?? "University"),
        state: String(payload.institution.state ?? ""),
        website: String(payload.institution.official_website ?? ""),
        programmeName: String(payload.programme.name ?? ""),
        aliases: Array.isArray(payload.programme.aliases) ? (payload.programme.aliases as string[]).join(", ") : "",
        faculty: String(payload.programme.faculty ?? ""),
        department: String(payload.programme.department ?? ""),
        campusVariant: String(payload.programme.campus_variant ?? ""),
        currentlyOffered: payload.programme.is_currently_offered === 1,
        sourceTitle: String(source.title ?? ""),
        sourceUrl: String(source.url ?? ""),
        sourceType: String(source.source_type ?? "official_admission_notice"),
        sourceNotes: String(source.notes ?? ""),
        utmeSourceTitle: utmeSource.title, utmeSourceUrl: utmeSource.url, utmeSourceType: utmeSource.sourceType, utmeSourcePublicationDate: utmeSource.publicationDate,
        olevelSourceTitle: olevelSource.title, olevelSourceUrl: olevelSource.url, olevelSourceType: olevelSource.sourceType, olevelSourcePublicationDate: olevelSource.publicationDate,
        aggregateSourceTitle: aggregateSource.title, aggregateSourceUrl: aggregateSource.url, aggregateSourceType: aggregateSource.sourceType, aggregateSourcePublicationDate: aggregateSource.publicationDate,
        cycle: payload.cycle ?? "",
        publicationDate: String(source.publication_date ?? ""),
        checkedAt: String(payload.rules[0]?.checked_at ?? today()),
        minScore: utme ? String(utme.min_utme_score ?? "") : "",
        utmeSubjects: utme && Array.isArray(utme.required_subjects) ? (utme.required_subjects as string[]).join(", ") : "",
        alternativeGroups: utme && Array.isArray(utme.alternative_subject_groups) ? utme.alternative_subject_groups.map(group => {
          if (Array.isArray(group)) return `1 | ${(group as string[]).join(", ")}`;
          const option = group as { subjects?: string[]; minimum?: number };
          return `${option.minimum ?? 1} | ${(option.subjects ?? []).join(", ")}`;
        }).join("\n") : "",
        otherConditions: utme && Array.isArray(utme.other_conditions) ? (utme.other_conditions as string[]).join("\n") : "",
        olevelSubjects: olevel && Array.isArray(olevel.required_credits) ? (olevel.required_credits as string[]).join(", ") : "",
        olevelAlternativeGroups: olevel && Array.isArray(olevel.optional_credit_groups) ? olevel.optional_credit_groups.map(group => `${(group as {minimum:number}).minimum} | ${(group as {subjects:string[]}).subjects.join(", ")}`).join("\n") : "",
        minimumGrade: String(olevel?.minimum_grade ?? "C6"),
        maxSittings: String(olevel?.max_sittings ?? "2"),
        examBodies: olevel && Array.isArray(olevel.accepted_exam_bodies) ? (olevel.accepted_exam_bodies as string[]).join(", ") : "WAEC, NECO, NABTEB",
        allowCombined: olevel?.allow_combined_bodies === true,
        aggregateComponents: aggregate ? JSON.stringify(aggregate, null, 2) : "",
        publish: payload.programme.is_published === 1
      });
      setEditingId(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load programme record."); }
    finally { setBusy(false); }
  };
  const archiveRecord = async (id: string) => {
    if (!window.confirm("Archive this programme? It will disappear from public searches but its records will be retained.")) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(`/api/admin/programme-records/${encodeURIComponent(id)}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Unable to archive this programme.");
      await loadRecords(); setMessage("Programme archived."); if (editingId === id) { setEditingId(null); setForm(initial()); }
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to archive programme."); }
    finally { setBusy(false); }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const rules: Record<string, unknown>[] = [];
      if (form.minScore.trim() || form.utmeSubjects.trim() || form.alternativeGroups.trim()) {
        const required_subjects = split(form.utmeSubjects);
        if (!required_subjects.length) throw new Error("Enter the required UTME subjects. A minimum score is optional when the institution has not published one.");
        const alternative_subject_groups = form.alternativeGroups.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
          const parts = line.split("|");
          const minimumText = parts.length > 1 ? parts[0].trim() : "1";
          const subjectsText = parts.length > 1 ? parts.slice(1).join("|") : parts[0];
          const subjects = split(subjectsText);
          const minimum = Number(minimumText);
          if (!subjects.length || !Number.isInteger(minimum) || minimum < 1 || minimum > subjects.length) {
            throw new Error("Each alternative group must use the format: minimum | subject 1, subject 2, with a valid minimum.");
          }
          return { subjects, minimum };
        });
        const source = ruleSourceOverride(form.utmeSourceTitle, form.utmeSourceUrl, form.utmeSourcePublicationDate, form.utmeSourceType);
        rules.push({ rule_type: "utme", rule_data: { ...(form.minScore.trim() ? { min_utme_score: Number(form.minScore) } : {}), required_subjects, alternative_subject_groups, other_conditions: form.otherConditions.split(/\r?\n/).map(item => item.trim()).filter(Boolean) }, ...(source ? { source } : {}) });
      }
      if (form.olevelSubjects.trim() || form.olevelAlternativeGroups.trim()) {
        const required_credits = split(form.olevelSubjects);
        if (!required_credits.length) throw new Error("Add at least one fixed required O'Level credit before adding optional subject groups.");
        const optional_credit_groups = form.olevelAlternativeGroups.split(/\r?\n/).map(line => line.trim()).filter(Boolean).map(line => {
          const parts = line.split("|");
          const minimum = Number(parts[0]?.trim());
          const subjects = split(parts.slice(1).join("|"));
          if (parts.length < 2 || !Number.isInteger(minimum) || minimum < 1 || minimum > subjects.length || !subjects.length) throw new Error("Each O'Level choice group must use: minimum | subject 1, subject 2, with a valid minimum.");
          return { minimum, subjects };
        });
        const source = ruleSourceOverride(form.olevelSourceTitle, form.olevelSourceUrl, form.olevelSourcePublicationDate, form.olevelSourceType);
        rules.push({ rule_type: "olevel", rule_data: { required_credits, optional_credit_groups, minimum_grade: form.minimumGrade, max_sittings: Number(form.maxSittings), accepted_exam_bodies: split(form.examBodies), allow_combined_bodies: form.allowCombined }, ...(source ? { source } : {}) });
      }
      if (form.aggregateComponents.trim()) {
        let components: unknown;
        try { components = JSON.parse(form.aggregateComponents); } catch { throw new Error("Aggregate components must be valid JSON."); }
        if (!Array.isArray(components)) throw new Error("Aggregate components must be a JSON array.");
        const source = ruleSourceOverride(form.aggregateSourceTitle, form.aggregateSourceUrl, form.aggregateSourcePublicationDate, form.aggregateSourceType);
        rules.push({ rule_type: "aggregate", rule_data: { method: "weighted_components" }, components, ...(source ? { source } : {}) });
      }
      if (!rules.length) throw new Error("Add at least one UTME, O'Level or aggregate rule.");
      if (form.minScore.trim() && (!Number.isInteger(Number(form.minScore)) || Number(form.minScore) < 0 || Number(form.minScore) > 400)) throw new Error("Minimum UTME score must be between 0 and 400.");
      const response = await fetch(editingId ? `/api/admin/programme-records/${encodeURIComponent(editingId)}` : "/api/admin/programme-records", {
        method: editingId ? "PUT" : "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({
          institution: { name: form.institutionName, institution_type: form.institutionType, state: form.state, official_website: form.website || null },
          programme: { name: form.programmeName, aliases: split(form.aliases), faculty: form.faculty, department: form.department, campus_variant: form.campusVariant || null, is_currently_offered: form.currentlyOffered, entry_mode: "UTME" },
          source: { title: form.sourceTitle, url: form.sourceUrl, applicable_cycle: form.cycle, checked_at: form.checkedAt, publication_date: form.publicationDate || null, source_type: form.sourceType, notes: form.sourceNotes },
          rules, publish: form.publish
        })
      });
      const payload = await response.json() as { error?: string; programmeId?: string };
      if (!response.ok) throw new Error(payload.error ?? "Unable to save this programme record.");
      await loadRecords();
      setMessage(form.publish ? "Programme and verified rules saved and published." : "Programme and verified rules saved as drafts. Publish only after checking the source and details.");
      setForm(initial()); setEditingId(null);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save this programme record."); }
    finally { setBusy(false); }
  };

  return <div className="programme-editor-wrap"><form className="form-panel programme-data-editor" onSubmit={save}>
    <div className="admin-form-title"><h3>{editingId ? "Edit institution and programme data" : "Add institution and programme data"}</h3>{editingId && <button type="button" className="text-btn" onClick={() => { setEditingId(null); setForm(initial()); }}>Cancel edit</button>}</div>
    <p className="muted">Enter details from an official admission source. The system records you as the verifier; publication is a separate choice.</p>
    <p className="muted">Use the shared source as a default. Add a rule-specific source only when that rule comes from a different official document.</p>
    <div className="admin-fields-two">
      <label>Institution name<input required value={form.institutionName} onChange={e => change("institutionName",e.target.value)} /></label>
      <label>Institution type<select value={form.institutionType} onChange={e => change("institutionType",e.target.value)}><option>University</option><option>Polytechnic</option><option>College of Education</option><option>Other</option></select></label>
    </div>
    <div className="admin-fields-two">
      <label>State<input value={form.state} onChange={e => change("state",e.target.value)} /></label>
      <label>Official website<input type="url" value={form.website} onChange={e => change("website",e.target.value)} placeholder="https://" /></label>
    </div>
    <div className="admin-fields-two">
      <label>Programme / course name<input required value={form.programmeName} onChange={e => change("programmeName",e.target.value)} /></label>
      <label>Course aliases <span className="muted">Comma-separated</span><input value={form.aliases} onChange={e => change("aliases",e.target.value)} /></label>
    </div>
    <div className="admin-fields-two">
      <label>Faculty<input value={form.faculty} onChange={e => change("faculty",e.target.value)} /></label>
      <label>Department<input value={form.department} onChange={e => change("department",e.target.value)} /></label>
      <label>Campus / programme variant <span className="muted">Only if admission rules differ</span><input value={form.campusVariant} onChange={e => change("campusVariant",e.target.value)} /></label>
    </div>
    <div className="admin-fields-two">
      <label>Official source title<input required value={form.sourceTitle} onChange={e => change("sourceTitle",e.target.value)} /></label>
      <label>Official source URL<input required type="url" value={form.sourceUrl} onChange={e => change("sourceUrl",e.target.value)} placeholder="https://" /></label>
      <label>Source type<select value={form.sourceType} onChange={e => change("sourceType",e.target.value)}>{sourceTypes.map(type => <option key={type} value={type}>{type.replaceAll("_"," ")}</option>)}</select></label>
      <label className="full-width">Source notes / caveats <span className="muted">Optional — record contradictions, scope limits or interpretation details</span><textarea rows={3} value={form.sourceNotes} onChange={e => change("sourceNotes",e.target.value)} placeholder="Example: The source contains conflicting sitting-policy wording; keep unpublished until reconciled." /></label>
    </div>
    <div className="admin-fields-two">
      <label>Applicable cycle<input required value={form.cycle} onChange={e => change("cycle",e.target.value)} /></label>
      <label>Publication date <span className="muted">Optional — date on the official source</span><input type="date" value={form.publicationDate} onChange={e => change("publicationDate",e.target.value)} /></label>
      <label>Last checked <span className="muted">Applies to all rules saved here</span><input required type="date" value={form.checkedAt} onChange={e => change("checkedAt",e.target.value)} /></label>
    </div>
    <div className="data-rule-section">
      <h4>UTME requirements <span className="muted">Optional</span></h4>
      <div className="admin-fields-two">
        <label>Minimum UTME score <span className="muted">Optional if not published</span><input type="number" min="0" max="400" value={form.minScore} onChange={e => change("minScore",e.target.value)} placeholder="e.g. 180" /></label>
        <label>Required subjects <span className="muted">Comma-separated</span><input value={form.utmeSubjects} onChange={e => change("utmeSubjects",e.target.value)} placeholder="English Language, Physics, Chemistry, Biology" /></label>
        <label>Alternative subject groups <span className="muted">Optional — one group per line</span><textarea rows={3} value={form.alternativeGroups} onChange={e => change("alternativeGroups",e.target.value)} placeholder={"1 | Government, History, Economics\n2 | Biology, Chemistry, Physics"} /></label>
        <label>Other eligibility conditions <span className="muted">Optional — one condition per line</span><textarea rows={3} value={form.otherConditions} onChange={e => change("otherConditions",e.target.value)} placeholder={"Institution must be first choice\nOLevel results must be uploaded to JAMB CAPS"} /></label>
        <p className="muted">Use of English is compulsory in every UTME combination. Include English Language in the required subjects. Format: minimum number to choose, then a vertical bar, then the accepted subjects. Use a separate line for each independent group.</p>
      <div className="admin-fields-two">
        <label>UTME source title <span className="muted">Optional override</span><input value={form.utmeSourceTitle} onChange={e => change("utmeSourceTitle",e.target.value)} /></label>
        <label>UTME source URL <span className="muted">Optional override</span><input type="url" value={form.utmeSourceUrl} onChange={e => change("utmeSourceUrl",e.target.value)} placeholder="https://" /></label>
        <label>UTME source type<select value={form.utmeSourceType} onChange={e => change("utmeSourceType",e.target.value)}>{sourceTypes.map(type => <option key={type} value={type}>{type.replaceAll("_"," ")}</option>)}</select></label>
        <label>UTME source publication date<input type="date" value={form.utmeSourcePublicationDate} onChange={e => change("utmeSourcePublicationDate",e.target.value)} /></label>
      </div>
      </div>
    </div>
    <div className="data-rule-section">
      <h4>O'Level requirements <span className="muted">Optional</span></h4><p className="muted">Supports fixed required credits and explicit choice groups (C6 or better). Rules involving passes, special combinations or unclear option counts must stay unpublished.</p>
      <label>Required credits <span className="muted">Comma-separated</span><input value={form.olevelSubjects} onChange={e => change("olevelSubjects",e.target.value)} placeholder="English Language, Mathematics, Physics" /></label>
      <label>Optional credit groups <span className="muted">One group per line: minimum | accepted subjects</span><textarea rows={3} value={form.olevelAlternativeGroups} onChange={e => change("olevelAlternativeGroups",e.target.value)} placeholder={"2 | Chemistry, Biology, Agricultural Science, Geography"} /></label>
      <div className="admin-fields-two">
        <label>Minimum grade<select value={form.minimumGrade} onChange={e => change("minimumGrade",e.target.value)}>{["A1","B2","B3","C4","C5","C6"].map(g => <option key={g}>{g}</option>)}</select></label>
        <label>Maximum sittings<select value={form.maxSittings} onChange={e => change("maxSittings",e.target.value)}><option value="1">1</option><option value="2">2</option></select></label>
      </div>
      <label>Accepted exam bodies <span className="muted">Comma-separated</span><input value={form.examBodies} onChange={e => change("examBodies",e.target.value)} /></label>
      <label className="publish-toggle"><input type="checkbox" checked={form.allowCombined} onChange={e => change("allowCombined",e.target.checked)} /> Combining examination bodies is allowed</label>
      <div className="admin-fields-two">
        <label>O'Level source title <span className="muted">Optional override</span><input value={form.olevelSourceTitle} onChange={e => change("olevelSourceTitle",e.target.value)} /></label>
        <label>O'Level source URL <span className="muted">Optional override</span><input type="url" value={form.olevelSourceUrl} onChange={e => change("olevelSourceUrl",e.target.value)} placeholder="https://" /></label>
        <label>O'Level source type<select value={form.olevelSourceType} onChange={e => change("olevelSourceType",e.target.value)}>{sourceTypes.map(type => <option key={type} value={type}>{type.replaceAll("_"," ")}</option>)}</select></label>
        <label>O'Level source publication date<input type="date" value={form.olevelSourcePublicationDate} onChange={e => change("olevelSourcePublicationDate",e.target.value)} /></label>
      </div>
    </div>
    <div className="data-rule-section">
      <h4>Aggregate formula <span className="muted">Optional — advanced</span></h4>
      <label>Formula components JSON<textarea rows={7} value={form.aggregateComponents} onChange={e => change("aggregateComponents",e.target.value)} placeholder={'[\n  {"key":"utme","label":"UTME","weight":70,"configuration":{"kind":"utme_normalized","max_score":400}},\n  {"key":"olevel","label":"O\'Level","weight":30,"configuration":{"kind":"olevel_grade_points","subject_keys":["English Language","Mathematics","Physics","Chemistry","Biology"],"grade_points":{"A1":8,"B2":7,"B3":6,"C4":5,"C5":4,"C6":3},"max_points":40}}\n]'} /></label>
      <div className="admin-fields-two">
        <label>Aggregate source title <span className="muted">Optional override</span><input value={form.aggregateSourceTitle} onChange={e => change("aggregateSourceTitle",e.target.value)} /></label>
        <label>Aggregate source URL <span className="muted">Optional override</span><input type="url" value={form.aggregateSourceUrl} onChange={e => change("aggregateSourceUrl",e.target.value)} placeholder="https://" /></label>
        <label>Aggregate source type<select value={form.aggregateSourceType} onChange={e => change("aggregateSourceType",e.target.value)}>{sourceTypes.map(type => <option key={type} value={type}>{type.replaceAll("_"," ")}</option>)}</select></label>
        <label>Aggregate source publication date<input type="date" value={form.aggregateSourcePublicationDate} onChange={e => change("aggregateSourcePublicationDate",e.target.value)} /></label>
      </div>
      <p className="muted">Weights must total 100%. Only supported, source-confirmed formula methods can be published.</p>
    </div>
    <label className="publish-toggle"><input type="checkbox" checked={form.currentlyOffered} onChange={e => change("currentlyOffered",e.target.checked)} /> Programme is currently offered</label>
    <label className="publish-toggle"><input type="checkbox" checked={form.publish} onChange={e => change("publish",e.target.checked)} /> Publish these records immediately after saving</label>
    <button className="primary-btn" disabled={busy}>{busy ? "Saving records…" : editingId ? "Save programme changes" : "Save programme data"} <span>→</span></button>
    {message && <p className="check-pass">{message}</p>}
    {error && <p className="error-message" role="alert">{error}</p>}
  </form><section className="programme-record-list"><div className="admin-form-title"><h3>Existing programme records</h3><span>{records.length} records</span></div>{records.map(record => <article className="admin-notice" key={record.id}><div><strong>{record.programme}</strong><small>{record.institution}{record.state ? `, ${record.state}` : ""} · {record.is_published ? "Published" : "Draft"} · {record.is_currently_offered ? "Currently offered" : "Archived / not offered"}</small></div><div className="admin-notice-actions"><button type="button" disabled={busy} onClick={() => void editRecord(record.id)}>Edit</button><button type="button" disabled={busy} onClick={() => void archiveRecord(record.id)}>Archive</button></div></article>)}</section></div>;
}