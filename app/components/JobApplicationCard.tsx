"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { submitJobApplicationAction, type ActionState } from "@/lib/actions";
import type { JobOccurrence } from "@/lib/jobs";

const initialState: ActionState = {
  status: "idle",
  message: ""
};

export function JobApplicationCard({ job }: { job: JobOccurrence }) {
  const [state, action, isPending] = useActionState(submitJobApplicationAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
      router.refresh();
    }
  }, [router, state.status]);

  return (
    <article
      className="job-card"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "18px",
        padding: "24px",
        borderRadius: "24px",
        background: "var(--surface), rgba(6,6,6,0.88))",
        border: "1px solid var(--border)"
      }}
    >
      <div className="job-card-content" style={{ display: "grid", gap: "20px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
          <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--gold)", fontSize: "0.78rem", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            Aktív munka
          </span>
          <span style={{ padding: "8px 14px", borderRadius: "999px", background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text)", fontSize: "0.82rem" }}>
            Még {job.spotsRemaining} fő szükséges
          </span>
        </div>

        <div style={{ display: "grid", gap: "12px" }}>
          <h2 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "1.55rem", fontWeight: 400, lineHeight: 1.15 }}>
            {job.title}
          </h2>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            {job.dateLabel} · {job.timeLabel} · {job.location}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "10px"
          }}
        >
          {[
            { label: "Munkaidő", value: job.hoursLabel },
            { label: "Díjazás", value: job.payLabel },
            { label: "Létszám", value: `${job.requiredPeople} fő` }
          ].map((item) => (
            <div
              key={item.label}
              style={{
                padding: "14px 14px 12px",
                borderRadius: "16px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)"
              }}
            >
              <p style={{ margin: "0 0 6px 0", color: "var(--gold)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.16em" }}>
                {item.label}
              </p>
              <p style={{ margin: 0, color: "var(--text)", fontSize: "0.98rem", lineHeight: 1.45 }}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      <form
        className="job-card-form"
        action={action}
        ref={formRef}
        style={{
          display: "grid",
          gap: "12px",
          padding: "18px",
          borderRadius: "18px",
          background: "var(--surface-2)",
          border: "1px solid var(--border)",
          alignSelf: "start"
        }}
      >
        <input type="hidden" name="jobId" value={job.baseJobId} />
        <input type="hidden" name="occurrenceId" value={job.occurrenceId} />
        <div>
          <p style={{ margin: "0 0 6px 0", color: "var(--gold)", fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.16em" }}>
            Jelentkezés erre a munkára
          </p>
          <h3 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "1.2rem", fontWeight: 400 }}>
            Csatlakozom
          </h3>
          {job.isRecurring ? (
            <p style={{ margin: "6px 0 0 0", color: "var(--text-2)", fontSize: "0.85rem", lineHeight: 1.5 }}>
              Ismétlődő heti esemény, erre az időpontra jelentkezel.
            </p>
          ) : null}
        </div>

        {[
          { name: "name", type: "text", placeholder: "Teljes név" },
          { name: "email", type: "email", placeholder: "Email cím" },
          { name: "phone", type: "tel", placeholder: "Telefonszám" }
        ].map((field) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            required
            placeholder={field.placeholder}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "14px 16px",
              borderRadius: "12px",
              background: "transparent",
              border: "1px solid var(--border)",
              color: "var(--text)",
              outline: "none"
            }}
          />
        ))}

        <button
          type="submit"
          disabled={isPending}
          style={{
            marginTop: "4px",
            padding: "15px",
            borderRadius: "14px",
            border: "none",
            background: "var(--accent)",
            color: "var(--bg)",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: isPending ? "not-allowed" : "pointer",
            opacity: isPending ? 0.75 : 1
          }}
        >
          {isPending ? "Küldés..." : "Jelentkezem"}
        </button>

        {state.message ? (
          <div
            style={{
              padding: "14px 16px",
              borderRadius: "14px",
              background: state.status === "success" ? "var(--gold-soft)" : "rgba(220,53,69,0.08)",
              border: `1px solid ${state.status === "success" ? "var(--border)" : "rgba(220,53,69,0.22)"}`,
              color: state.status === "success" ? "var(--gold)" : "#ff8686",
              fontSize: "0.92rem",
              lineHeight: 1.5
            }}
          >
            {state.message}
          </div>
        ) : null}
      </form>
    </article>
  );
}
