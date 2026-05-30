import { GoogleGenerativeAI } from "@google/generative-ai";
import type { InsightsResult, RedditPost } from "../types";
import { buildAnalysisPrompt } from "./prompt";
import { parseGeminiResponse } from "./parse";

export async function analyzeWithGemini(
  product: string,
  audience: string,
  posts: RedditPost[]
): Promise<Omit<InsightsResult, "conversations">> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");

  const genAI = new GoogleGenerativeAI(key);
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  const prompt = buildAnalysisPrompt(product, audience, posts);

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return parseGeminiResponse(text);
}
