"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitApplicationAction, type ActionState } from "@/lib/actions";
import { PageHead, Section, CardGrid, Card } from "@/app/components/Page";
import { Reveal } from "@/app/components/Reveal";
import {
  IconCheck, IconClock, IconUsers, IconSparkle, IconMapPin, IconArrowRight,
} from "@/app/components/Icons";

/**
 * /jelentkezes — worker application.
 *
 * Rebuilt on the shared primitives. The old page was a dark card stack with
 * unlabelled inputs (placeholder-only), which fails accessibility and makes
 * the form unreadable once the user starts typing. Every field now has a
 * real <label>.
 *
 * Copy is deliberately "te"-form: the audience is 18-30 year olds applying
 * for shift work, not the B2B buyers the rest of the site addresses.
 */

const initialState: ActionState = { status: "idle", message: "" };

const BENEFITS = [
  { Icon: IconSparkle, meta: "2 000+ Ft / óra", title: "Versenyképes órabér", text: "Korrekt, átlátható díjazás. Nincs rejtett levonás." },
  { Icon: IconClock,   meta: "Rugalmas",        title: "Te döntöd el, mikor",  text: "Eseményalapú munkák. Csak arra jelentkezel, ami belefér." },
  { Icon: IconUsers,   meta: "Csapat",          title: "Nem vagy egyedül",     text: "Dedikált koordinátor a helyszínen, aki tényleg segít, ha gond van." },
  { Icon: IconMapPin,  meta: "Budapest",        title: "Közel van",            text: "Budapest és az agglomeráció. Nem kell az ország másik felébe utazni." },
];

const STEPS = [
  "Kitöltöd az űrlapot",
  "Felvesszük veled a kapcsolatot",
  "Kiválasztod, melyik munka érdekel",
];

