const sectors = [
  {
    head: "Clinics & healthcare",
    body: "Patient records, prescriptions and appointment data sit on a handful of front-desk PCs. A stolen laptop or an unlocked server cabinet can mean a breach you're legally on the hook for.",
    focus: "Focus: data & backup, physical security",
  },
  {
    head: "CA & accounting firms",
    body: "You hold other people's financial lives — PANs, bank statements, GST filings. Client trust is the whole business, and one phishing email that gets through puts all of it at risk.",
    focus: "Focus: people, network",
  },
  {
    head: "Pharma",
    body: "Regulated inventory, batch records and supplier data need to stay accurate and untampered. Physical access control and system uptime matter as much as the data itself.",
    focus: "Focus: physical security, computers",
  },
  {
    head: "SMEs & manufacturing",
    body: "No IT team, no dedicated budget — just a business that can't afford a day of downtime or a leaked client list. The basics, done properly, cover most of the risk.",
    focus: "Focus: website & email, computers",
  },
];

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
