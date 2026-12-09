"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitCareerAction, type ActionState } from "@/lib/actions";

const initialState: ActionState = {
  status: "idle",
  message: ""
};

const benefits = [
  {
    value: "Meleg lead is fizet",
    title: "Nem csak szerződés után",
    text: "Minden minősített meleg ügyfélért jutalék jár. Ha a lead végül lezárul, a teljes commission a tied."
  },
  {
    value: "Lezárt megbízás",
    title: "Százalékos jutalék",
    text: "A számlázott érték meghatározott százaléka jár minden ügyfél után, átláthatóan."
  },
  {
    value: "Otthonról",
    title: "Rugalmas időbeosztás",
    text: "Nincs heti óraelvárás, nincs irodai jelenlét. Eredmény-alapú együttműködés."
  },
  {
    value: "Bejáratott márka",
    title: "Sok rendezvény mögöttünk",
    text: "Premium hostess szolgáltatás Budapesten, ismert ügynökség, kész értékesítési kit."
  }
];

const quickBenefits = [
  "Minden minősített meleg lead után fizetünk, nem csak lezárt szerződés után",
  "Te keresed az ügyfelet, mi visszük a projektet",
  "Cégek, ügynökségek, eseményszervezők, expók",
  "Onboarding kit: árlista, csomagok, prezentáció"
];

const fields = [
  { name: "name", label: "Teljes név", type: "text", autoComplete: "name" },
  { name: "email", label: "Email cím", type: "email", autoComplete: "email" },
  { name: "phone", label: "Telefonszám", type: "tel", autoComplete: "tel" }
];

