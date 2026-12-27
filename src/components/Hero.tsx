import { whatsappLink } from "@/config/site";

export function Hero() {
  return (
    <section className="hero wrap" style={{ flexDirection: "column", justifyContent: "flex-start" }}>
      <div className="cursor-glow" id="cursorGlow" aria-hidden="true" />
      <div className="split" style={{ flex: "0 0 auto" }}>
        <div className="panel">
          <div className="kicker">Security check-up for small business</div>
          <h1>
            Know your risk.
            <br />
            Fix it.
            <br />
            Prove it&apos;s fixed.
            <span className="cursor" />
          </h1>
          <p>
            A 15-point check-up for your office, your computers, and your data. One score out of 100. A plain
            report you can show your team — or your auditor.
          </p>
          <div className="hero-ctas">
            <a href="#book" className="btn btn-primary">
              Book a free check-up
            </a>
            <a
              href={whatsappLink("Hi AFM, I'd like to book a free security check-up.")}
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
          </div>
        </div>
        <div className="visual term-panel" id="scanPanel">
          <div className="term-head">
            <span className="dot" />
            scan.log
          </div>
          <div className="term-body" id="scanBody">
            <div className="logline kv">
              physical security<span className="ok">OK</span>
            </div>
            <div className="logline kv">
              network<span className="warn">WARN</span>
            </div>
            <div className="logline kv">
              computers<span className="ok">OK</span>
            </div>
            <div className="logline kv">
              data &amp; backup<span className="fail">FAIL</span>
            </div>
            <div className="logline kv">
              people<span className="ok">OK</span>
            </div>
            <div className="logline kv">
              website &amp; email<span className="ok">OK</span>
            </div>
            <div className="logline score-line">score: 58/100</div>
          </div>
        </div>
      </div>
      <div className="hero-mark">
        afm <span className="w-secure">secure</span>
        <span className="w-desk">desk</span>
      </div>
    </section>
  );
}
