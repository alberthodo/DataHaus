import type { Opportunity } from "@/lib/types";

interface Props {
  summary: string;
  opportunities: Opportunity[];
}

export default function OpportunitySummary({ summary, opportunities }: Props) {
  if (!summary && !opportunities.length) return null;
  return (
    <section>
      <h2>🧠 Opportunity Summary</h2>
      {summary && (
        <div className="card">
          <p>{summary}</p>
        </div>
      )}
      {opportunities.map((o, i) => (
        <div className="card" key={i}>
          <h3>{o.title}</h3>
          <p>{o.description}</p>
        </div>
      ))}
    </section>
  );
}
