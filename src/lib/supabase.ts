import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { InsightsResult, StoredReport } from "./types";

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars missing");
  client = createClient(url, key);
  return client;
}

export async function saveReport(
  product: string,
  audience: string,
  insights: InsightsResult
): Promise<string> {
  const { data, error } = await getClient()
    .from("reports")
    .insert({
      product_description: product,
      target_audience: audience,
      insights,
    })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  return data.id;
}

export async function getReports(limit = 10): Promise<StoredReport[]> {
  const { data, error } = await getClient()
    .from("reports")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);
  return (data ?? []) as StoredReport[];
}

export async function getReportById(id: string): Promise<StoredReport | null> {
  const { data, error } = await getClient()
    .from("reports")
    .select("*")
    .eq("id", id)
    .single();
  if (error) return null;
  return data as StoredReport;
}
