"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { submitContactAction, type ActionState } from "@/lib/actions";
import { siteConfig } from "@/lib/site";
import { IconPhone, IconMail, IconMapPin, IconCheck, IconArrowRight, IconClock } from "@/app/components/Icons";

/**
 * Contact.
 *
 * Rebuilt because the previous version was unusable: every input was styled
 * `color: white` on a transparent background. That was fine on the old dark
 * theme and became white-on-white the moment the site went light — visitors
 * typed their name and saw nothing. It measured 1:1 contrast. The page could not
 * convert, and the earlier accessibility sweep missed it because that sweep only
 * examined elements with text content, and an empty <input> has none.
 *
 * Also trimmed: the message field is no longer required. What we need in order
 * to call someone back is a name and a phone number. Everything else is our
 * curiosity, and curiosity is not worth a lost lead.
 */

const initialState: ActionState = { status: "idle", message: "", timestamp: 0 };

export default function ContactPage() {
  const [state, action, isPending] = useActionState(submitContactAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success" && formRef.current) formRef.current.reset();
  }, [state.status, state.timestamp]);

  return (
    <div className="ct">
      <div className="ct-grid">
        <aside className="ct-aside">
          <p className="ct-eyebrow">Cégeknek</p>
          <h1 className="ct-title">Beszéljünk a rendezvényéről</h1>
          <p className="ct-lede">
            Mondja el, mikor és hány emberre van szüksége. 24 órán belül
            küldünk írásos, tételes ajánlatot.
          </p>

          <a href={`tel:${siteConfig.phone}`} className="ct-phone" data-track-cta="contact_phone">
            <span className="ct-phone-icon"><IconPhone size={17} /></span>
            <span className="ct-phone-body">
              <span className="ct-phone-n tnum">{siteConfig.phoneFormatted}</span>
              <span className="ct-phone-l">Hívjon, azonnal válaszolunk</span>
            </span>
            <IconArrowRight size={15} className="ct-phone-arrow" />
          </a>

          <ul className="ct-facts">
            <li><IconClock size={15} /><span>Válasz 24 órán belül, írásban</span></li>
            <li><IconMapPin size={15} /><span>{siteConfig.address.streetAddress}, {siteConfig.address.postalCode} {siteConfig.address.locality}</span></li>
            <li><IconMail size={15} /><span>{siteConfig.email}</span></li>
          </ul>

          <p className="ct-alt">
            Munkát keres, nem személyzetet?{" "}
            <Link href="/jelentkezes" className="ct-alt-link">Jelentkezzen ide</Link>
          </p>
        </aside>

        <div className="ct-panel">
          {state.status === "success" ? (
            <div className="ct-done" role="status">
              <span className="ct-done-icon"><IconCheck size={20} /></span>
              <h2 className="ct-done-title">Megkaptuk</h2>
              <p className="ct-done-sub">
                24 órán belül visszahívjuk a megadott számon, és küldjük az ajánlatot.
              </p>
              <a href={`tel:${siteConfig.phone}`} className="ct-done-call">
                Sürgős? Hívjon: <span className="tnum">{siteConfig.phoneFormatted}</span>
              </a>
            </div>
          ) : (
            <form action={action} ref={formRef} className="ct-form" aria-label="Kapcsolatfelvétel">
              <div className="ct-row">
                <label className="ct-field">
                  <span className="ct-label">Név</span>
                  <input name="name" type="text" required maxLength={80} autoComplete="name" disabled={isPending} />
                </label>
                <label className="ct-field">
                  <span className="ct-label">Telefonszám</span>
                  <input name="phone" type="tel" required maxLength={32} placeholder="+36 30 ..." autoComplete="tel" disabled={isPending} className="tnum" />
                </label>
              </div>

              <label className="ct-field">
                <span className="ct-label">E-mail <em>(opcionális)</em></span>
                <input name="email" type="email" maxLength={120} autoComplete="email" disabled={isPending} />
              </label>

              <label className="ct-field">
                <span className="ct-label">Miben segíthetünk? <em>(opcionális)</em></span>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={1200}
                  disabled={isPending}
                  placeholder="Dátum, helyszín, létszám, pozíció — amennyit tud."
                />
              </label>

              {state.status === "error" && (
                <p className="ct-err" role="alert">{state.message}</p>
              )}

              <button type="submit" className="ct-btn" disabled={isPending} data-track-cta="contact_submit">
                {isPending ? "Küldés…" : "Ajánlatot kérek"}
                {!isPending && <IconArrowRight size={15} />}
              </button>
              <p className="ct-note">Nem küldünk hírlevelet. Csak az ajánlattal keresünk.</p>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .ct { padding: 8px 0 40px; }
        .ct-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
          gap: 64px;
          align-items: start;
        }

        .ct-eyebrow {
          margin: 0 0 12px; font-size: 11.5px; font-weight: 550;
          text-transform: uppercase; letter-spacing: 0.11em; color: var(--gold);
        }
        .ct-title {
          margin: 0 0 14px;
          font-size: clamp(1.9rem, 3.2vw, 2.8rem);
          line-height: 1.1; letter-spacing: -0.03em; font-weight: 650;
          color: var(--text); text-wrap: balance;
        }
        .ct-lede {
          margin: 0 0 26px; font-size: 16px; line-height: 1.62;
          color: var(--text-2); max-width: 42ch;
        }

        .ct-phone {
          display: flex; align-items: center; gap: 13px;
          padding: 15px 16px;
          background: var(--navy); color: var(--on-navy);
          border: 1px solid var(--navy);
          border-radius: var(--radius-sm);
          text-decoration: none;
          transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
        }
        .ct-phone:hover { background: var(--navy-2); }
        .ct-phone:active { transform: scale(0.99); }
        .ct-phone-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; flex-shrink: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.08); color: var(--gold-on-navy);
        }
        .ct-phone-body { display: flex; flex-direction: column; gap: 1px; flex: 1; min-width: 0; }
        .ct-phone-n { font-size: 17px; font-weight: 620; letter-spacing: -0.01em; }
        .ct-phone-l { font-size: 12.5px; color: var(--on-navy-3); }
        .ct-phone-arrow { color: var(--on-navy-3); flex-shrink: 0; }

        .ct-facts {
          list-style: none; margin: 22px 0 0; padding: 0;
          display: flex; flex-direction: column; gap: 11px;
        }
        .ct-facts li {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; color: var(--text-2);
        }
        .ct-facts svg { color: var(--gold); flex-shrink: 0; }

        .ct-alt {
          margin: 26px 0 0; padding-top: 20px;
          border-top: 1px solid var(--border);
          font-size: 14px; color: var(--text-2);
        }
        .ct-alt-link { color: var(--gold); font-weight: 550; text-decoration: none; }
        .ct-alt-link:hover { text-decoration: underline; }

        .ct-panel {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 30px;
        }

        .ct-form { display: flex; flex-direction: column; gap: 15px; }
        .ct-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .ct-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .ct-label { font-size: 13px; font-weight: 550; color: var(--text); }
        .ct-label em { font-style: normal; font-weight: 400; color: var(--text-3); }

        /* The whole point of this rebuild: typed text must be dark on a light
           field. The previous version set color:white on a transparent input,
           which was invisible the moment the theme went light. */
        .ct-field input, .ct-field textarea {
          width: 100%; box-sizing: border-box;
          padding: 11px 13px;
          font: inherit; font-size: 15px;
          color: var(--text);
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          transition: border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease);
        }
        .ct-field textarea { resize: vertical; line-height: 1.55; }
        .ct-field input::placeholder, .ct-field textarea::placeholder { color: var(--text-3); }
        .ct-field input:focus-visible, .ct-field textarea:focus-visible {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--gold) 16%, transparent);
        }
        .ct-field input:disabled, .ct-field textarea:disabled { opacity: 0.6; }

        .ct-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          height: 48px; margin-top: 4px;
          font: inherit; font-size: 15px; font-weight: 550;
          color: var(--on-navy); background: var(--navy);
          border: 1px solid var(--navy); border-radius: var(--radius-sm);
          cursor: pointer;
          transition: background var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
        }
        .ct-btn:hover:not(:disabled) { background: var(--navy-2); }
        .ct-btn:active:not(:disabled) { transform: scale(0.99); }
        .ct-btn:disabled { opacity: 0.6; cursor: default; }

        .ct-err { margin: 0; font-size: 13.5px; color: #B42318; }
        .ct-note { margin: 0; font-size: 12.5px; color: var(--text-3); text-align: center; }

        .ct-done { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 12px 0; }
        .ct-done-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--gold-soft); color: var(--gold); margin-bottom: 8px;
        }
        .ct-done-title { margin: 0; font-size: 19px; font-weight: 640; color: var(--text); }
        .ct-done-sub { margin: 0; font-size: 14.5px; line-height: 1.6; color: var(--text-2); }
        .ct-done-call {
          margin-top: 12px; font-size: 14px; font-weight: 550;
          color: var(--gold); text-decoration: none;
        }
        .ct-done-call:hover { text-decoration: underline; }

        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .ct-grid { grid-template-columns: 1fr; gap: 32px; }
          .ct-panel { padding: 22px 18px; }
          .ct-row { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ct-phone, .ct-btn, .ct-field input, .ct-field textarea { transition: none; }
        }
      `}</style>
    </div>
  );
}
