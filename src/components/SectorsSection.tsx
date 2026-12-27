import { sectors } from "@/config/site";

export function SectorsSection() {
  return (
    <section>
      <div className="wrap">
        <div className="panel">
          <div className="tag-label">
            [<b>sectors</b>] why this matters, by sector
          </div>
          <h2 className="sec-title line">The risk looks different depending on what you run</h2>
        </div>
      </div>
      <div className="wrap">
        <div className="sector-grid" style={{ flex: 1 }}>
          {sectors.map((s) => (
            <div className="sector-card line" key={s.head}>
              <div className="sc-head">{s.head}</div>
              <p>{s.body}</p>
              <div className="sc-focus">{s.focus}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
