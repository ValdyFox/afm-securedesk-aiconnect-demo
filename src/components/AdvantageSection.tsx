const points = [
  "Physical and IT security checked in one visit, not two separate vendors",
  "We're already trusted inside your building — this is the same team, not a stranger with a laptop",
  "One team and one number to call for both facility and security issues",
  "Based in Ahmedabad — on-site within the day, not a call centre in another city",
];

export function AdvantageSection() {
  return (
    <section className="wrap">
      <div className="panel">
        <div className="tag-label">
          [<b>why AFM</b>] not just another IT vendor
        </div>
        <h2 className="sec-title line">
          We already look after your building. Now we check what runs inside it.
        </h2>
        <div className="advantage-list">
          {points.map((p) => (
            <div className="advantage-item line" key={p}>
              <span className="mark">→</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
