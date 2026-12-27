import { credentials } from "@/config/site";

export function CredentialsStrip() {
  return (
    <section className="wrap">
      <div className="panel" style={{ maxWidth: "100%" }}>
        <div className="tag-label">
          [<b>credentials</b>] what&apos;s in progress
        </div>
        <h2 className="sec-title line">We&apos;re building the paperwork to match the work</h2>
        <div className="cred-strip">
          {credentials.map((c) => (
            <div className="cred-item" key={c.label}>
              <div className="cred-label">{c.label}</div>
              <div className="cred-status">{c.holder}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
