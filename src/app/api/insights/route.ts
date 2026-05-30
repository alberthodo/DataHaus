import { NextResponse } from "next/server";
import { generateInsights } from "@/lib/generate-insights";
import type { GenerateRequest } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GenerateRequest;
    if (!body.productDescription?.trim() || !body.targetAudience?.trim()) {
      return NextResponse.json(
        { error: "Product description and target audience are required" },
        { status: 400 }
      );
    }
    const result = await generateInsights(body);
    return NextResponse.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Generation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
