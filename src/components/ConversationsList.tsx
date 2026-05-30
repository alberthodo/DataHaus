import type { RankedConversation } from "@/lib/types";

export default function ConversationsList({
  items,
}: {
  items: RankedConversation[];
}) {
  const top = items.slice(0, 5);
  if (!top.length) return null;
  return (
    <section>
      <h2>🔗 Conversations to Join</h2>
      {top.map((c, i) => (
        <div className="card" key={i}>
          <h3>
            {c.title}
            <span className="badge">r/{c.subreddit}</span>
          </h3>
          <p>{c.excerpt}</p>
          <p className="meta">
            Score: {c.score} · Relevance: {c.relevanceScore}
          </p>
          <a href={c.url} target="_blank" rel="noopener noreferrer">
            Join conversation →
          </a>
        </div>
      ))}
    </section>
  );
}
