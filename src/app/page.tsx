"use client";

import { useCallback, useEffect, useState } from "react";
import type { InsightsResult, StoredReport } from "@/lib/types";
import InputForm from "@/components/InputForm";
import ResultsDashboard from "@/components/ResultsDashboard";
import PastReports from "@/components/PastReports";

export default function HomePage() {
  const [product, setProduct] = useState("");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [insights, setInsights] = useState<InsightsResult | null>(null);
  const [reports, setReports] = useState<StoredReport[]>([]);

  const loadReports = useCallback(async () => {
    try {
      const res = await fetch("/api/reports");
      if (res.ok) setReports(await res.json());
    } catch {
      /* past reports are optional */
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setInsights(null);
    try {
      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productDescription: product,
          targetAudience: audience,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setInsights(data.insights);
      loadReports();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectReport = async (id: string) => {
    setError("");
    try {
      const res = await fetch(`/api/reports?id=${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");
      setProduct(data.product_description);
      setAudience(data.target_audience);
      setInsights(data.insights);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load report");
    }
  };

  return (
    <main>
      <h1>DataHaus</h1>
      <p className="subtitle">
        Reddit-powered AI analyst — discover what your customers struggle with
        and where they&apos;re talking about it.
      </p>
      <PastReports reports={reports} onSelect={handleSelectReport} />
      <InputForm
        product={product}
        audience={audience}
        onProductChange={setProduct}
        onAudienceChange={setAudience}
        onSubmit={handleGenerate}
        loading={loading}
      />
      {error && <div className="error">{error}</div>}
      {loading && <div className="loading">Fetching Reddit data and analyzing…</div>}
      {insights && !loading && <ResultsDashboard insights={insights} />}
    </main>
  );
}