export default function ApplicationPage() {
  const [state, action, isPending] = useActionState(submitApplicationAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  return (
    <>
      <PageHead
        eyebrow="Csatlakozz hozzánk"
        title="Dolgozz velünk rendezvényeken."
        lede="Hostess, felszolgáló, bartender és promóter munkák Budapesten és az agglomerációban. Rugalmas beosztás, korrekt órabér, rendezett működés."
      />

      <div className="fh-apply">
        {/* Form — the whole point of the page, so it leads. */}
        <Reveal className="fh-apply-form-wrap">
          <div className="fh-apply-card">
            <h2 className="fh-apply-title">Jelentkezés</h2>
            <p className="fh-apply-sub">Két perc. Utána mi keresünk téged.</p>

            {state.status === "success" ? (
              <div className="fh-apply-done" role="status">
                <span className="fh-apply-done-icon"><IconCheck size={18} /></span>
                <p className="fh-apply-done-title">Megkaptuk a jelentkezésed</p>
                <p className="fh-apply-done-sub">{state.message}</p>
              </div>
            ) : (
              <form ref={formRef} action={action} className="fh-apply-fields">
                <label className="fh-f">
                  <span className="fh-f-label">Teljes név</span>
                  <input name="name" type="text" required disabled={isPending} className="fh-f-input" autoComplete="name" />
                </label>

                <label className="fh-f">
                  <span className="fh-f-label">Email cím</span>
                  <input name="email" type="email" required disabled={isPending} className="fh-f-input" autoComplete="email" />
                </label>

                <label className="fh-f">
                  <span className="fh-f-label">Telefonszám</span>
                  <input name="phone" type="tel" required disabled={isPending} className="fh-f-input tnum" autoComplete="tel" placeholder="+36 30 ..." />
                </label>

                <label className="fh-f">
                  <span className="fh-f-label">
                    Instagram vagy egyéb link
                    <span className="fh-f-opt">nem kötelező</span>
                  </span>
                  <input name="social" type="text" disabled={isPending} className="fh-f-input" placeholder="@felhasznalonev" />
                </label>

                <label className="fh-f">
                  <span className="fh-f-label">Hol hallottál rólunk?</span>
                  <select name="source" disabled={isPending} className="fh-f-input">
                    <option value="">Válassz…</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Google">Google keresés</option>
                    <option value="Ismerős">Ismerős ajánlotta</option>
                    <option value="Egyéb">Egyéb</option>
                  </select>
                </label>

                <button type="submit" disabled={isPending} className="fh-f-submit">
                  {isPending ? "Küldés…" : "Jelentkezem"}
                  {!isPending && <IconArrowRight size={15} />}
                </button>

                {state.status === "error" ? (
                  <p className="fh-f-err" role="alert">{state.message}</p>
                ) : (
                  <p className="fh-f-hint">A megadott adatokat kizárólag a jelentkezés elbírálásához használjuk.</p>
                )}
              </form>
            )}
          </div>
        </Reveal>

        {/* Right rail: what you get + how it goes. */}
        <div className="fh-apply-aside">
          <Reveal>
            <ol className="fh-steps">
              {STEPS.map((s, i) => (
                <li key={s} className="fh-step">
                  <span className="fh-step-n tnum">{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <Section title="Miért éri meg" sub="Nem ígérünk csodát. Ezt viszont tartjuk.">
        <CardGrid min={250}>
          {BENEFITS.map(({ Icon, meta, title, text }) => (
            <Card key={title} icon={<Icon size={17} />} meta={meta} title={title} text={text} />
          ))}
        </CardGrid>
      </Section>

      <style>{`
        .fh-apply {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(240px, 0.5fr);
          gap: 28px;
          margin-bottom: 64px;
          align-items: start;
        }
        .fh-apply-card {
          border: 1px solid var(--border);
          border-radius: var(--radius);
          background: var(--bg);
          padding: 28px;
        }
        .fh-apply-title {
          margin: 0 0 4px; font-size: 19px; font-weight: 620;
          letter-spacing: -0.022em; color: var(--text);
        }
        .fh-apply-sub { margin: 0 0 22px; font-size: 14px; color: var(--text-2); }

        .fh-apply-fields { display: flex; flex-direction: column; gap: 14px; }
        .fh-f { display: flex; flex-direction: column; gap: 6px; }
        .fh-f-label {
          display: flex; align-items: center; gap: 7px;
          font-size: 13px; font-weight: 500; color: var(--text-2);
        }
        .fh-f-opt {
          font-size: 11.5px; font-weight: 400; color: var(--text-3);
          padding: 1px 6px; border: 1px solid var(--border); border-radius: 999px;
        }
        .fh-f-input {
          height: 42px; padding: 0 12px;
          border: 1px solid var(--border); border-radius: var(--radius-sm);
          background: var(--bg); color: var(--text);
          font-size: 14.5px; font-family: inherit;
          width: 100%; box-sizing: border-box;
          transition: border-color .15s ease, box-shadow .15s ease;
        }
        .fh-f-input::placeholder { color: var(--text-3); }
        .fh-f-input:focus {
          outline: none; border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(17, 17, 17, 0.06);
        }
        .fh-f-input:disabled { background: var(--surface-2); color: var(--text-3); }
        select.fh-f-input { cursor: pointer; }

        .fh-f-submit {
          display: inline-flex; align-items: center; justify-content: center; gap: 7px;
          height: 44px; margin-top: 6px;
          background: var(--accent); color: #fff;
          border: 1px solid var(--accent); border-radius: var(--radius-sm);
          font-size: 15px; font-weight: 500; font-family: inherit; cursor: pointer;
          transition: background .15s ease, transform .1s ease;
        }
        .fh-f-submit:hover:not(:disabled) { background: var(--accent-hover); }
        .fh-f-submit:active:not(:disabled) { transform: scale(0.99); }
        .fh-f-submit:disabled { opacity: 0.6; cursor: default; }

        .fh-f-hint { margin: 2px 0 0; font-size: 12px; color: var(--text-3); }
        .fh-f-err  { margin: 2px 0 0; font-size: 13px; color: #C0392B; }

        .fh-apply-done {
          display: flex; flex-direction: column; align-items: flex-start; gap: 5px;
          padding: 22px 0 8px;
        }
        .fh-apply-done-icon {
          display: inline-flex; align-items: center; justify-content: center;
          width: 36px; height: 36px; border-radius: 50%;
          background: var(--gold-soft); color: var(--gold); margin-bottom: 8px;
        }
        .fh-apply-done-title { margin: 0; font-size: 16px; font-weight: 620; color: var(--text); }
        .fh-apply-done-sub { margin: 0; font-size: 14px; color: var(--text-2); }

        .fh-steps {
          list-style: none; margin: 0; padding: 22px;
          border: 1px solid var(--border); border-radius: var(--radius);
          background: var(--surface);
          display: flex; flex-direction: column; gap: 14px;
        }
        .fh-step {
          display: flex; align-items: center; gap: 11px;
          font-size: 14px; color: var(--text-2);
        }
        .fh-step-n {
          display: inline-flex; align-items: center; justify-content: center;
          width: 22px; height: 22px; flex-shrink: 0;
          border: 1px solid var(--border); border-radius: 50%;
          background: var(--bg);
          font-size: 11.5px; font-weight: 600; color: var(--text);
        }
        .tnum { font-variant-numeric: tabular-nums; }

        @media (max-width: 900px) {
          .fh-apply { grid-template-columns: 1fr; gap: 18px; margin-bottom: 44px; }
          .fh-apply-card { padding: 22px 20px; }
        }
      `}</style>
    </>
  );
}
