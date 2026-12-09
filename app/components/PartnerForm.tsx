"use client";

import { useActionState } from "react";
import { submitPartnerAction, type ActionState } from "@/lib/actions";
import { IconCheck, IconArrowRight } from "./Icons";

/**
 * Partner enquiry form.
 *
 * /partnerek previously offered only a `mailto:` link. That asks a visitor to
 * leave the site, open a mail client, compose a message from a blank page and
 * write it themselves — most people simply don't, and the ones who do land in an
 * inbox rather than the CRM. submitPartnerAction already existed to handle this;
 * nothing was wired to it.
 *
 * Four fields, one of them optional. Goes to Postgres via the CRM.
 */

const initialState: ActionState = { status: "idle", message: "", timestamp: 0 };

const TYPES = [
  "Rendezvényszervező",
  "Helyszín / hotel",
  "Ügynökség",
  "Freelancer",
  "Egyéb",
];

export function PartnerForm() {
  const [state, action, pending] = useActionState(submitPartnerAction, initialState);

  if (state.status === "success") {
    return (
      <div className="fh-pf-done" role="status">
        <span className="fh-pf-icon"><IconCheck size={18} /></span>
        <p className="fh-pf-done-title">Megkaptuk a jelentkezését</p>
        <p className="fh-pf-done-sub">
          24 órán belül felvesszük Önnel a kapcsolatot a jutalék részleteivel.
        </p>
        <style>{`
          .fh-pf-done { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 8px 0; }
          .fh-pf-icon {
            display: inline-flex; align-items: center; justify-content: center;
            width: 34px; height: 34px; border-radius: 50%;
            background: var(--gold-soft); color: var(--gold); margin-bottom: 8px;
          }
          .fh-pf-done-title { margin: 0; font-size: 16px; font-weight: 620; color: var(--text); }
          .fh-pf-done-sub { margin: 0; font-size: 14px; color: var(--text-2); }
        `}</style>
      </div>
    );
  }

  return (
    <section className="fh-pf" id="partner-jelentkezes" data-track-section="partner_form">
      <div className="fh-pf-head">
        <p className="fh-pf-eyebrow">Jelentkezés</p>
        <h2 className="fh-pf-title">Legyen partnerünk</h2>
        <p className="fh-pf-sub">
          Töltse ki, és 24 órán belül jelentkezünk a jutalék részleteivel.
          Nincs belépési költség, nincs elköteleződés.
        </p>
      </div>

      <form action={action} className="fh-pf-form" aria-label="Partner jelentkezés">
        <div className="fh-pf-row">
          <label className="fh-pf-field">
            <span className="fh-pf-label">Név</span>
            <input name="name" type="text" required maxLength={80} autoComplete="name" />
          </label>
          <label className="fh-pf-field">
            <span className="fh-pf-label">Cég <em>(opcionális)</em></span>
            <input name="company" type="text" maxLength={80} autoComplete="organization" />
          </label>
        </div>

        <div className="fh-pf-row">
          <label className="fh-pf-field">
            <span className="fh-pf-label">E-mail</span>
            <input name="email" type="email" required maxLength={120} autoComplete="email" />
          </label>
          <label className="fh-pf-field">
            <span className="fh-pf-label">Telefonszám</span>
            <input name="phone" type="tel" required maxLength={32} placeholder="+36 30 ..." autoComplete="tel" />
          </label>
        </div>

        <label className="fh-pf-field">
          <span className="fh-pf-label">Milyen minőségben?</span>
          <select name="partnerType" required defaultValue="">
            <option value="" disabled>Válasszon</option>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>

        <label className="fh-pf-field">
          <span className="fh-pf-label">Üzenet <em>(opcionális)</em></span>
          <textarea name="message" rows={3} maxLength={800}
            placeholder="Milyen ügyfelei vannak, milyen rendezvényekre?" />
        </label>

        {state.status === "error" && (
          <p className="fh-pf-err" role="alert">{state.message}</p>
        )}

        <button type="submit" className="fh-pf-btn" disabled={pending} data-track-cta="partner_submit">
          {pending ? "Küldés…" : "Jelentkezem partnernek"}
          {!pending && <IconArrowRight size={15} />}
        </button>
        <p className="fh-pf-note">Nem küldünk hírlevelet. Csak a partnerségről keresünk.</p>
      </form>

      <style>{`
        .fh-pf {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 40px 40px 34px;
          margin: 88px 0;
        }
        .fh-pf-head { max-width: 52ch; margin-bottom: 26px; }
        .fh-pf-eyebrow {
          margin: 0 0 10px; font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em; color: var(--gold);
        }
        .fh-pf-title {
          margin: 0 0 10px;
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          line-height: 1.18; letter-spacing: -0.028em; font-weight: 640; color: var(--text);
        }
        .fh-pf-sub { margin: 0; font-size: 15px; line-height: 1.62; color: var(--text-2); }

        .fh-pf-form { display: flex; flex-direction: column; gap: 14px; max-width: 640px; }
        .fh-pf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .fh-pf-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .fh-pf-label { font-size: 13px; font-weight: 550; color: var(--text); }
        .fh-pf-label em { font-style: normal; font-weight: 400; color: var(--text-3); }

        .fh-pf-field input, .fh-pf-field select, .fh-pf-field textarea {
          width: 100%; box-sizing: border-box;
          padding: 10px 12px;
          font: inherit; font-size: 14.5px; color: var(--text);
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          transition: border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease);
        }
        .fh-pf-field textarea { resize: vertical; }
        .fh-pf-field input:focus-visible,
        .fh-pf-field select:focus-visible,
        .fh-pf-field textarea:focus-visible {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 16%, transparent);
        }

        .fh-pf-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          align-self: flex-start;
          height: 46px; padding: 0 22px; margin-top: 4px;
          font: inherit; font-size: 14.5px; font-weight: 550;
          color: var(--on-navy); background: var(--navy);
          border: 1px solid var(--navy); border-radius: var(--radius-sm);
          cursor: pointer;
          transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
        }
        .fh-pf-btn:hover:not(:disabled) { background: var(--navy-2); }
        .fh-pf-btn:active:not(:disabled) { transform: scale(0.985); }
        .fh-pf-btn:disabled { opacity: 0.6; cursor: default; }

        .fh-pf-err {
          margin: 0; font-size: 13.5px; color: #B42318;
        }
        .fh-pf-note { margin: 2px 0 0; font-size: 12.5px; color: var(--text-3); }

        @media (max-width: 700px) {
          .fh-pf { padding: 28px 20px 24px; margin: 56px 0; }
          .fh-pf-row { grid-template-columns: 1fr; }
          .fh-pf-btn { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fh-pf-field input, .fh-pf-field select, .fh-pf-field textarea, .fh-pf-btn { transition: none; }
        }
      `}</style>
    </section>
  );
}
