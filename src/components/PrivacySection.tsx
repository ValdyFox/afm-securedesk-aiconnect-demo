const commitments = [
  "We never store your passwords",
  "We only access what you approve, in writing",
  "Your report is shared only with you",
];

export function PrivacySection() {
  return (
    <section className="wrap">
      <div className="split">
        <div className="panel">
          <div className="tag-label">
            [<b>privacy</b>] your data stays yours
          </div>
          <h2 className="sec-title line">Nothing leaves without your say</h2>
          <div className="loop" style={{ marginTop: 14 }}>
            {commitments.map((c) => (
              <div
                className="loop-item line"
                style={{ gridTemplateColumns: "1fr", borderTop: "none", padding: "9px 0" }}
                key={c}
              >
                {c}
              </div>
            ))}
          </div>
          <p className="note line" style={{ marginTop: 18, marginBottom: 0 }}>
            Full detail on what the check-up form collects and how long we keep it is in our{" "}
            <a href="/privacy-policy" style={{ color: "var(--signal-blue)", textDecoration: "underline" }}>
              privacy policy
            </a>
            .
          </p>
        </div>
        <div className="visual term-panel" id="accessPanel">
          <div className="term-head">
            <span className="dot" />
            access.log
          </div>
          <div className="term-body">
            <div className="logline">12:04 · auditor viewed client record</div>
            <div className="logline">12:07 · account manager updated score</div>
            <div className="logline">12:11 · admin added new client</div>
            <div className="logline">12:15 · auditor exported report</div>
          </div>
        </div>
      </div>
    </section>
  );
}
