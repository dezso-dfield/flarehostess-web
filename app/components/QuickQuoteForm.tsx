"use client";

import { useActionState, useEffect, useState } from "react";
import { submitQuickQuoteAction, type ActionState } from "@/lib/actions";
import { IconCheck, IconArrowRight } from "./Icons";

/**
 * Two-field quote form. The whole ask is name + phone — the smallest
 * commitment that still lets sales call back.
 *
 * Stacked (not inline) since the redesign: it now lives inside the hero's
 * right-hand panel rather than spanning the copy column, and stacked
 * fields read as a form rather than a search bar.
 *
 * Fires custom analytics events so the CRM can measure form drop-off
 * separately from generic CTA clicks:
 *   flare:track  form_started / form_submitted / form_success / form_error
 * AnalyticsTracker.tsx listens on `window` and forwards them.
 */

const initialState: ActionState = { status: "idle", message: "" };

function fire(event: string, meta: Record<string, unknown> = {}) {
  try {
    window.dispatchEvent(new CustomEvent("flare:track", { detail: { event, meta } }));
  } catch { /* older browsers — ignore */ }
}

export function QuickQuoteForm() {
  // Read ?lead=<id> lazily so the component isn't forced into a Suspense
  // boundary — that used to leave the form blank in the server-rendered HTML.
  const [leadId, setLeadId] = useState("");
  useEffect(() => {
    try {
      const v = new URLSearchParams(window.location.search).get("lead");
      if (v) setLeadId(v);
    } catch { /* ignore */ }
  }, []);

  const [state, formAction, pending] = useActionState(submitQuickQuoteAction, initialState);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (state.status === "success") fire("form_success", { form: "quick_quote" });
    if (state.status === "error")   fire("form_error",   { form: "quick_quote", message: state.message });
  }, [state.status, state.message]);

  const success = state.status === "success";
  const onFirstFocus = (field: string) => {
    if (!touched) { setTouched(true); fire("form_started", { form: "quick_quote", field }); }
  };

  if (success) {
    return (
      <div className="fh-form-done" role="status">
        <span className="fh-form-done-icon"><IconCheck size={17} /></span>
        <p className="fh-form-done-title">Megkaptuk</p>
        <p className="fh-form-done-sub">24 órán belül visszahívjuk a megadott számon.</p>
        <style>{`
          .fh-form-done {
            display: flex; flex-direction: column; align-items: flex-start; gap: 4px;
            padding: 18px 0 4px;
          }
          .fh-form-done-icon {
            display: inline-flex; align-items: center; justify-content: center;
            width: 32px; height: 32px; border-radius: 50%;
            background: var(--gold-soft); color: var(--gold);
            margin-bottom: 6px;
          }
          .fh-form-done-title { margin: 0; font-size: 15px; font-weight: 600; color: var(--text); }
          .fh-form-done-sub { margin: 0; font-size: 13.5px; color: var(--text-2); }
        `}</style>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={() => fire("form_submitted", { form: "quick_quote" })}
      className="fh-form"
      aria-label="Gyors ajánlatkérés"
      data-track-section="quick_quote"
    >
      <input type="hidden" name="leadId" value={leadId} />

      <label className="fh-field">
        <span className="fh-label">Cég vagy név</span>
        <input
          name="name" type="text" required maxLength={80}
          autoComplete="organization" disabled={pending}
          onFocus={() => onFirstFocus("name")}
          className="fh-input"
        />
      </label>

      <label className="fh-field">
        <span className="fh-label">Telefonszám</span>
        <input
          name="phone" type="tel" required maxLength={32}
          autoComplete="tel" disabled={pending}
          placeholder="+36 30 ..."
          onFocus={() => onFirstFocus("phone")}
          className="fh-input tnum"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="fh-submit"
        data-track-cta="quick_quote_submit"
      >
        {pending ? "Küldés…" : "Ajánlatot kérek"}
        {!pending && <IconArrowRight size={15} />}
      </button>

      {state.status === "error" ? (
        <p className="fh-form-err" role="alert">{state.message}</p>
      ) : (
        <p className="fh-form-hint">Nem küldünk hírlevelet. Csak visszahívunk.</p>
      )}

      <style>{`
        .fh-form { display: flex; flex-direction: column; gap: 12px; }
        .fh-field { display: flex; flex-direction: column; gap: 5px; }
        .fh-label {
          font-size: 12.5px; font-weight: 500; color: var(--text-2);
          letter-spacing: -0.005em;
        }
        .fh-input {
          height: 40px; padding: 0 11px;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          background: var(--bg);
          font-size: 14.5px; color: var(--text);
          font-family: inherit; width: 100%; box-sizing: border-box;
          transition: border-color .15s ease, box-shadow .15s ease;
        }
        .fh-input::placeholder { color: var(--text-3); }
        .fh-input:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(17, 17, 17, 0.06);
        }
        .fh-input:disabled { background: var(--surface-2); color: var(--text-3); }

        .fh-submit {
          display: inline-flex; align-items: center; justify-content: center; gap: 7px;
          height: 40px; margin-top: 2px;
          background: var(--accent); color: #fff;
          border: 1px solid var(--accent); border-radius: var(--radius-sm);
          font-size: 14.5px; font-weight: 500; font-family: inherit;
          cursor: pointer;
          transition: background .15s ease, transform .1s ease;
        }
        .fh-submit:hover:not(:disabled) { background: var(--accent-hover); }
        .fh-submit:active:not(:disabled) { transform: scale(0.985); }
        .fh-submit:disabled { opacity: 0.6; cursor: default; }

        .fh-form-hint { margin: 0; font-size: 12px; color: var(--text-3); }
        .fh-form-err  { margin: 0; font-size: 12.5px; color: #C0392B; }
        .tnum { font-variant-numeric: tabular-nums; }
      `}</style>
    </form>
  );
}
