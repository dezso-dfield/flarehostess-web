"use client";

import { useMemo, useState } from "react";
import { JobApplicationCard } from "@/app/components/JobApplicationCard";
import type { JobOccurrence } from "@/lib/jobs";

export function JobsBoard({ jobs }: { jobs: JobOccurrence[] }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedPay, setSelectedPay] = useState("all");
  const [selectedShift, setSelectedShift] = useState("all");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (selectedDate && job.dateISO !== selectedDate) {
        return false;
      }

      if (selectedPay === "2000" && !job.payLabel.includes("2000")) {
        return false;
      }

      if (selectedPay === "2200plus") {
        const numericRate = Number.parseInt(job.payLabel, 10);
        if (Number.isNaN(numericRate) || numericRate < 2200) {
          return false;
        }
      }

      if (selectedShift !== "all" && job.shiftBand !== selectedShift) {
        return false;
      }

      return true;
    });
  }, [jobs, selectedDate, selectedPay, selectedShift]);

  return (
    <section style={{ display: "grid", gap: "20px" }}>
      <div
        className="content-section"
        style={{
          padding: "16px 18px",
          display: "grid",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "end" }}>
          <label style={{ display: "grid", gap: "6px", minWidth: "180px", flex: "1 1 180px" }}>
            <span style={{ color: "var(--gold)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Dátum
            </span>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              style={{
                minHeight: "42px",
                padding: "10px 12px",
                borderRadius: "12px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                color: "var(--text)"
              }}
            />
          </label>

          <label style={{ display: "grid", gap: "6px", minWidth: "170px", flex: "1 1 170px" }}>
            <span style={{ color: "var(--gold)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Díjazás
            </span>
            <select
              value={selectedPay}
              onChange={(event) => setSelectedPay(event.target.value)}
              style={{
                minHeight: "42px",
                padding: "10px 12px",
                borderRadius: "12px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                color: "var(--text)"
              }}
            >
              <option value="all">Összes</option>
              <option value="2000">2000 Ft / óra</option>
              <option value="2200plus">2200+ Ft / óra</option>
            </select>
          </label>

          <label style={{ display: "grid", gap: "6px", minWidth: "170px", flex: "1 1 170px" }}>
            <span style={{ color: "var(--gold)", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Idősáv
            </span>
            <select
              value={selectedShift}
              onChange={(event) => setSelectedShift(event.target.value)}
              style={{
                minHeight: "42px",
                padding: "10px 12px",
                borderRadius: "12px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
                color: "var(--text)"
              }}
            >
              <option value="all">Mindegyik</option>
              <option value="reggel">Reggel</option>
              <option value="napközben">Napközben</option>
              <option value="este">Este</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setSelectedDate("");
              setSelectedPay("all");
              setSelectedShift("all");
            }}
            style={{
              minHeight: "42px",
              padding: "0 14px",
              borderRadius: "12px",
              border: "1px solid var(--border)",
              background: "var(--surface-2)",
              color: "var(--text)"
            }}
          >
            Szűrők törlése
          </button>
        </div>
      </div>

      {filteredJobs.length > 0 ? (
        <div
          className="jobs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "20px"
          }}
        >
          {filteredJobs.map((job) => (
            <JobApplicationCard key={job.occurrenceId} job={job} />
          ))}
        </div>
      ) : (
        <section
          className="content-section"
          style={{
            padding: "40px 32px",
            display: "grid",
            gap: "10px",
            textAlign: "center"
          }}
        >
          <p className="section-label" style={{ margin: 0, color: "var(--gold)" }}>Nincs találat</p>
          <h2 className="serif" style={{ margin: 0, color: "var(--text)", fontSize: "1.8rem", fontWeight: 400 }}>
            Ehhez a szűréshez most nincs megjeleníthető munka.
          </h2>
          <p style={{ margin: 0, color: "var(--text-2)", fontSize: "0.96rem", lineHeight: 1.6 }}>
            Próbálj más dátumot, díjazást vagy idősávot választani.
          </p>
        </section>
      )}
    </section>
  );
}
