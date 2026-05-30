import type { PainPoint } from "@/lib/types";

export default function PainPoints({ items }: { items: PainPoint[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>🔥 Top Pain Points</h2>
      {items.map((p, i) => (
        <div className="card" key={i}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          {p.postCount > 0 && (
            <p className="meta">Based on {p.postCount} related posts</p>
          )}
        </div>
      ))}
    </section>
  );
}
