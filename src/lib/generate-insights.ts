import { analyzeWithGemini } from "@/lib/gemini/analyze";
import { fetchRedditPosts } from "@/lib/reddit/fetch-posts";
import { rankPosts } from "@/lib/ranking/rank-posts";
import { saveReport } from "@/lib/supabase";
import type { GenerateRequest, InsightsResult } from "@/lib/types";

export async function generateInsights(
  req: GenerateRequest
): Promise<{ id: string; insights: InsightsResult }> {
  const { productDescription, targetAudience } = req;
  const posts = await fetchRedditPosts(productDescription, targetAudience);

  if (posts.length === 0) {
    throw new Error("No Reddit posts found. Try different keywords.");
  }

  const analysis = await analyzeWithGemini(
    productDescription,
    targetAudience,
    posts
  );

  const conversations = rankPosts(
    posts,
    productDescription,
    targetAudience,
    analysis
  );

  const insights: InsightsResult = { ...analysis, conversations };
  const id = await saveReport(productDescription, targetAudience, insights);
  return { id, insights };
}
