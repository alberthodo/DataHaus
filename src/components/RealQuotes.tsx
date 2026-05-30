import type { KeyQuote } from "@/lib/types";

export default function RealQuotes({ items }: { items: KeyQuote[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>💬 Real Quotes from Reddit</h2>
      {items.map((q, i) => (
        <div className="card" key={i}>
          <p className="quote">&ldquo;{q.text}&rdquo;</p>
          <p className="meta">— {q.source}</p>
          {q.url && (
            <a href={q.url} target="_blank" rel="noopener noreferrer">
              Source →
            </a>
          )}
        </div>
      ))}
    </section>
  );
}
