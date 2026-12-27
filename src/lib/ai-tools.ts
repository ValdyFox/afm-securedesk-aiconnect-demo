// A client-side ToolSource for the AI chat (AiChat.tsx) — no server round-trip, no new API
// route. Everything `search_info` returns comes straight from src/config/site.ts, the site's
// single source of truth for content; this file never invents facts of its own.
//
// Imports from "../config/site.ts" use an explicit relative path (not the "@/" alias the rest
// of the app uses) so this module, and its test, can also run unmodified under Node's built-in
// test runner (`node --experimental-strip-types`), which does no path-alias resolution.
import { isToolError, toolError } from "@tensorpass/aiconnect";
import type { ToolDefinition, ToolSource } from "@tensorpass/aiconnect";
import {
  businessTypes,
  checklistGroups,
  credentials,
  faqs,
  pricingTiers,
  sampleReport,
  sectors,
  whyNowStats,
} from "../config/site.ts";

export { isToolError };

const SEARCH_TOPICS = ["pricing", "checklist", "sectors", "faq", "credentials", "stats", "sample_report"] as const;
export type SearchTopic = (typeof SEARCH_TOPICS)[number];

const BUSINESS_TYPE_VALUES = businessTypes.map((type) => type.value);
export type BusinessTypeValue = (typeof businessTypes)[number]["value"];

export interface CheckupRequestInput {
  name: string;
  phone: string;
  businessType: string;
  email?: string;
  staffCount?: string;
  message?: string;
}

function renderPricing(): string {
  return pricingTiers
    .map((tier) => {
      const price = tier.priceFrom === "TODO" ? "price not yet published" : `starting from ₹${tier.priceFrom}`;
      const tag = tier.tag ? ` (${tier.tag})` : "";
      return [`${tier.name}${tag} — ${price}`, tier.description, ...tier.features.map((f) => `  • ${f}`)].join("\n");
    })
    .join("\n\n");
}

function renderChecklist(): string {
  return checklistGroups
    .map((group) => [`${group.name}:`, ...group.items.map((item) => `  • ${item}`)].join("\n"))
    .join("\n\n");
}

function renderSectors(): string {
  return sectors.map((sector) => [sector.head, sector.body, sector.focus].join("\n")).join("\n\n");
}

function renderFaq(): string {
  return faqs.map((faq) => `Q: ${faq.q}\nA: ${faq.a}`).join("\n\n");
}

function renderCredentials(): string {
  return credentials.map((credential) => `${credential.label}: ${credential.holder}`).join("\n");
}

function renderStats(): string {
  return whyNowStats
    .map((stat) => `${stat.text} (source: ${stat.source}${stat.href ? `, ${stat.href}` : ""})`)
    .join("\n");
}

function renderSampleReport(): string {
  const findings = sampleReport.findings
    .map((f) => `  - [${f.status}] ${f.issue} — fix: ${f.fix} (relevant service: ${f.service})`)
    .join("\n");
  return [
    sampleReport.label,
    `Client: ${sampleReport.client} — ${sampleReport.date}`,
    `Score: ${sampleReport.score}/100 — ${sampleReport.risk}`,
    "Findings:",
    findings,
  ].join("\n");
}

const TOPIC_RENDERERS: Record<SearchTopic, () => string> = {
  pricing: renderPricing,
  checklist: renderChecklist,
  sectors: renderSectors,
  faq: renderFaq,
  credentials: renderCredentials,
  stats: renderStats,
  sample_report: renderSampleReport,
};

export function searchInfo(args: Record<string, unknown>): string {
  const topic = typeof args.topic === "string" ? args.topic : "";
  const renderer = (TOPIC_RENDERERS as Record<string, () => string>)[topic];
  if (!renderer) {
    return toolError(`topic must be one of: ${SEARCH_TOPICS.join(", ")}.`);
  }
  return renderer();
}

// A plausible 10-digit Indian mobile number, optionally with a "+91" (or "91") prefix, spaces
// or hyphens. This is a format check only — it never verifies the number is reachable.
const INDIAN_MOBILE_RE = /^(?:\+?91)?[6-9]\d{9}$/;

