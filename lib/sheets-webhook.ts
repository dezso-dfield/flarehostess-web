type WebhookTarget = "Kapcsolat" | "Jelentkezes" | "Munkaink" | "Partnerek" | "Karrier";

type WebhookPayload = {
  formType: "contact" | "application";
  sheetName: WebhookTarget;
  submittedAt: string;
  data: Record<string, string>;
};

type WebhookResponse = {
  ok?: boolean;
  error?: string;
  message?: string;
};

function getWebhookConfig() {
  const url = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_SECRET;

  return { url, secret };
}

function normalizeWebhookUrl(rawUrl: string) {
  const parsed = new URL(rawUrl);

  if (
    parsed.hostname === "script.google.com" &&
    parsed.pathname.startsWith("/a/macros/")
  ) {
    const parts = parsed.pathname.split("/").filter(Boolean);
    const scriptIndex = parts.indexOf("s");

    if (scriptIndex !== -1) {
      const normalizedPath = `/${["macros", ...parts.slice(scriptIndex)].join("/")}`;
      parsed.pathname = normalizedPath;
    }
  }

  return parsed.toString();
}

// This webhook is a best-effort mirror into a Google Sheet, nothing more — the
// CRM is the durable sink. Right now the Apps Script behind it is broken (its
// bound spreadsheet is gone, so it answers "Sajnos nem sikerült megnyitni a
// fájlt"), and because every form awaits this call, a slow failure here shows up
// as a visitor staring at a spinner.
//
// Hard-cap it. A backup that can stall the thing it is backing up is worse than
// no backup: the caller catches the abort, the CRM write has already happened,
// and the lead is safe either way.
const WEBHOOK_TIMEOUT_MS = 2500;

async function postToWebhook(payload: WebhookPayload) {
  const { url, secret } = getWebhookConfig();

  if (!url) {
    return;
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), WEBHOOK_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(normalizeWebhookUrl(url), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/plain;q=0.9, */*;q=0.1"
      },
      cache: "no-store",
      signal: ctrl.signal,
      body: JSON.stringify({
        ...payload,
        secret
      })
    });
  } finally {
    clearTimeout(timer);
  }

  const body = await response.text();
  const cleanedBody = body
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 240);

  if (!response.ok) {
    throw new Error(
      `Webhook error: ${response.status}${cleanedBody ? ` ${cleanedBody}` : ""}`.trim()
    );
  }

  let parsed: WebhookResponse | null = null;

  try {
    parsed = body ? (JSON.parse(body) as WebhookResponse) : null;
  } catch {
    parsed = null;
  }

  if (parsed && parsed.ok === false) {
    throw new Error(
      `Webhook error: ${parsed.error || parsed.message || "unknown_error"}`
    );
  }

  if (!parsed && cleanedBody && !cleanedBody.startsWith("{")) {
    throw new Error(`Webhook error: invalid response ${cleanedBody}`);
  }
}

export async function sendContactToSheetsWebhook(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  await postToWebhook({
    formType: "contact",
    sheetName: "Kapcsolat",
    submittedAt: new Date().toISOString(),
    data
  });
}

export async function sendApplicationToSheetsWebhook(data: {
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
}) {
  await postToWebhook({
    formType: "application",
    sheetName: "Jelentkezes",
    submittedAt: new Date().toISOString(),
    data
  });
}

export async function sendJobApplicationToSheetsWebhook(data: {
  jobTitle: string;
  dateLabel: string;
  timeLabel: string;
  hoursLabel: string;
  payLabel: string;
  location: string;
  name: string;
  email: string;
  phone: string;
}) {
  await postToWebhook({
    formType: "application",
    sheetName: "Munkaink",
    submittedAt: new Date().toISOString(),
    data
  });
}

export async function sendCareerToSheetsWebhook(data: {
  name: string;
  email: string;
  phone: string;
}) {
  await postToWebhook({
    formType: "contact",
    sheetName: "Karrier",
    submittedAt: new Date().toISOString(),
    data
  });
}

export async function sendPartnerToSheetsWebhook(data: {
  name: string;
  email: string;
  phone: string;
  company: string;
  partnerType: string;
  message: string;
}) {
  await postToWebhook({
    formType: "contact",
    sheetName: "Partnerek",
    submittedAt: new Date().toISOString(),
    data
  });
}
