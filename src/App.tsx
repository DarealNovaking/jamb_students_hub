import { useEffect, useState } from "react";
import { searchAdmissionOptions, type FinderResponse } from "./lib/admissions";
import type { ProgrammeOption } from "./lib/requirements";
import { normalizeUtmeSubject } from "./lib/utme-subjects";
import RequirementsChecker from "./components/RequirementsChecker";
import AggregateCalculator from "./components/AggregateCalculator";
import AdmissionUpdates from "./components/AdmissionUpdates";
import AdminDashboard from "./components/AdminDashboard";

type Section = "home" | "finder" | "aggregate" | "requirements" | "updates" | "admin";

const sections: { id: Section; number: string; title: string; description: string; action: string }[] = [
  { id: "finder", number: "01", title: "Admission Finder", description: "Explore courses and institutions that fit your UTME score and subject combination.", action: "Find your options" },
  { id: "aggregate", number: "02", title: "Aggregate Calculator", description: "Understand your actual aggregate using an institution's verified admission formula.", action: "Calculate aggregate" },
  { id: "requirements", number: "03", title: "Requirements Checker", description: "Check UTME subject combinations and O'Level requirements independently.", action: "Check requirements" },
  { id: "updates", number: "04", title: "Admission Updates", description: "Keep up with important announcements and deadlines from official sources.", action: "See latest updates" }
];

