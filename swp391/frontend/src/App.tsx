const workflows = [
  "Booking and contract signing",
  "Quarantine and medical records",
  "Planning and dispatch",
  "Trip execution and checkpoint updates",
  "Incident handling and rescue rerouting",
  "Acceptance and handover",
];

export default function App() {
  return (
    <main className="shell">
      <header className="topbar">
        <span className="eyebrow">SWP391 · NODE.JS + REACT</span>
        <span className="status">Workspace initialized</span>
      </header>

      <section className="hero">
        <p className="eyebrow">RACEHORSE TRANSPORT SYSTEM</p>
        <h1>Transport operations, from booking to handover.</h1>
        <p className="intro">
          This is the clean React foundation. Original role-specific screens and
          API behavior will be integrated only from an approved source baseline.
        </p>
      </section>

      <section className="workflow-panel" aria-labelledby="workflow-title">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">BUSINESS SCOPE</p>
            <h2 id="workflow-title">Six connected workflows</h2>
          </div>
          <span className="count">06</span>
        </div>
        <ol className="workflow-list">
          {workflows.map((workflow, index) => (
            <li key={workflow}>
              <span className="number">{String(index + 1).padStart(2, "0")}</span>
              <span>{workflow}</span>
            </li>
          ))}
        </ol>
      </section>

      <footer>
        Starter UI only · API health: <code>GET /api/v1/health</code>
      </footer>
    </main>
  );
}
