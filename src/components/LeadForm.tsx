import { useState, type FormEvent } from "react";
import { businessTypes } from "@/config/site";
import { submitLead } from "@/server/leads";

type Status = "idle" | "sending" | "ok" | "error";

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const consent = data.get("consent") === "on";

    if (!consent) {
      setStatus("error");
      setErrorMsg("Please confirm you're okay with us contacting you about this enquiry.");
      return;
    }

    const payload = {
      name: String(data.get("name") || ""),
      contact: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      businessType: String(data.get("businessType") || ""),
      staffCount: String(data.get("staffCount") || ""),
      message: String(data.get("message") || ""),
    };

    setStatus("sending");
    try {
      await submitLead({ data: payload });
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg("Something went wrong sending that — please WhatsApp us instead using the button above.");
    }
  }

  return (
    <section className="wrap" id="book">
      <div className="panel" style={{ maxWidth: "100%" }}>
        <div className="tag-label">
          [<b>book</b>] free check-up, no obligation
        </div>
        <h2 className="sec-title line">Tell us about your business</h2>
        <p className="note line">We'll get back to you to schedule the walkthrough — usually within a day.</p>

        <form className="lead-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" type="text" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="businessName">Business name</label>
            <input id="businessName" name="businessName" type="text" required autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="email">Email (optional)</label>
            <input id="email" name="email" type="email" autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="businessType">Business type</label>
            <select id="businessType" name="businessType" required defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {businessTypes.map((b) => (
                <option value={b.value} key={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="staffCount">Staff count</label>
            <input id="staffCount" name="staffCount" type="text" placeholder="e.g. 10–25" />
          </div>
          <div className="field full">
            <label htmlFor="message">Anything we should know?</label>
            <textarea id="message" name="message" />
          </div>
          <div className="field full consent-row">
            <input id="consent" name="consent" type="checkbox" required />
            <label htmlFor="consent">I agree to be contacted by AFM about this enquiry.</label>
          </div>
          <div className="field full">
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Book my free check-up"}
            </button>
            {status === "ok" && (
              <div className="form-status ok">Got it — we'll be in touch shortly.</div>
            )}
            {status === "error" && <div className="form-status err">{errorMsg}</div>}
          </div>
        </form>
      </div>
    </section>
  );
}
