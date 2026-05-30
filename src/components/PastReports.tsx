"use client";

import type { StoredReport } from "@/lib/types";

interface Props {
  reports: StoredReport[];
  onSelect: (id: string) => void;
}

export default function PastReports({ reports, onSelect }: Props) {
  if (!reports.length) return null;
  return (
    <section>
      <h2>Past Reports</h2>
      <div className="past-reports">
        {reports.map((r) => (
          <button key={r.id} onClick={() => onSelect(r.id)} type="button">
            {r.product_description.slice(0, 40)}
            {r.product_description.length > 40 ? "…" : ""}
          </button>
        ))}
      </div>
    </section>
  );
}
