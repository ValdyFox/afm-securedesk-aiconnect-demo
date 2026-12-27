import { whyNowStats } from "@/config/site";

export function WhyNowSection() {
  return (
    <section className="wrap">
      <div className="panel">
        <div className="tag-label">
          [<b>why now</b>] this isn&apos;t a hypothetical risk
        </div>
        <h2 className="sec-title line">The numbers, not the sales pitch</h2>
        <div className="stat-rows">
          {whyNowStats.map((s) => (
            <div className="stat-row line" key={s.text}>
              <div className="stat-text">{s.text}</div>
              <div className="stat-source">
                —{" "}
                {s.href ? (
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.source}
                  </a>
                ) : (
                  <>{s.source} (TODO: add source link)</>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
