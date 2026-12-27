// Single source of truth for editable content: prices, contact details, FAQ,
// stats, credentials. Edit this file to change what's on the site — no need
// to touch component code. See README.md for how this fits together.

export const contact = {
  phoneDisplay: "TODO +91 00000 00000",
  phoneHref: "tel:+9100000000", // TODO: real number, keep in sync with phoneDisplay
  whatsappNumber: "910000000000", // TODO: real number, no + or spaces, used in wa.me links
  email: "TODO@afm.example", // TODO
  addressLines: ["AFM SecureDesk", "TODO exact address", "Ahmedabad, Gujarat", "TODO PIN"],
  mapsUrl: "", // TODO: paste a real Google Maps share link once the address is final
};

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const businessTypes = [
  { value: "clinic-lab", label: "Clinic / lab" },
  { value: "ca-law", label: "CA / law firm" },
  { value: "pharma-chemical", label: "Pharma / chemical" },
  { value: "coworking", label: "Co-working space" },
  { value: "other", label: "Other" },
] as const;

// Keep every price here — nowhere else. "TODO" renders as "Starting from ₹TODO".
export const pricingTiers = [
  {
    id: "safe-start",
    name: "Safe Start",
    priceFrom: "TODO",
    tag: null as string | null,
    description: "A one-time check-up to see where you stand.",
    features: [
      "One-time 15-point check-up",
      "Written report with findings and fixes",
      "Follow-up meeting to walk through it",
    ],
  },
  {
    id: "secure-office",
    name: "Secure Office",
    priceFrom: "TODO",
    tag: "Most chosen",
    description: "Ongoing cover for a business with no IT team.",
    features: [
      "2 check-ups a year",
      "Hardware maintenance — repairs, antivirus, updates",
      "Managed backup",
      "Staff awareness session",
      "Basic CRM",
    ],
  },
  {
    id: "secure-growth",
    name: "Secure Growth",
    priceFrom: "TODO",
    tag: null as string | null,
    description: "Everything in Secure Office, plus growth and compliance.",
    features: [
      "Everything in Secure Office",
      "Website and SEO",
      "Custom CRM",
      "ISO 27001 readiness",
      "VAPT through an empanelled partner",
    ],
  },
];

// "Why now" — cite your source, don't invent a link. Fill `href` with the
// real article URL before launch; until then it renders as plain text.
export const whyNowStats = [
  {
    text: "4.52 lakh cyberattacks hit Indian SMBs, Jan–Jun 2026",
    source: "Kaspersky, via the420.in",
    href: "", // TODO: paste the real article URL
  },
  {
    text: "India was the most ransomware-targeted country in APAC in Q1 2026, incidents up 165%",
    source: "Cyble, via Entrepreneur India",
    href: "", // TODO
  },
  {
    text: "DPDP Rules: security safeguards for personal data are due by 14 May 2027",
    source: "DPDP Rules, 2025",
    href: "", // TODO
  },
];

// Credentials strip — only list what's actually true today. Leave `holder`
// as "TODO" until someone on the team actually holds it; the UI marks
// anything with "TODO" as in-progress rather than claiming it's done.
export const credentials = [
  { label: "ISO 27001 Lead Auditor", holder: "TODO — not yet certified" },
  { label: "OSCP / CEH", holder: "TODO — not yet certified" },
  { label: "CERT-In empanelled partner", holder: "TODO — agreement not yet signed" },
];

export const faqs = [
  {
    q: "Is the check-up free?",
    a: "Yes. The first 15-point walkthrough and the written report are free, with no obligation to buy anything afterward.",
  },
  {
    q: "How long does it take?",
    a: "Usually under an hour on-site, covering your office, network, and computers. You get the report the same day.",
  },
  {
    q: "Do you need our passwords?",
    a: "No. We never ask for or store your passwords. Anything we need to check is done with you present, or with access you grant and can revoke afterward.",
  },
  {
    q: "Is our data safe with you?",
    a: "We only collect what's needed to run the check-up and send you the report. Today that's handled directly between our team and you — see our privacy policy for exactly what we store and for how long.",
  },
  {
    q: "What happens after the report?",
    a: "We walk you through every finding in plain language. If you want us to fix anything, that's a separate, clearly priced decision — there's no pressure either way.",
  },
];

export const sampleReport = {
  label: "Sample report — not a real client",
  client: "Navrang Dental Clinic",
  date: "12 Dec 2026",
  score: 58,
  risk: "Medium risk",
  findings: [
    {
      status: "FAIL" as const,
      issue: "Server cabinet is not locked",
      fix: "Lock the rack, limit who holds keys",
      service: "Hardware repair & setup",
    },
    {
      status: "PARTIAL" as const,
      issue: "Backups aren't tested",
      fix: "Schedule backups, test a restore",
      service: "Managed backup",
    },
  ],
};
