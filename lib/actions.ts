"use server";

import { revalidatePath } from "next/cache";
import { saveContactMessage, saveApplication, saveJobApplication } from "@/lib/db";
import {
  sendApplicationToSheetsWebhook,
  sendContactToSheetsWebhook,
  sendJobApplicationToSheetsWebhook,
  sendCareerToSheetsWebhook
} from "@/lib/sheets-webhook";
import { crmBuyerLead, crmApplicant, crmPartner } from "@/lib/crm";
import { sendContactEmail, sendApplicationEmail, sendJobApplicationEmail, sendPartnerEmail, sendCareerEmail } from "@/lib/email";
import { sendPartnerToSheetsWebhook } from "@/lib/sheets-webhook";

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  timestamp?: number;
};

// CRM applicants endpoint — persistent Postgres fallback for the
// Jelentkezes form. Called in parallel with the Google Sheets webhook
// so a broken sheet doesn't quietly drop applications the way it did
// silently between Apr and Jul 2026. The CRM endpoint is idempotent by
// email (upsert), so re-submissions don't duplicate rows.
const CRM_APPLICATIONS_ENDPOINT =
  process.env.CRM_APPLICATIONS_ENDPOINT ||
  "https://flarerobocall.vercel.app/api/applications/submit";

async function submitApplicationToCrm(payload: {
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
}): Promise<void> {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 8000);
  try {
    const secret = process.env.APPLICATIONS_SUBMIT_SECRET || "";
    const res = await fetch(CRM_APPLICATIONS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret ? { "X-Application-Secret": secret } : {}),
      },
      body: JSON.stringify({ ...payload, channel: "form" }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`CRM applicants ${res.status}: ${text.slice(0, 200)}`);
    }
  } finally {
    clearTimeout(t);
  }
}

export async function submitContactAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    // Name + phone, not name + message. A phone number is what lets us call
    // someone back; a written message is optional and requiring it turns a
    // 10-second enquiry into a writing task. (The same HTML-says-optional /
    // server-says-required mismatch that was silently rejecting applicants.)
    if (!name || !phone) {
      return {
        status: "error",
        message: "A név és a telefonszám megadása kötelező.",
        timestamp: Date.now()
      };
    }

    // Durable sink first. saveContactMessage() writes to /tmp on Vercel, which
    // is wiped between invocations — it is kept only because the local dev flow
    // reads it, and it must never be mistaken for storage.
    const crmOk = await crmBuyerLead({ name, phone, email, note: message });
    saveContactMessage({ name, email, phone, message });

    let webhookOk = false;
    let emailOk = false;

    try {
      await sendContactToSheetsWebhook({ name, email, phone, message });
      webhookOk = true;
    } catch (webhookError) {
      console.error("Contact webhook error:", webhookError);
    }

    try {
      await sendContactEmail({ name, email, phone, message });
      emailOk = true;
    } catch (emailError) {
      console.error("Contact email error:", emailError);
    }

    // crmOk counts. Without it, a lead safely written to Postgres would still be
    // shown a failure message (and told to phone instead) just because the dead
    // Sheets webhook and the SMTP notification both fell over.
    if (!crmOk && !webhookOk && !emailOk) {
      return {
        status: "error",
        message: "A küldés átmenetileg nem működik. Kérjük, írj közvetlenül a hello@flarehostess.com címre.",
        timestamp: Date.now()
      };
    }

    return {
      status: "success",
      message: "Köszönjük, 48 órán belül jelentkezünk.",
      timestamp: Date.now()
    };
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Ismeretlen hiba történt a küldés során.",
      timestamp: Date.now()
    };
  }
}

