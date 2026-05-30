import type { InsightsResult } from "@/lib/types";
import PainPoints from "./PainPoints";
import BuyingSignals from "./BuyingSignals";
import RealQuotes from "./RealQuotes";
import OpportunitySummary from "./OpportunitySummary";
import ConversationsList from "./ConversationsList";

export default function ResultsDashboard({
  insights,
}: {
  insights: InsightsResult;
}) {
  return (
    <div>
      <OpportunitySummary
        summary={insights.summary}
        opportunities={insights.opportunities}
      />
      <PainPoints items={insights.painPoints} />
      <BuyingSignals items={insights.buyingSignals} />
      <RealQuotes items={insights.keyQuotes} />
      <ConversationsList items={insights.conversations} />
    </div>
  );
}
