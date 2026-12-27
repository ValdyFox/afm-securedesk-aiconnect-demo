import { createServerFn } from "@tanstack/react-start";

// Shape stored for every lead, matching the spec so this can feed SecureDesk
// later: { name, contact, phone, email, businessType, staffCount, message,
// createdAt, source: "website" }
export interface LeadInput {
  name: string;
  contact?: string;
  phone: string;
  email?: string;
  businessType: string;
  staffCount?: string;
  message?: string;
}

// Cloudflare Workers expose bindings (declared in wrangler.toml) via the
// `cloudflare:workers` module at runtime — this works from any server-side
// module, not just a fetch handler. During plain `vite dev` (no Worker
// runtime) this import has no binding available, which is handled below.
async function getLeadsDb(): Promise<D1Database | undefined> {
  try {
    const { env } = await import("cloudflare:workers");
    return (env as { LEADS_DB?: D1Database }).LEADS_DB;
  } catch {
    return undefined;
  }
}

export const submitLead = createServerFn({ method: "POST" })
  .validator((data: LeadInput) => {
    if (!data.name || !data.phone || !data.businessType) {
      throw new Error("Missing required field: name, phone, and businessType are required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    const lead = {
      name: data.name,
      contact: data.contact ?? data.name,
      phone: data.phone,
      email: data.email ?? "",
      businessType: data.businessType,
      staffCount: data.staffCount ?? "",
      message: data.message ?? "",
      createdAt: new Date().toISOString(),
      source: "website" as const,
    };

    const db = await getLeadsDb();
    if (!db) {
      // Running under `vite dev` without `wrangler dev` — no D1 binding
      // exists yet. Log so the lead isn't silently dropped during local dev.
      console.warn("LEADS_DB binding not found — lead was not persisted:", lead);
      return { ok: true, persisted: false };
    }

    await db
      .prepare(
        `INSERT INTO leads (name, contact, phone, email, business_type, staff_count, message, consent, created_at, source)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`,
      )
      .bind(
        lead.name,
        lead.contact,
        lead.phone,
        lead.email,
        lead.businessType,
        lead.staffCount,
        lead.message,
        lead.createdAt,
        lead.source,
      )
      .run();

    return { ok: true, persisted: true };
  });
