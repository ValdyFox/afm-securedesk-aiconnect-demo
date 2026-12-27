const steps = [
  { readout: "walkthrough in progress →", text: "We walk through your office and systems" },
  { readout: "score: 58 / 100", text: "You get a score out of 100, on the spot" },
  { readout: "report sent, WhatsApp", text: "A plain report lands in your inbox or WhatsApp" },
  { readout: "service: Hardware repair & setup", text: "We fix whatever's flagged" },
  { readout: "re-audit: 58 → 80 (+22)", text: "We check again later, so you can see the improvement" },
];

export function ProcessSection() {
  return (
    <section className="wrap">
      <div className="split reverse">
        <div className="panel">
          <div className="tag-label">
            [<b style={{ color: "var(--signal-blue)" }}>process</b>] five steps, start to proof
          </div>
          <h2 className="sec-title line">How it works, from your side</h2>
          <div className="loop">
            {steps.map((s, i) => (
              <div className="loop-item line" data-step={i} data-readout={s.readout} key={s.text}>
                <div className="n">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  {s.text}
                  <div className="step-readout">→ {s.readout}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="visual flow-visual">
          <div className="flow-rail">
            <div className="flow-fill" id="flowFill" />
            {[0, 25, 50, 75, 100].map((top) => (
              <div className="flow-dot" style={{ top: `${top}%` }} key={top} />
            ))}
          </div>
          <div className="flow-readout">
            <div className="fr-label">Live readout</div>
            <div className="fr-value" id="frValue">
              —
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
