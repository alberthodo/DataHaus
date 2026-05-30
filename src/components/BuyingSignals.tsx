import type { BuyingSignal } from "@/lib/types";

export default function BuyingSignals({ items }: { items: BuyingSignal[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>💰 Buying Signals</h2>
      {items.map((s, i) => (
        <div className="card" key={i}>
          <h3>{s.title}</h3>
          <p>{s.excerpt}</p>
          <p className="meta">Intent: {s.intent}</p>
          {s.url && (
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              View thread →
            </a>
          )}
        </div>
      ))}
    </section>
  );
}
