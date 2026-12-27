export function ScoreSection() {
  return (
    <section className="wrap">
      <div className="split">
        <div className="panel">
          <div className="tag-label">
            [<b>score</b>] one number, easy to track
          </div>
          <h2 className="sec-title line">A number anyone can read</h2>
          <p className="note line">
            Every check gets a Yes, Partly, or No. Add them up and you get a score out of 100 — simple enough to
            share with your team, and easy to watch improve over time.
          </p>
          <div className="meter">
            <div className="seg high" />
            <div className="seg med" />
            <div className="seg low" />
          </div>
          <div className="meter-keys">
            <span>0</span>
            <span>50</span>
            <span>80</span>
            <span>100</span>
          </div>
          <div className="formula line">Only answered checks are counted — a partial walkthrough still gets a fair score.</div>
        </div>
        <div className="visual">
          <div className="dial-wrap">
            <svg viewBox="0 0 170 170" width={190} height={190}>
              <circle cx={85} cy={85} r={74} fill="none" stroke="var(--line)" strokeWidth={11} />
              <circle
                id="dialArc"
                cx={85}
                cy={85}
                r={74}
                fill="none"
                stroke="var(--signal)"
                strokeWidth={11}
                strokeLinecap="round"
                strokeDasharray={465}
                strokeDashoffset={465}
              />
            </svg>
            <div className="dial-num">
              <span className="big" id="dialNum">
                0
              </span>
              <span className="small">
                /100
                <br />
                medium risk
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