export function isPlausibleIndianMobile(raw: string): boolean {
  return INDIAN_MOBILE_RE.test(raw.replace(/[\s-]/g, ""));
}

export function prepareCheckupRequest(args: Record<string, unknown>): string {
  const name = typeof args.name === "string" ? args.name.trim() : "";
  const phone = typeof args.phone === "string" ? args.phone.trim() : "";
  const businessType = typeof args.businessType === "string" ? args.businessType : "";
  const email = typeof args.email === "string" ? args.email.trim() : "";
  const staffCount = typeof args.staffCount === "string" ? args.staffCount.trim() : "";
  const message = typeof args.message === "string" ? args.message.trim() : "";

  if (!name) {
    return toolError("name is required.");
  }
  if (!phone || !isPlausibleIndianMobile(phone)) {
    return toolError("phone must be a plausible 10-digit Indian mobile number (optionally with a +91 prefix).");
  }
  if (!BUSINESS_TYPE_VALUES.includes(businessType as BusinessTypeValue)) {
    return toolError(`businessType must be one of: ${BUSINESS_TYPE_VALUES.join(", ")}.`);
  }

  const businessLabel = businessTypes.find((type) => type.value === businessType)?.label ?? businessType;

  const lines = [
    "MOCK confirmation — demo only. Nothing was actually sent or booked.",
    "",
    "If this were connected to the real system, AFM SecureDesk would now have this check-up request:",
    `- Name: ${name}`,
    `- Phone: ${phone}`,
    `- Business type: ${businessLabel}`,
    email ? `- Email: ${email}` : undefined,
    staffCount ? `- Staff count: ${staffCount}` : undefined,
    message ? `- Message: ${message}` : undefined,
    "",
    "(A real version of this tool would call the site's lead-intake endpoint instead of returning this text.)",
  ].filter((line): line is string => line !== undefined);

  return lines.join("\n");
}

const SEARCH_INFO_TOOL: ToolDefinition = {
  name: "search_info",
  description:
    "Look up information that is actually published today on the AFM SecureDesk site: pricing, the 15-point " +
    "checklist, why the check-up matters by sector, FAQs, the team's credentials, cited stats, or a sample " +
    "report. Always prefer this over guessing — it returns the exact published text, including when something " +
    "(like a price) is not yet published.",
  annotations: { readOnlyHint: true },
  inputSchema: {
    type: "object",
    properties: {
      topic: {
        type: "string",
        enum: [...SEARCH_TOPICS],
        description: "Which published section to read.",
      },
    },
    required: ["topic"],
    additionalProperties: false,
  },
};

const PREPARE_CHECKUP_REQUEST_TOOL: ToolDefinition = {
  name: "prepare_checkup_request",
  description:
    "Prepare a request to book AFM SecureDesk's free 15-point security check-up. The visitor sees a summary of " +
    "these details and must approve before anything happens. This is a demo tool: approving it returns a mocked " +
    "confirmation only and never actually books, stores or sends anything.",
  inputSchema: {
    type: "object",
    properties: {
      name: { type: "string", description: "The visitor's full name." },
      phone: { type: "string", description: "A 10-digit Indian mobile number, e.g. 98765 43210." },
      businessType: {
        type: "string",
        enum: [...BUSINESS_TYPE_VALUES],
        description: "The kind of business.",
      },
      email: { type: "string", description: "Optional email address." },
      staffCount: { type: "string", description: "Optional, roughly how many staff." },
      message: { type: "string", description: "Optional, anything else the visitor wants to mention." },
    },
    required: ["name", "phone", "businessType"],
    additionalProperties: false,
  },
};

export const aiTools: ToolSource = {
  async listTools() {
    return [SEARCH_INFO_TOOL, PREPARE_CHECKUP_REQUEST_TOOL];
  },
  async callTool(name, args) {
    switch (name) {
      case "search_info":
        return searchInfo(args);
      case "prepare_checkup_request":
        return prepareCheckupRequest(args);
      default:
        return toolError(`Unknown tool: ${name}`);
    }
  },
};
