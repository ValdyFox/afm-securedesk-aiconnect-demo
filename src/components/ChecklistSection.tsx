const groups = [
  {
    name: "Physical security",
    items: [
      "Cameras cover entrances and the server room",
      "Server cabinet stays locked",
      "Visitors are logged at reception",
    ],
  },
  {
    name: "Network",
    items: ["Wi-Fi is properly secured, guests kept separate", "Router password isn't still the factory default"],
  },
  {
    name: "Computers",
    items: [
      "Every computer has antivirus running",
      "Updates are installed, not postponed",
      "Everyone logs in with their own account",
    ],
  },
  {
    name: "Data & backup",
    items: ["Backups run on schedule, and actually restore", "A copy lives outside your office too"],
  },
  {
    name: "People",
    items: ["Staff know how to spot a phishing email", "Access is cut the day someone leaves"],
  },
  {
    name: "Website & email",
    items: [
      "Your website has a valid security certificate",
      "Your website software is kept up to date",
      "Email and admin logins use two-factor",
    ],
  },
];

const auditScanLabels = groups.map((g) => g.name);

export function ChecklistSection() {
  return (
    <section className="wrap">
      <div className="split">
        <div className="panel">
          <div className="tag-label">
            [<b>checklist</b>] 15 checks across 6 areas
          </div>
          <h2 className="sec-title line">Nothing technical to understand</h2>
          <p className="note line">
            Each check is a plain Yes, Partly, or No — answered during a walkthrough of your office and systems.
          </p>
          <div className="cgroups">
            {groups.map((g) => (
              <div className="cg" key={g.name}>
                <div className="cg-head">{g.name}</div>
                <div className="cg-items">
                  {g.items.map((item) => (
                    <div className="ci line" key={item}>
                      <span className="chk" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="visual term-panel" id="auditScanPanel">
          <div className="term-head">
            <span className="dot" />
            audit.scan
          </div>
          <div className="term-body" style={{ padding: "8px 24px" }}>
            {auditScanLabels.map((label) => (
              <div className="as-row" key={label}>
                <span className="chk" />
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
