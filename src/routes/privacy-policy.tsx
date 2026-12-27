import { createFileRoute } from "@tanstack/react-router";
import { contact } from "@/config/site";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [{ title: "Privacy policy — AFM SecureDesk" }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="page" style={{ padding: "90px 28px 90px 52px", maxWidth: 760 }}>
      <h1 style={{ fontSize: 28, color: "var(--text-lit)", marginBottom: 24 }}>Privacy policy</h1>

      <p className="note" style={{ opacity: 1 }}>
        This is a plain-language summary written for the free check-up form on this site. It is not a substitute
        for formal legal advice, and the team should have this reviewed before relying on it for DPDP compliance.
      </p>

      <h2 style={{ fontSize: 20, color: "var(--text-lit)", margin: "36px 0 12px" }}>What we collect</h2>
      <p className="note" style={{ opacity: 1 }}>
        When you submit the free check-up form, we collect your name, business name, phone number, email (if you
        give it), business type, staff count, and anything you write in the message field.
      </p>

      <h2 style={{ fontSize: 20, color: "var(--text-lit)", margin: "36px 0 12px" }}>Why we collect it</h2>
      <p className="note" style={{ opacity: 1 }}>
        Solely to get in touch with you, schedule the walkthrough, and prepare your report. We do not sell or
        share this information with anyone outside AFM.
      </p>

      <h2 style={{ fontSize: 20, color: "var(--text-lit)", margin: "36px 0 12px" }}>What we don't collect</h2>
      <p className="note" style={{ opacity: 1 }}>
        We never ask for your passwords, and we never access any system without your written approval, scoped to
        exactly what you've agreed to.
      </p>

      <h2 style={{ fontSize: 20, color: "var(--text-lit)", margin: "36px 0 12px" }}>Retention</h2>
      <p className="note" style={{ opacity: 1 }}>
        TODO: confirm and state a real retention period here (e.g. "enquiry details are kept for N months if you
        don't become a client, and deleted after"). Do not launch this page with this TODO still in place — DPDP
        requires you to actually state this.
      </p>

      <h2 style={{ fontSize: 20, color: "var(--text-lit)", margin: "36px 0 12px" }}>Requesting deletion</h2>
      <p className="note" style={{ opacity: 1 }}>
        To have your enquiry details deleted, contact us at{" "}
        <a href={`mailto:${contact.email}`} style={{ color: "var(--signal-blue)" }}>
          {contact.email}
        </a>{" "}
        or {contact.phoneDisplay} and we'll remove them, unless we're required to keep a record for an active
        engagement.
      </p>

      <p style={{ marginTop: 48 }}>
        <a href="/" style={{ color: "var(--signal-blue)" }}>
          ← Back to the homepage
        </a>
      </p>
    </div>
  );
}
