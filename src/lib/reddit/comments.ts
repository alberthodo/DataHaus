import type { RedditPost } from "../types";
import { getRedditToken, redditHeaders } from "./auth";

interface RawComment {
  body?: string;
  replies?: { data?: { children?: RawComment[] } };
}

interface RawPost {
  id: string;
  title: string;
  selftext: string;
  subreddit: string;
  url: string;
  permalink: string;
  score: number;
  num_comments: number;
}

function extractComments(children: RawComment[], limit: number): string[] {
  const out: string[] = [];
  for (const c of children) {
    if (c.body && c.body !== "[deleted]" && c.body !== "[removed]") {
      out.push(c.body.slice(0, 500));
    }
    if (out.length >= limit) break;
    const replies = c.replies?.data?.children ?? [];
    out.push(...extractComments(replies, limit - out.length));
  }
  return out.slice(0, limit);
}

export async function fetchPostComments(
  subreddit: string,
  postId: string
): Promise<string[]> {
  const token = await getRedditToken();
  const url = `https://oauth.reddit.com/r/${subreddit}/comments/${postId}.json?limit=10&depth=2`;
  const res = await fetch(url, { headers: redditHeaders(token) });
  if (!res.ok) return [];
  const data = await res.json();
  const children = data?.[1]?.data?.children ?? [];
  return extractComments(children, 5);
}

export function mapRawPost(raw: RawPost, comments: string[]): RedditPost {
  return {
    id: raw.id,
    title: raw.title,
    selftext: raw.selftext ?? "",
    subreddit: raw.subreddit,
    url: raw.url,
    permalink: `https://reddit.com${raw.permalink}`,
    score: raw.score,
    numComments: raw.num_comments,
    topComments: comments,
  };
}
