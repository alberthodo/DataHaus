import type { InsightsResult } from "../types";

export function parseGeminiResponse(text: string): InsightsResult {
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("Invalid Gemini response: no JSON found");
  }
  const parsed = JSON.parse(cleaned.slice(start, end + 1));
  return {
    painPoints: parsed.painPoints ?? [],
    buyingSignals: parsed.buyingSignals ?? [],
    opportunities: parsed.opportunities ?? [],
    keyQuotes: parsed.keyQuotes ?? [],
    summary: parsed.summary ?? "",
    conversations: [],
  };
}
