import { useEffect, useState, type FormEvent } from "react";
import ProgrammeDataEditor from "./ProgrammeDataEditor";
import { formatLocalDate } from "../lib/local-date";

type Notice = {
  id: string; headline: string; issuer: string; category: string; summary: string;
  source_url: string; published_at: string; applicable_cycle: string | null;
  deadline: string | null; last_checked_at: string; status: "current" | "updated" | "expired" | "withdrawn";
  is_published: number;
};
type Draft = Omit<Notice, "id" | "is_published"> & { is_published: boolean };
const emptyDraft = (): Draft => ({
  headline: "", issuer: "", category: "Admission screening", summary: "", source_url: "",
  published_at: formatLocalDate(), applicable_cycle: "",
  deadline: "", last_checked_at: formatLocalDate(), status: "current", is_published: false
});
async function apiError(response: Response): Promise<string> {
  try { const payload = await response.json() as { error?: string }; return payload.error ?? "The request could not be completed."; }
  catch { return "The request could not be completed."; }
}

export default function AdminDashboard() {
  const [email, setEmail] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    const response = await fetch("/api/admin/updates");
    if (!response.ok) throw new Error(await apiError(response));
    const payload = await response.json() as { data: Notice[] };
    setNotices(payload.data);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/me").then(async response => {
      if (!response.ok) throw new Error(await apiError(response));
      return await response.json() as { email: string };
    }).then(async user => {
      if (!active) return;
      setEmail(user.email); setAuthorized(true);
      const response = await fetch("/api/admin/updates");
      if (!response.ok) throw new Error(await apiError(response));
      const payload = await response.json() as { data: Notice[] };
      if (active) setNotices(payload.data);
    }).catch(e => { if (active) setError(e instanceof Error ? e.message : "Administrator access is unavailable."); })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, []);

  const reset = () => { setDraft(emptyDraft()); setEditingId(null); setMessage(""); setError(""); };
  const edit = (notice: Notice) => {
    setEditingId(notice.id);
    setDraft({ headline: notice.headline, issuer: notice.issuer, category: notice.category, summary: notice.summary, source_url: notice.source_url, published_at: notice.published_at, applicable_cycle: notice.applicable_cycle ?? "", deadline: notice.deadline ?? "", last_checked_at: notice.last_checked_at, status: notice.status, is_published: notice.is_published === 1 });
    setMessage(""); setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const save = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(editingId ? `/api/admin/updates/${encodeURIComponent(editingId)}` : "/api/admin/updates", {
        method: editingId ? "PUT" : "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(draft)
      });
      if (!response.ok) throw new Error(await apiError(response));
      await load(); reset(); setMessage(editingId ? "Notice updated." : "Notice saved.");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save this notice."); }
    finally { setBusy(false); }
  };
  const archive = async (notice: Notice) => {
    if (!window.confirm("Archive this notice? It will no longer appear in the public updates feed.")) return;
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(`/api/admin/updates/${encodeURIComponent(notice.id)}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await apiError(response));
      await load(); if (editingId === notice.id) reset(); setMessage("Notice archived.");
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to archive this notice."); }
    finally { setBusy(false); }
  };

  if (checking) return <div className="admin-shell"><p className="muted">Checking administrator access…</p></div>;
  if (!authorized) return <div className="admin-shell"><span className="section-kicker">PRIVATE ADMIN AREA</span><h2>Administrator access required</h2><p>{error || "This area is restricted to authorised administrators."}</p><p className="muted">If you are an authorised administrator, sign in through the configured Cloudflare Access policy.</p></div>;

  return <div className="admin-shell">
    <div className="admin-heading"><div><span className="section-kicker">PRIVATE ADMIN AREA</span><h2>Welcome back</h2><p>Signed in as {email}</p></div><span className="admin-lock">Protected</span></div>
    <ProgrammeDataEditor />
    <div className="admin-grid">
      <form className="form-panel admin-form" onSubmit={save}>
        <div className="admin-form-title"><h3>{editingId ? "Edit admission notice" : "Add admission notice"}</h3>{editingId && <button type="button" className="text-btn" onClick={reset}>Cancel edit</button>}</div>
        <label>Headline<input required maxLength={250} value={draft.headline} onChange={e => setDraft({...draft,headline:e.target.value})} /></label>
        <label>Issuer / institution<input required maxLength={180} value={draft.issuer} onChange={e => setDraft({...draft,issuer:e.target.value})} placeholder="e.g. Federal University of Health Sciences" /></label>
        <label>Category<select value={draft.category} onChange={e => setDraft({...draft,category:e.target.value})}>{["JAMB announcement","Admission screening","Post-UTME registration","Admission list","Deadline","Important notice"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label>Summary<textarea required maxLength={4000} rows={4} value={draft.summary} onChange={e => setDraft({...draft,summary:e.target.value})} /></label>
        <label>Original official source URL<input required type="url" value={draft.source_url} onChange={e => setDraft({...draft,source_url:e.target.value})} placeholder="https://" /></label>
        <div className="admin-fields-two"><label>Publication date<input required type="date" value={draft.published_at} onChange={e => setDraft({...draft,published_at:e.target.value})} /></label><label>Applicable cycle<input value={draft.applicable_cycle ?? ""} onChange={e => setDraft({...draft,applicable_cycle:e.target.value})} placeholder="2026/2027" /></label></div>
        <div className="admin-fields-two"><label>Deadline / key date<input type="date" value={draft.deadline ?? ""} onChange={e => setDraft({...draft,deadline:e.target.value})} /></label><label>Last checked<input required type="date" value={draft.last_checked_at} onChange={e => setDraft({...draft,last_checked_at:e.target.value})} /></label></div>
        <label>Notice status<select value={draft.status} onChange={e => setDraft({...draft,status:e.target.value as Draft["status"]})}><option value="current">Current</option><option value="updated">Updated</option><option value="expired">Expired</option><option value="withdrawn">Withdrawn</option></select></label>
        <label className="publish-toggle"><input type="checkbox" checked={draft.is_published} onChange={e => setDraft({...draft,is_published:e.target.checked})} /> Publish this notice on the public website</label>
        <button className="primary-btn" disabled={busy}>{busy ? "Saving…" : editingId ? "Save changes" : "Add notice"} <span>→</span></button>
        {message && <p className="check-pass">{message}</p>}
        {error && <p className="error-message" role="alert">{error}</p>}
      </form>
      <section className="admin-notices">
        <div className="admin-form-title"><h3>Admission notices</h3><span>{notices.length} records</span></div>
        {notices.length === 0 && <p className="muted">No notices have been added yet.</p>}
        {notices.map(notice => <article className="admin-notice" key={notice.id}>
          <div><strong>{notice.headline}</strong><small>{notice.issuer} · {notice.status} · {notice.is_published ? "Published" : "Draft"}</small></div>
          <div className="admin-notice-actions"><button type="button" onClick={() => edit(notice)}>Edit</button><button type="button" onClick={() => void archive(notice)} disabled={busy}>Archive</button></div>
        </article>)}
      </section>
    </div>
  </div>;
}