export async function submitApplicationAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const social = formData.get("social") as string;
    const source = formData.get("source") as string;

    // `social` is deliberately NOT required here. The form does not mark it
    // required either — but this check used to, so anyone who declined to hand
    // over a social profile (plenty of people) was rejected by the server while
    // the page gave them no indication the field mattered. Name, email and phone
    // are what we actually need to call someone back.
    // 'source' ("how did you hear about us") is our curiosity, not a hiring
    // requirement — it has no business standing between a hostess and a job.
    // Name, e-mail and phone are what we actually need to contact someone.
    if (!name || !email || !phone) {
      return {
        status: "error",
        message: "A név, e-mail és telefonszám megadása kötelező.",
        timestamp: Date.now()
      };
    }

    saveApplication({ name, email, phone, social: social || "", source: source || "" });

    // Fan out to all three sinks in parallel. The CRM Postgres endpoint
    // is the primary source of truth going forward — it can't silently
    // vanish the way the sheet webhook did between Apr and Jul.
    const [crmRes, webhookRes, emailRes] = await Promise.allSettled([
      submitApplicationToCrm({ name, email, phone, social, source }),
      sendApplicationToSheetsWebhook({ name, email, phone, social, source }),
      sendApplicationEmail({ name, email, phone, social, source }),
    ]);

    const crmOk     = crmRes.status === "fulfilled";
    const webhookOk = webhookRes.status === "fulfilled";
    const emailOk   = emailRes.status === "fulfilled";

    if (crmRes.status === "rejected") console.error("CRM applicants endpoint error:", crmRes.reason);
    if (webhookRes.status === "rejected") console.error("Application webhook error:", webhookRes.reason);
    if (emailRes.status === "rejected") console.error("Application email error:", emailRes.reason);

    // As long as at least ONE persistent sink caught the submission, the
    // application is safely on record.
    if (!crmOk && !webhookOk && !emailOk) {
      return {
        status: "error",
        message: "A küldés átmenetileg nem működik. Kérjük, írj közvetlenül a hello@flarehostess.com címre.",
        timestamp: Date.now()
      };
    }

    return {
      status: "success",
      message: "Köszönjük a jelentkezést.",
      timestamp: Date.now()
    };
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Ismeretlen hiba történt a küldés során.",
      timestamp: Date.now()
    };
  }
}

export async function submitCareerAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const name = (formData.get("name") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";

    if (!name || !email || !phone) {
      return {
        status: "error",
        message: "A név, az email és a telefonszám megadása kötelező.",
        timestamp: Date.now()
      };
    }

    let webhookOk = false;
    let emailOk = false;

    try {
      await crmApplicant({ name, email, phone, source: "karrier" });
      await sendCareerToSheetsWebhook({ name, email, phone });
      webhookOk = true;
    } catch (webhookError) {
      console.error("Career webhook error:", webhookError);
    }

    try {
      await sendCareerEmail({ name, email, phone });
      emailOk = true;
    } catch (emailError) {
      console.error("Career email error:", emailError);
    }

    if (!webhookOk && !emailOk) {
      return {
        status: "error",
        message: "A küldés átmenetileg nem működik. Kérjük, írj közvetlenül a hello@flarehostess.com címre.",
        timestamp: Date.now()
      };
    }

    return {
      status: "success",
      message: "Köszönjük! 24 órán belül felvesszük veled a kapcsolatot.",
      timestamp: Date.now()
    };
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Ismeretlen hiba történt a küldés során.",
      timestamp: Date.now()
    };
  }
}

export async function submitPartnerAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const company = formData.get("company") as string || "";
    const partnerType = formData.get("partnerType") as string || "";
    const message = formData.get("message") as string || "";

    if (!name || !email || !phone) {
      return {
        status: "error",
        message: "A név, az email és a telefonszám kitöltése kötelező.",
        timestamp: Date.now()
      };
    }

    let webhookOk = false;
    let emailOk = false;

    try {
      await crmPartner({ name, email, phone, company, partnerType, message });
      await sendPartnerToSheetsWebhook({ name, email, phone, company, partnerType, message });
      webhookOk = true;
    } catch (webhookError) {
      console.error("Partner webhook error:", webhookError);
    }

    try {
      await sendPartnerEmail({ name, email, phone, company, partnerType, message });
      emailOk = true;
    } catch (emailError) {
      console.error("Partner email error:", emailError);
    }

    if (!webhookOk && !emailOk) {
      return {
        status: "error",
        message: "A küldés átmenetileg nem működik. Kérjük, írj közvetlenül a hello@flarehostess.com címre.",
        timestamp: Date.now()
      };
    }

    return {
      status: "success",
      message: "Köszönjük a megkeresést! 24 órán belül felvesszük a kapcsolatot.",
      timestamp: Date.now()
    };
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: "Ismeretlen hiba történt a küldés során.",
      timestamp: Date.now()
    };
  }
}

export async function submitJobApplicationAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const jobId = formData.get("jobId") as string;
    const occurrenceId = formData.get("occurrenceId") as string;
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;

    if (!jobId || !occurrenceId || !name || !email || !phone) {
      return {
        status: "error",
        message: "A név, az email és a telefonszám megadása kötelező.",
        timestamp: Date.now()
      };
    }

    const result = saveJobApplication({ jobId, occurrenceId, name, email, phone });

    try {
      await sendJobApplicationToSheetsWebhook({
        jobTitle: result.application.jobTitle,
        dateLabel: result.application.dateLabel,
        timeLabel: result.application.timeLabel,
        hoursLabel: result.application.hoursLabel,
        payLabel: result.application.payLabel,
        location: result.application.location,
        name,
        email,
        phone
      });
    } catch (webhookError) {
      console.error("Job application webhook error:", webhookError);
    }

    try {
      await sendJobApplicationEmail({
        jobTitle: result.application.jobTitle,
        dateLabel: result.application.dateLabel,
        timeLabel: result.application.timeLabel,
        hoursLabel: result.application.hoursLabel,
        payLabel: result.application.payLabel,
        location: result.application.location,
        name,
        email,
        phone
      });
    } catch (emailError) {
      console.error("Job application email error:", emailError);
    }

    revalidatePath("/munkaink");


    return {
      status: "success",
      message: "Sikeres jelentkezés. A helyedet rögzítettük.",
      timestamp: Date.now()
    };
  } catch (error) {
    console.error(error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Ismeretlen hiba történt a küldés során.",
      timestamp: Date.now()
    };
  }
}