export default function KarrierPage() {
  const [state, action, isPending] = useActionState(submitCareerAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  const [focusedInput, setFocusedInput] = useState<string | null>(null);
  const [values, setValues] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (state.status === "success" && formRef.current) {
      formRef.current.reset();
      setValues({ name: "", email: "", phone: "" });
    }
  }, [state]);

  const handleFocus = (name: string) => setFocusedInput(name);
  const handleBlur = () => setFocusedInput(null);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const globalStyles = `
    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .karrier-floating-label {
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-2);
      font-size: 1rem;
      pointer-events: none;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .karrier-input:focus ~ .karrier-floating-label,
    .karrier-input:not(:placeholder-shown) ~ .karrier-floating-label {
      top: 14px;
      font-size: 0.75rem;
      color: var(--gold);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      transform: translateY(0);
    }
    @media (max-width: 900px) {
      .karrier-grid { grid-template-columns: 1fr !important; }
      .karrier-aside { position: static !important; }
    }
  `;

  return (
    <main className="page-grid inner-page" style={{ padding: "80px 24px" }}>
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />

      <section style={{ maxWidth: "1200px", margin: "0 auto 56px", textAlign: "center" }}>
        <p style={{ color: "var(--gold)", letterSpacing: "0.22em", fontSize: "0.75rem", textTransform: "uppercase", margin: "0 0 14px 0", fontWeight: 600 }}>
          Karrier
        </p>
        <h1 className="serif" style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 300, lineHeight: 1.05, margin: "0 0 18px 0", color: "var(--text)" }}>
          Hozz ügyfelet. <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Jutalékot</span> kapsz.
        </h1>
        <p style={{ color: "var(--text-2)", fontSize: "1.1rem", lineHeight: 1.65, margin: "0 auto", maxWidth: "680px", fontWeight: 300 }}>
          Jutalék-alapú értékesítői pozíció a Flare Hostessnél. Még a meleg leadek után is fizetünk, nem csak lezárt szerződésért.
        </p>
      </section>

      <section
        className="karrier-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.95fr)",
          gap: "56px",
          alignItems: "start",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {/* Form */}
        <div
          style={{
            background: "var(--surface))",
            border: "1px solid var(--border)",
            borderRadius: "32px",
            padding: "48px",
            
          }}
        >
          <p style={{ color: "var(--gold)", letterSpacing: "0.22em", fontSize: "0.7rem", textTransform: "uppercase", margin: "0 0 12px 0", fontWeight: 600 }}>
            Jelentkezés
          </p>
          <h2 className="serif" style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", fontWeight: 400, lineHeight: 1.15, margin: "0 0 32px 0", color: "var(--text)" }}>
            Add meg az elérhetőséged, <span style={{ color: "var(--gold)", fontStyle: "italic" }}>visszahívunk</span>.
          </h2>

          <form
            ref={formRef}
            action={action}
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {fields.map((field) => (
              <div key={field.name} style={{ position: "relative" }}>
                <input
                  className="karrier-input"
                  type={field.type}
                  name={field.name}
                  required
                  autoComplete={field.autoComplete}
                  placeholder=" "
                  value={values[field.name as keyof typeof values]}
                  onChange={handleChange}
                  onFocus={() => handleFocus(field.name)}
                  onBlur={handleBlur}
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "1px solid",
                    borderColor: focusedInput === field.name ? "var(--gold)" : "var(--border)",
                    borderRadius: "16px",
                    padding: "28px 20px 12px 20px",
                    color: "var(--text)",
                    outline: "none",
                    transition: "all 0.3s ease",
                    fontSize: "1rem",
                    boxSizing: "border-box",
                    boxShadow: focusedInput === field.name ? "inset 0 0 10px var(--gold-soft)" : "none"
                  }}
                />
                <span className="karrier-floating-label">{field.label}</span>
              </div>
            ))}

            <button
              type="submit"
              disabled={isPending}
              style={{
                marginTop: "12px",
                background: "var(--accent)",
                backgroundSize: "200% auto",
                color: "var(--bg)",
                padding: "20px",
                borderRadius: "16px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                border: "none",
                cursor: isPending ? "not-allowed" : "pointer",
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
                
                animation: isPending ? "shimmer 1.5s linear infinite" : "none",
                opacity: isPending ? 0.8 : 1
              }}
              onMouseEnter={(e) => {
                if (!isPending) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(212,175,55,0.4)";
                  e.currentTarget.style.animation = "shimmer 2s linear infinite";
                }
              }}
              onMouseLeave={(e) => {
                if (!isPending) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px var(--border)";
                  e.currentTarget.style.animation = "none";
                }
              }}
            >
              {isPending ? "Küldés…" : "Jelentkezem"}
            </button>

            {state.message && (
              <div
                style={{
                  marginTop: "8px",
                  padding: "20px",
                  borderRadius: "16px",
                  fontSize: "0.9rem",
                  textAlign: "center",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  background: state.status === "success" ? "var(--gold-soft)" : "rgba(220, 53, 69, 0.05)",
                  border: `1px solid ${state.status === "success" ? "var(--gold)" : "rgba(220, 53, 69, 0.3)"}`,
                  color: state.status === "success" ? "var(--gold)" : "#ff6b6b",
                  animation: "fadeIn 0.5s ease forwards"
                }}
              >
                {state.status === "success" && <span style={{ fontSize: "1.2rem", color: "var(--gold)" }}>✓</span>}
                {state.message}
              </div>
            )}

            <p style={{ margin: "8px 0 0", color: "var(--text-2)", fontSize: "0.8rem", lineHeight: 1.55 }}>
              Adataidat kizárólag a jelentkezés feldolgozására használjuk.
            </p>
          </form>
        </div>

        {/* Right rail benefits */}
        <aside
          className="karrier-aside"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            position: "sticky",
            top: "120px"
          }}
        >
          <div
            style={{
              padding: "36px 32px",
              borderRadius: "32px",
              border: "1px solid var(--border)",
              background: "var(--surface))",
              
            }}
          >
            <p style={{ color: "var(--gold)", letterSpacing: "0.22em", fontSize: "0.7rem", textTransform: "uppercase", margin: "0 0 14px 0", fontWeight: 600 }}>
              Miért éri meg
            </p>
            <h2 className="serif" style={{ fontSize: "clamp(1.7rem, 2.6vw, 2.2rem)", fontWeight: 400, lineHeight: 1.1, margin: "0 0 16px 0", color: "var(--text)" }}>
              Egyszerű <span style={{ color: "var(--gold)", fontStyle: "italic" }}>üzlet</span>.
            </h2>
            <p style={{ color: "var(--text-2)", fontSize: "0.98rem", lineHeight: 1.65, margin: 0 }}>
              Te hozod az ügyfelet, mi mindent megoldunk. Minden minősített meleg lead után jutalékot kapsz, a lezárt szerződés után pedig a teljes commission a tied.
            </p>
            <div style={{ display: "grid", gap: "12px", marginTop: "24px" }}>
              {quickBenefits.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--text)",
                    fontSize: "0.93rem",
                    lineHeight: 1.5
                  }}
                >
                  <span
                    style={{
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      background: "var(--surface-2)",
                      border: "1px solid var(--gold)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--gold)",
                      fontSize: "0.7rem",
                      flexShrink: 0
                    }}
                  >
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "14px"
            }}
          >
            {benefits.map((b) => (
              <article
                key={b.title}
                style={{
                  padding: "22px 20px",
                  borderRadius: "20px",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <p style={{ margin: 0, color: "var(--gold)", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 600 }}>
                  {b.value}
                </p>
                <h3 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "1rem", lineHeight: 1.2, fontWeight: 400 }}>
                  {b.title}
                </h3>
                <p style={{ margin: 0, color: "var(--text-2)", fontSize: "0.82rem", lineHeight: 1.5 }}>
                  {b.text}
                </p>
              </article>
            ))}
          </div>
        </aside>
      </section>
    </main>
  );
}
