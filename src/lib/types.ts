export interface RedditPost {
  id: string;
  title: string;
  selftext: string;
  subreddit: string;
  url: string;
  permalink: string;
  score: number;
  numComments: number;
  topComments: string[];
}

export interface PainPoint {
  title: string;
  description: string;
  postCount: number;
}

export interface BuyingSignal {
  title: string;
  excerpt: string;
  url: string;
  intent: string;
}

export interface KeyQuote {
  text: string;
  source: string;
  url: string;
}

export interface Opportunity {
  title: string;
  description: string;
}

export interface RankedConversation {
  title: string;
  excerpt: string;
  url: string;
  subreddit: string;
  score: number;
  relevanceScore: number;
}

export interface InsightsResult {
  painPoints: PainPoint[];
  buyingSignals: BuyingSignal[];
  opportunities: Opportunity[];
  keyQuotes: KeyQuote[];
  summary: string;
  conversations: RankedConversation[];
}

export interface StoredReport {
  id: string;
  product_description: string;
  target_audience: string;
  insights: InsightsResult;
  created_at: string;
}

export interface GenerateRequest {
  productDescription: string;
  targetAudience: string;
}
