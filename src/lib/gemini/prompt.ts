import type { RedditPost } from "../types";

export function buildAnalysisPrompt(
  product: string,
  audience: string,
  posts: RedditPost[]
): string {
  const postData = posts.map((p, i) => ({
    index: i,
    title: p.title,
    content: p.selftext.slice(0, 800),
    subreddit: p.subreddit,
    url: p.permalink,
    score: p.score,
    comments: p.topComments.slice(0, 3),
  }));

  return `You are a product intelligence analyst. Analyze Reddit conversations for a founder building a product.

PRODUCT: ${product}
TARGET AUDIENCE: ${audience}

REDDIT POSTS:
${JSON.stringify(postData, null, 2)}

Return ONLY valid JSON with this exact structure:
{
  "painPoints": [{"title": "string", "description": "string", "postCount": number}],
  "buyingSignals": [{"title": "string", "excerpt": "string", "url": "string", "intent": "string"}],
  "opportunities": [{"title": "string", "description": "string"}],
  "keyQuotes": [{"text": "string", "source": "string", "url": "string"}],
  "summary": "string (2-3 sentences about market insight)"
}

Rules:
- Cluster posts into 3-5 pain points
- Identify buying signals (people seeking tools/solutions)
- Extract 3-5 real quotes from posts/comments
- Suggest 2-4 opportunities
- Use actual URLs from the posts
- Be specific and actionable`;
}