// ─── Quick-quote (homepage inline mini-form) ─────────────────────────
// Two fields (name + phone) ,  highest-converting minimum. Forwards to the
// CRM's /api/lp/submit so the lead + activity_log entry are created in
// the ERP just like any other landing form submission. Also mirrored to
// the Google Sheets webhook + local Zoho SMTP for redundancy.
const CRM_LP_SUBMIT =
  process.env.CRM_LP_SUBMIT_URL || "https://flarerobocall.vercel.app/api/lp/submit";

export async function submitQuickQuoteAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();
    const leadId = String(formData.get("leadId") ?? "").trim();

    if (!name || !phone) {
      return {
        status: "error",
        message: "A név és a telefonszám megadása kötelező.",
        timestamp: Date.now(),
      };
    }

    // Default date = today + 7 days so the CRM's staffing_requests row gets
    // something reasonable; sales adjusts it when they call back.
    const in7 = new Date(Date.now() + 7 * 86400_000);
    const dateRequired = in7.toISOString().slice(0, 10);

    // 1) CRM (source of truth for the sales team)
    let crmOk = false;
    let crmLeadId: string | undefined;
    try {
      const res = await fetch(CRM_LP_SUBMIT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: name,
          contactName: name,
          phone,
          email: email || undefined,
          dateRequired,
          position: "Általános",
          workersCount: 1,
          notes: note || "Gyors ajánlatkérés a főoldalról",
          leadId: leadId || undefined,
        }),
      });
      if (res.ok) {
        const j = (await res.json().catch(() => ({}))) as { leadId?: string };
        crmOk = true;
        crmLeadId = j?.leadId;
      } else {
        console.warn("CRM lp/submit failed:", res.status, await res.text().catch(() => ""));
      }
    } catch (e) {
      console.warn("CRM lp/submit threw:", e);
    }

    // 2) Backups (sheets + local email).
    //
    // These were labelled "non-blocking" but were awaited in series, so a slow
    // or dead backup stalled the buyer's submit. The Sheets webhook IS dead —
    // its Apps Script deployment returns "Sajnos nem sikerült megnyitni a
    // fájlt" — so every quote request was paying its full timeout for nothing.
    // Run them concurrently and cap them: a broken backup must never hold up a
    // lead. The CRM write above is the one that matters and has already run.
    const withTimeout = <T,>(pr: Promise<T>, ms = 4000): Promise<T> =>
      Promise.race([
        pr,
        new Promise<T>((_, rej) => setTimeout(() => rej(new Error("backup timeout")), ms)),
      ]);

    const [sheetsRes, emailRes] = await Promise.allSettled([
      withTimeout(
        sendContactToSheetsWebhook({
          name,
          email,
          phone,
          message: `[Gyors ajánlatkérés] ${note || "n/a"}`,
        }),
      ),
      withTimeout(
        sendContactEmail({
          name,
          email,
          phone,
          message: `[Gyors ajánlatkérés a főoldalról]\nTervezett dátum: ${dateRequired}\nMegjegyzés: ${note || "-"}\nCRM lead: ${crmLeadId || "n/a"}`,
        }),
      ),
    ]);

    const sheetsOk = sheetsRes.status === "fulfilled";
    const emailOk = emailRes.status === "fulfilled";
    if (!sheetsOk) console.error("Quick quote sheets backup failed:", sheetsRes.reason);
    if (!emailOk) console.error("Quick quote email backup failed:", emailRes.reason);

    // Only a total failure is worth showing the visitor — if ANY sink took it,
    // the lead is safe and they should not be told to phone instead.
    if (!crmOk && !sheetsOk && !emailOk) {
      return {
        status: "error",
        message: "A küldés átmenetileg nem működik. Kérjük, hívjon: +36 30 233 6882",
        timestamp: Date.now(),
      };
    }

    revalidatePath("/");
    return {
      status: "success",
      message: "Köszönjük! 24 órán belül visszahívjuk a megadott számon.",
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Quick quote action error:", error);
    return {
      status: "error",
      message: "Váratlan hiba történt. Hívjon minket közvetlenül: +36 30 233 6882",
      timestamp: Date.now(),
    };
  }
}
