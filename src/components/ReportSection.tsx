import { sampleReport } from "@/config/site";

export function ReportSection() {
  return (
    <section className="wrap right">
      <div className="split reverse">
        <div className="panel">
          <div className="tag-label">
            [<b style={{ color: "var(--signal-blue)" }}>report</b>] what you actually get
          </div>
          <h2 className="sec-title line">No write-up to decode</h2>
          <p className="note line">
            Just what failed, why it matters, and what fixes it — ready to forward over WhatsApp or email.
          </p>
        </div>
        <div className="visual term-panel" id="reportPanel">
          <div className="term-head">
            <span className="dot" style={{ background: "var(--signal-blue)" }} />
            report.txt
          </div>
          <div className="term-body">
            <span className="sample-tag">{sampleReport.label}</span>
            <div className="logline">Client: {sampleReport.client}</div>
            <div className="logline">Date: {sampleReport.date}</div>
            <div className="logline score-line">
              Score: {sampleReport.score}/100 · {sampleReport.risk}
            </div>
            {sampleReport.findings.map((f) => (
              <div key={f.issue}>
                <div className="logline gap">
                  {f.status} — {f.issue}
                </div>
                <div className="logline sub">
                  → {f.fix} ({f.service})
                </div>
              </div>
            ))}
            <div className="logline gap" style={{ color: "var(--text-mid)" }}>
              Prepared by AFM
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
