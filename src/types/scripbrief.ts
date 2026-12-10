export type AppMode = 'practice' | 'live';

export type NavSection =
  | 'overview'
  | 'prompt-lab'
  | 'news-policy'
  | 'fundamentals'
  | 'technicals'
  | 'risk-journal'
  | 'settings';

export type AIProviderId = 'copy' | 'openai' | 'gemini' | 'anthropic' | 'custom';

export interface AIConfig {
  provider: AIProviderId;
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export interface PromptTemplate {
  id: string;
  module: NavSection;
  title: string;
  description: string;
  systemRole: string;
  template: string;
}

export interface PracticeCaseStudy {
  id: string;
  ticker: string;
  exchangeTicker: string;
  name: string;
  sector: string;
  price: number;
  marketCapCr: number;
  pe: number;
  roce: number;
  roe: number;
  debtToEquity: number;
  promoterHolding: number;
  promoterPledge: number;
  fcfCr: number;
  dma50: number;
  dma200: number;
  rsi14: number;
  volumeVsAvg: string;
  supportZone: string;
  resistanceZone: string;
  morningNewsHeadline: string;
  morningNewsSource: string;
  actualFilingSummary: string;
  policyTrigger: string;
  screenerCsv: string;
}

export interface TradeRow {
  date: string;
  time: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  qty: number;
  price: number;
  pnl: number;
  tag?: string;
}

export interface SavedThesis {
  id: string;
  createdAt: string;
  mode: AppMode;
  ticker: string;
  verdict: 'Watchlist' | 'Long-Term' | 'Avoid';
  summary: string;
  bearCase: string;
}