export default function App() {
  const [active, setActive] = useState<Section>(() => {
    const url = new URL(window.location.href);
    if (url.pathname === "/admin") return "admin";
    const section = url.searchParams.get("section");
    return sections.some(item => item.id === section) ? section as Section : "home";
  });
  const [score, setScore] = useState("");
  const [subjects, setSubjects] = useState<string[]>(["Use of English"]);
  const [olevelGrades, setOlevelGrades] = useState<Record<string,string>>({});
  const [postUtmeScore, setPostUtmeScore] = useState("");
  const [selectedProgramme, setSelectedProgramme] = useState<ProgrammeOption | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [course, setCourse] = useState("");
  const [updatesUnlocked, setUpdatesUnlocked] = useState(false);
  const [finderResult, setFinderResult] = useState<FinderResponse | null>(null);
  const [finderError, setFinderError] = useState("");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const url = new URL(window.location.href);
      if (url.pathname === "/admin") {
        setActive("admin");
      } else {
        const section = url.searchParams.get("section");
        setActive(sections.some(item => item.id === section) ? section as Section : "home");
      }
      setMobileMenu(false);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const go = (section: Section) => {
    setActive(section);
    const path = section === "admin" ? "/admin" : section === "home" ? "/" : `/?section=${section}`;
    window.history.pushState({ section }, "", path);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const runFinder = async () => {
    setFinderError("");
    setFinderResult(null);
    setSearching(true);
    try {
      const result = await searchAdmissionOptions({ score: Number(score), subjects, course });
      setFinderResult(result);
    } catch (error) {
      setFinderError(error instanceof Error ? error.message : "Unable to search right now.");
    } finally {
      setSearching(false);
    }
  };

  const toggleSubject = (subject: string) => {
    setSubjects(current => normalizeUtmeSubject(subject) === "englishlanguage"
      ? current.includes("Use of English") ? current : ["Use of English", ...current].slice(0, 4)
      : current.includes(subject)
        ? current.filter(item => normalizeUtmeSubject(item) !== "englishlanguage" && item !== subject)
        : current.length < 4 ? [...current, subject] : current);
  };

  return <div className="site-shell">
    <header className="topbar">
      <button className="brand" onClick={() => go("home")} aria-label="JAMB Match Hub home">
        <span className="brand-mark">JM</span>
        <span>JAMB <b>Match Hub</b><small>YOUR ADMISSION COMPASS</small></span>
      </button>
      <button className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-expanded={mobileMenu} aria-label="Toggle navigation">☰</button>
      <nav className={mobileMenu ? "nav open" : "nav"} aria-label="Main navigation">
        <button className={active === "home" ? "nav-link selected" : "nav-link"} onClick={() => go("home")}>Home</button>
        {sections.map(item => <button key={item.id} className={active === item.id ? "nav-link selected" : "nav-link"} onClick={() => go(item.id)}>{item.title}</button>)}
      </nav>
      <a className="whatsapp-link" href="https://whatsapp.com/channel/0029VbCW3b1Gk1FtAtO7Qv1N" target="_blank" rel="noreferrer">Join our WhatsApp ↗</a>
    </header>

    <main>
      {active === "home" ? <>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> ADMISSION GUIDANCE, MADE CLEAR</div>
            <h1>Your next move<br /><em>starts with clarity.</em></h1>
            <p>Find courses that fit. Check what you need. Understand your admission aggregate. Make informed decisions without the guesswork.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => go("finder")}>Find my options <span>→</span></button>
              <button className="text-btn" onClick={() => go("requirements")}>Check requirements</button>
            </div>
            <div className="hero-note"><span>✓</span> No account. No registration. Just useful guidance.</div>
          </div>
          <div className="hero-art" aria-label="Admission journey illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="orbit-dot dot-one"></div><div className="orbit-dot dot-two"></div>
            <div className="hero-card card-score"><small>YOUR UTME SCORE</small><strong>?</strong><span>Start with what you have</span></div>
            <div className="hero-card card-match"><div className="match-icon">✦</div><div><small>YOUR NEXT STEP</small><strong>Find your match</strong></div></div>
            <div className="hero-center"><span>JM</span><small>MAKE IT<br/>COUNT</small></div>
            <div className="floating-tag">Less guesswork. More direction.</div>
          </div>
        </section>
        <section className="intro-row"><div><span className="section-kicker">THE TOOLS</span><h2>Everything you need.<br/><em>Nothing you don't.</em></h2></div><p>Four focused tools. One shared source of information. Built to help you move from uncertainty to a clearer admission plan.</p></section>
        <section className="tool-grid">{sections.map(item => <button className="tool-card" key={item.id} onClick={() => go(item.id)}><span className="tool-number">{item.number}</span><span className="tool-arrow">↗</span><h3>{item.title}</h3><p>{item.description}</p><span className="tool-action">{item.action} <b>→</b></span></button>)}</section>
      </> : active === "admin" ? <section className="workspace"><AdminDashboard /></section> : <section className="workspace">
        <button className="back-link" onClick={() => go("home")}>← Back home</button>
        <span className="section-kicker">JAMB MATCH HUB / {sections.find(item => item.id === active)?.number}</span>
        <h1>{sections.find(item => item.id === active)?.title}</h1>
        {active === "finder" && <div className="finder-layout">
          <div className="form-panel">
            <p className="panel-lead">Find institutions and courses that match your UTME score and subject combination. You can search with or without a preferred course.</p>
            <label>Preferred course <span className="muted">Optional</span><input value={course} onChange={e => setCourse(e.target.value)} placeholder="e.g. Biochemistry" maxLength={100} /></label>
            <label>JAMB score<input inputMode="numeric" type="number" min="0" max="400" value={score} onChange={e => setScore(e.target.value)} placeholder="e.g. 245" /></label>
            <label>UTME subjects <span className="muted">Choose four, including compulsory Use of English ({subjects.length}/4)</span></label>
            <div className="subject-grid">{["Use of English","Agriculture","Arabic","Art","Biology","Chemistry","Christian Religious Studies","Commerce","Economics","French","Geography","Government","Hausa Language","History","Home Economics","Igbo Language","Islamic Religious Studies","Literature in English","Mathematics","Music","Physics","Principles of Accounts","Yoruba Language"].map(s => <button type="button" key={s} className={subjects.includes(s) ? "subject selected" : "subject"} aria-pressed={subjects.includes(s)} onClick={() => toggleSubject(s)}>{subjects.includes(s) ? "✓ " : "+ "}{s}{normalizeUtmeSubject(s) === "englishlanguage" ? " · compulsory" : ""}</button>)}</div>
            <button className="primary-btn" onClick={() => void runFinder()} disabled={!score || Number(score) < 0 || Number(score) > 400 || subjects.length !== 4 || searching}>{searching ? "Searching verified records…" : "Find matching options"} <span>→</span></button>
            <p className="muted small">Your score and subjects are used only for this search. They are not saved to your account or database.</p>
            {finderError && <p className="error-message" role="alert">{finderError}</p>}
          </div>
          {finderResult && <div className="finder-results" aria-live="polite">
            <div className="results-heading"><span className="section-kicker">YOUR SEARCH</span><strong>{finderResult.count} matching {finderResult.count === 1 ? "option" : "options"}</strong></div>
            <p className="results-message">{finderResult.message}</p>
            {finderResult.data.map(match => <article className="match-result" key={match.programmeId}>
              <span className="result-cycle">{match.isProvisional ? `${match.applicableCycle} · provisional previous-cycle rules` : `${match.applicableCycle} verified rules`}</span>
              <h3>{match.programme}</h3><p>{match.institution}{match.state ? `, ${match.state}` : ""}</p>
              <small>Published minimum UTME score: {match.minimumUtmeScore}</small>
              <div className="match-actions"><button type="button" onClick={() => { setSelectedProgramme({id:match.programmeId,programme:match.programme,institution:match.institution,state:match.state}); go("requirements"); }}>Check requirements</button><button type="button" onClick={() => { setSelectedProgramme({id:match.programmeId,programme:match.programme,institution:match.institution,state:match.state}); go("aggregate"); }}>Calculate aggregate</button></div>
              {match.officialWebsite && <a href={match.officialWebsite} target="_blank" rel="noreferrer">Official institution website ↗</a>}
            </article>)}
            {finderResult.count === 0 && <div className="empty-results"><strong>No verified match found yet.</strong><p>Our catalogue is being populated. This result is not a rejection and does not mean you have no admission options.</p></div>}
            <p className="muted small">A match only confirms the published UTME score and subject rules in our catalogue. It is not an admission offer or guarantee.</p>
          </div>}
        </div>}
        {active === "aggregate" && <AggregateCalculator initialProgramme={selectedProgramme} onProgrammeChange={setSelectedProgramme} utmeScore={score} onUtmeScoreChange={setScore} postUtmeScore={postUtmeScore} onPostUtmeScoreChange={setPostUtmeScore} olevelGrades={olevelGrades} onOlevelGradesChange={setOlevelGrades} />}
        {active === "requirements" && <RequirementsChecker initialProgramme={selectedProgramme} onProgrammeChange={setSelectedProgramme} subjects={subjects} onSubjectsChange={setSubjects} olevelGrades={olevelGrades} onOlevelGradesChange={setOlevelGrades} />}
        {active === "updates" && (updatesUnlocked ? <AdmissionUpdates /> : <div className="form-panel">
          <span className="section-kicker">A QUICK WHATSAPP STOP</span>
          <h2>Stay close to important admission updates.</h2>
          <p className="panel-lead">Join the JAMB Match Hub WhatsApp channel for admission announcements, deadline alerts and useful guidance. Then return here to open the updates feed.</p>
          <a className="primary-btn" href="https://whatsapp.com/channel/0029VbCW3b1Gk1FtAtO7Qv1N" target="_blank" rel="noreferrer">Join the WhatsApp channel ↗</a>
          <button className="text-btn" type="button" onClick={() => setUpdatesUnlocked(true)}>I've joined — continue</button>
          <p className="muted small">WhatsApp does not provide this website with a reliable membership check. This is an honest, one-visit confirmation, not automatic verification. Reloading the site starts a fresh visit. Admission Finder, Requirements Checker and Aggregate Calculator remain open without this step.</p>
        </div>)}
      </section>}
    </main>
    <footer><div className="footer-brand"><span className="brand-mark">JM</span><b>JAMB Match Hub</b></div><span>Clearer choices. Better-informed decisions.</span><span>Independent admission guidance · No candidate accounts</span><a className="footer-admin" href="/admin">Admin</a></footer>
  </div>;
}