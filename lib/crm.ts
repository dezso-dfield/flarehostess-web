/**
 * The CRM is the durable sink for every form on this site.
 *
 * It has to be, because the two sinks that were supposed to back it up are both
 * fictional:
 *
 *   1. lib/db.ts writes JSON to `/tmp/flarehostess-data/db.json`. On Vercel,
 *      /tmp is per-invocation scratch space — it is not shared between lambda
 *      instances and it is wiped on the next cold start. Anything "saved" there
 *      is gone within minutes. It looked like a database and behaved like a
 *      black hole.
 *
 *   2. The Google Apps Script webhook is dead. Its bound spreadsheet is gone, so
 *      it answers "Sajnos nem sikerült megnyitni a fájlt" — and, being an HTML
 *      error page served with HTTP 200, most naive checks read it as success.
 *
 * Net effect: four of the six forms on this site had no durable storage at all.
 * Contact, career, partner and application submissions survived only because the
 * SMTP notification to office@ happened to work.
 *
 * Everything now goes to Postgres via the CRM. Callers get a boolean; the CRM is
 * best-effort from the visitor's point of view (they still see a confirmation if
 * the email notification lands), but it is no longer the case that a lead can
 * vanish entirely.
 */

const CRM_BASE = process.env.CRM_BASE_URL || "https://flarerobocall.vercel.app";

// A dead or slow CRM must never hold a visitor on a spinner.
const TIMEOUT_MS = 6000;

async function post(path: string, body: unknown): Promise<boolean> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${CRM_BASE}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.APPLICATIONS_SUBMIT_SECRET
          ? { "x-secret": process.env.APPLICATIONS_SUBMIT_SECRET }
          : {}),
      },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      console.error(`CRM ${path} → ${res.status}`, await res.text().catch(() => ""));
      return false;
    }
    return true;
  } catch (e) {
    console.error(`CRM ${path} threw:`, e);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Buyer-side enquiry → lead + staffing_request. */
export function crmBuyerLead(input: {
  name: string;
  phone: string;
  email?: string;
  company?: string;
  note?: string;
  leadId?: string;
  position?: string;
  workersCount?: number;
  dateRequired?: string;
}): Promise<boolean> {
  const in7 = new Date(Date.now() + 7 * 86400_000).toISOString().slice(0, 10);
  return post("/api/lp/submit", {
    company: input.company || input.name,
    contactName: input.name,
    phone: input.phone,
    email: input.email || undefined,
    dateRequired: input.dateRequired || in7,
    position: input.position || "Általános",
    workersCount: input.workersCount ?? 1,
    notes: input.note || "Weboldali űrlap",
    leadId: input.leadId || undefined,
  });
}

/** Worker-side application → applicants table. Idempotent by email in the CRM. */
export function crmApplicant(input: {
  name: string;
  email: string;
  phone?: string;
  social?: string;
  city?: string;
  notes?: string;
  source?: string;
}): Promise<boolean> {
  return post("/api/applications/submit", {
    name: input.name,
    email: input.email,
    phone: input.phone || "",
    social: input.social || "",
    city: input.city || "",
    notes: input.notes || "",
    source: input.source || "website",
    channel: "form",
    submittedAt: new Date().toISOString(),
  });
}

/** Partner-programme enquiry → partners store. */
export function crmPartner(input: {
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  partnerType?: string;
  message?: string;
}): Promise<boolean> {
  // /api/partners is the ADMIN route and sits behind auth — posting there
  // cross-origin just gets a 307 to the login page. /submit is the public sink.
  return post("/api/partners/submit", {
    name: input.name,
    company: input.company || "",
    phone: input.phone || "",
    email: input.email || "",
    tags: input.partnerType ? [input.partnerType] : [],
    notes: input.message || "",
  });
}
