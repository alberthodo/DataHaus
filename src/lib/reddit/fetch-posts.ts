import type { RedditPost } from "../types";
import { getRedditToken, redditHeaders } from "./auth";
import { fetchPostComments, mapRawPost } from "./comments";

const PRESET_SUBREDDITS = [
  "startups", "Entrepreneur", "SaaS", "smallbusiness",
  "marketing", "ProductManagement", "indiehackers",
];

function buildQueries(product: string, audience: string): string[] {
  const words = `${product} ${audience}`.split(/\s+/).filter((w) => w.length > 3);
  const unique = [...new Set(words)].slice(0, 4);
  return unique.length ? unique : [product.split(/\s+/)[0] ?? "startup"];
}

async function searchReddit(query: string, limit: number): Promise<RedditPost[]> {
  const token = await getRedditToken();
  const url = `https://oauth.reddit.com/search?q=${encodeURIComponent(query)}&sort=relevance&limit=${limit}&type=link`;
  const res = await fetch(url, { headers: redditHeaders(token) });
  if (!res.ok) return [];
  const data = await res.json();
  const children = data?.data?.children ?? [];
  const posts: RedditPost[] = [];
  for (const child of children) {
    const raw = child.data;
    if (!raw?.id) continue;
    const comments = await fetchPostComments(raw.subreddit, raw.id);
    posts.push(mapRawPost(raw, comments));
  }
  return posts;
}

async function fetchFromSubreddit(
  sub: string,
  query: string,
  limit: number
): Promise<RedditPost[]> {
  const token = await getRedditToken();
  const url = `https://oauth.reddit.com/r/${sub}/search?q=${encodeURIComponent(query)}&restrict_sr=1&sort=relevance&limit=${limit}`;
  const res = await fetch(url, { headers: redditHeaders(token) });
  if (!res.ok) return [];
  const data = await res.json();
  const posts: RedditPost[] = [];
  for (const child of data?.data?.children ?? []) {
    const raw = child.data;
    if (!raw?.id) continue;
    const comments = await fetchPostComments(raw.subreddit, raw.id);
    posts.push(mapRawPost(raw, comments));
  }
  return posts;
}

export async function fetchRedditPosts(
  product: string,
  audience: string
): Promise<RedditPost[]> {
  const queries = buildQueries(product, audience);
  const seen = new Set<string>();
  const all: RedditPost[] = [];

  for (const q of queries) {
    const results = await searchReddit(q, 8);
    for (const p of results) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        all.push(p);
      }
    }
  }

  for (const sub of PRESET_SUBREDDITS.slice(0, 3)) {
    const results = await fetchFromSubreddit(sub, queries[0], 5);
    for (const p of results) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        all.push(p);
      }
    }
  }
  return all.slice(0, 25);
}
