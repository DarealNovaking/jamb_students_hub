import { useEffect, useState } from "react";

type AdmissionUpdate = {
  id: string;
  headline: string;
  issuer: string;
  category: string;
  summary: string;
  source_url: string;
  published_at: string;
  applicable_cycle: string | null;
  deadline: string | null;
  last_checked_at: string;
  status: "current" | "updated";
};

export default function AdmissionUpdates() {
  const [items, setItems] = useState<AdmissionUpdate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/updates")
      .then(async response => {
        if (!response.ok) throw new Error("Admission updates could not be loaded.");
        return await response.json() as { data: AdmissionUpdate[] };
      })
      .then(payload => { if (active) setItems(payload.data); })
      .catch(e => { if (active) setError(e instanceof Error ? e.message : "Unable to load updates."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return <div className="updates-feed">
    <div className="updates-intro"><span className="section-kicker">OFFICIAL ADMISSION NOTICES</span><p>Updates are curated from official sources. Notices with passed deadlines are automatically hidden until they are rechecked and updated. A deadline may have been extended, so always confirm details on the original source.</p></div>
    {loading && <p className="muted">Loading latest notices…</p>}
    {error && <p className="error-message" role="alert">{error}</p>}
    {!loading && !error && items.length === 0 && <div className="empty-results"><strong>No current notices have been published yet.</strong><p>When an official announcement is checked and published, it will appear here with its source and relevant dates.</p></div>}
    {items.map(item => <article className="update-card" key={item.id}>
      <div className="update-meta"><span>{item.category}</span><span className={item.status === "updated" ? "update-status updated" : "update-status"}>{item.status === "updated" ? "Updated notice" : "Current notice"}</span></div>
      <h2>{item.headline}</h2>
      <p className="update-issuer">{item.issuer}{item.applicable_cycle ? ` · ${item.applicable_cycle}` : ""}</p>
      <p className="update-summary">{item.summary}</p>
      <div className="update-dates">
        <span>Published: {item.published_at}</span>
        {item.deadline && <span>Deadline: {item.deadline}</span>}
        <span>Last checked: {item.last_checked_at}</span>
      </div>
      <a href={item.source_url} target="_blank" rel="noreferrer">Read original notice ↗</a>
    </article>)}
  </div>;
}