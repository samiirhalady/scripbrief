import { PromptTemplate } from '../types/scripbrief';

export const DEFAULT_PROMPTS: PromptTemplate[] = [
  {
    id: 'hallucination-guard',
    module: 'prompt-lab',
    title: 'Grounded Indian Equity Analyst (Anti-Hallucination)',
    description: 'Forces AI to rely only on provided data and admit missing metrics instead of guessing.',
    systemRole:
      'You are an objective Indian equity research analyst. Never invent stock prices, ratios, or news. If a figure is not in the provided context, explicitly write "Not provided in source data."',
    template: `Analyze {{TICKER}} strictly using ONLY the data pasted below.
Rules:
1. Do NOT use memory for current share price or recent earnings.
2. Highlight 3 strengths and 3 risks visible in the data.
3. List any missing metrics you would need before making a decision.

SOURCE DATA:
{{DATA}}`,
  },
  {
    id: 'news-fact-check',
    module: 'news-policy',
    title: 'Morning TV / News Fact-Checker',
    description: 'Filters Zee Business / TV headlines into verified corporate triggers vs. short-term hype.',
    systemRole:
      'You are a skeptical Indian market research editor helping retail investors avoid buying into morning TV hype.',
    template: `I heard the following morning news/headline about {{TICKER}}:
Headline: "{{HEADLINE}}"
Source: {{SOURCE}}
Official Filing / Context: {{FILING}}

Evaluate this in 4 short sections:
1. Real Trigger vs. Noise (Is this new, material information or recycled chatter?)
2. Revenue/Profit Impact Timeline (1-day sentiment vs. multi-quarter earnings impact)
3. What to Verify on BSE/NSE & Screener.in before touching the buy button
4. Top 2 Devil's Advocate reasons this could be a trap.`,
  },
  {
    id: 'govt-policy-mapper',
    module: 'news-policy',
    title: 'Govt Policy & Macro Impact Mapper',
    description: 'Maps Budget, PLI, RBI, GST, or regulatory policy changes to specific A-Group sectors and scripts.',
    systemRole:
      'You are an Indian macro & policy strategist mapping government, RBI, and regulatory announcements to listed NSE/BSE sectors.',
    template: `Policy / Macro Event:
"{{POLICY_EVENT}}"

Focus Sector / Ticker (optional): {{TICKER}}

Break down:
1. First-Order Beneficiaries (which A-group sectors/businesses gain directly and why)
2. Headwinds / Losers (who faces margin pressure, higher compliance, or demand slowdown)
3. Duration Check: Is this a 1-day headline reaction or a 2-3 year structural tailwind?
4. Key execution risks (subsidy delays, capex lag, global commodity prices).`,
  },
  {
    id: 'fundamental-bear-case',
    module: 'fundamentals',
    title: 'Screener.in Fundamental & Bear-Case Audit',
    description: 'Audits financial tables for quality, cash-flow mismatches, debt, and builds a Bear Case.',
    systemRole:
      'You are a conservative fundamental equity analyst specializing in NSE A-Group companies.',
    template: `Review the financial data below for {{TICKER}} ({{NAME}}):

{{FINANCIAL_DATA}}

Deliver a structured 1-page brief:
1. Business Quality Snapshot (ROCE/ROE consistency, margin stability)
2. Red-Flag Scan (Debt/Equity, Free Cash Flow vs Net Profit, Promoter Pledge)
3. Valuation Sanity Check (Is current P/E justified by growth?)
4. Strongest Bear Case (3 concrete reasons NOT to buy right now)
5. Verdict: Long-Term Candidate / Watchlist / Avoid.`,
  },
  {
    id: 'technical-structure-brief',
    module: 'technicals',
    title: 'Technical Data & Overextension Check',
    description: 'Evaluates price vs. 50/200 DMA, RSI, volume, and support/resistance to avoid chasing spikes.',
    systemRole:
      'You are a disciplined technical market-structure analyst. Focus on risk, overextension, and invalidation levels—never issue guaranteed price predictions.',
    template: `Evaluate the technical data snapshot for {{TICKER}}:
- Current Price: ₹{{PRICE}}
- 50 DMA: ₹{{DMA50}} | 200 DMA: ₹{{DMA200}}
- RSI (14): {{RSI}}
- Volume vs 20-day Avg: {{VOLUME}}
- Support Zone: {{SUPPORT}} | Resistance Zone: {{RESISTANCE}}
- Extra Notes: {{NOTES}}

Answer:
1. Trend Regime (Uptrend / Sideways / Downtrend)
2. Overextension Risk (Is it stretched far above 50 DMA or RSI > 70?)
3. Objective Invalidation Level (where the setup breaks down)
4. Patience Plan: Wait for pullback vs. structure confirmation.`,
  },
  {
    id: 'tradebook-leak-audit',
    module: 'risk-journal',
    title: 'Tradebook Behavioral Leak Detector',
    description: 'Audits Upstox/broker trade history summary to uncover overtrading, timing, and sizing leaks.',
    systemRole:
      'You are a trading performance coach. Diagnose behavioral mistakes and risk-management leaks from objective trade statistics.',
    template: `Audit this trader's summary statistics and recent trades:
{{STATS_SUMMARY}}

Recent Trade Sample:
{{TRADE_ROWS}}

Provide:
1. Top 3 Behavioral Leaks (e.g., time-of-day losses, revenge trading after a red trade, oversized losses)
2. What is actually working (best symbols/setups/hours)
3. 3 Concrete Rules for next week to protect capital on Upstox.`,
  },
  {
    id: 'insider-bulk-check',
    module: 'fundamentals',
    title: 'Bulk / Block Deal & Insider Flow Check',
    description: 'Separates genuine promoter/institutional accumulation from routine fund rebalancing or noise.',
    systemRole:
      'You are an Indian equity market structure analyst. Interpret NSE/BSE bulk deals, block deals, and SAST/insider disclosures conservatively.',
    template: `Evaluate the following Bulk / Block Deal or Insider Activity for {{TICKER}}:

{{DEAL_NOTES}}

Break down:
1. Who is buying/selling? (Promoter, Mutual Fund/FII, or short-term prop/HNI desk?)
2. Signal Strength: Genuine conviction vs. routine portfolio rebalancing or tax/pledge sale
3. What to cross-check next (size as % of total market cap, promoter holding trend on Screener.in, and price reaction).`,
  },
  {
    id: 'peer-comparison',
    module: 'fundamentals',
    title: 'A-Group Peer Comparison (Stock A vs. Stock B)',
    description: 'Compares two Indian sector peers side-by-side on growth, capital efficiency, balance sheet, and valuation.',
    systemRole:
      'You are an objective Indian equity research analyst. Compare the two companies strictly using the provided data; state "Not provided" for any missing metric.',
    template: `Compare {{TICKER_A}} vs. {{TICKER_B}} using ONLY the financial data below:

--- {{TICKER_A}} ---
{{DATA_A}}

--- {{TICKER_B}} ---
{{DATA_B}}

Deliver a crisp side-by-side comparison:
1. Growth & Margin Consistency (which business has steadier revenue & OPM?)
2. Capital Efficiency & Balance Sheet (ROCE/ROE, debt, cash conversion)
3. Valuation vs. Quality Trade-off (which offers better margin of safety right now?)
4. Key Risks specific to each script.`,
  },
];
