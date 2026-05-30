import type { InsightsResult, RankedConversation, RedditPost } from "../types";

const INTENT_WORDS = [
  "looking for", "recommend", "alternative", "best tool",
  "need a", "switching to", "budget for", "paying for",
  "worth it", "any suggestions", "what do you use",
];

function relevanceScore(post: RedditPost, keywords: string[]): number {
  const text = `${post.title} ${post.selftext}`.toLowerCase();
  let score = 0;
  for (const kw of keywords) {
    if (text.includes(kw.toLowerCase())) score += 2;
  }
  return score;
}

function intentScore(post: RedditPost): number {
  const text = `${post.title} ${post.selftext} ${post.topComments.join(" ")}`.toLowerCase();
  let score = 0;
  for (const phrase of INTENT_WORDS) {
    if (text.includes(phrase)) score += 3;
  }
  return score;
}

function engagementScore(post: RedditPost): number {
  return Math.log10(post.score + 1) * 2 + Math.log10(post.numComments + 1);
}

export function rankPosts(
  posts: RedditPost[],
  product: string,
  audience: string,
  insights: Omit<InsightsResult, "conversations">
): RankedConversation[] {
  const keywords = `${product} ${audience}`.split(/\s+/).filter((w) => w.length > 3);
  const signalUrls = new Set(insights.buyingSignals.map((s) => s.url));

  const ranked = posts.map((post) => {
    const rel = relevanceScore(post, keywords);
    const eng = engagementScore(post);
    const intent = intentScore(post);
    const signalBoost = signalUrls.has(post.permalink) ? 5 : 0;
    const total = rel + eng + intent + signalBoost;
    const excerpt = post.selftext.slice(0, 200) || post.topComments[0]?.slice(0, 200) || "";
    return {
      title: post.title,
      excerpt,
      url: post.permalink,
      subreddit: post.subreddit,
      score: post.score,
      relevanceScore: Math.round(total * 10) / 10,
    };
  });

  return ranked
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 10);
}
