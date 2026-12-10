# ScripBrief — A-Group Prompt Library

All prompts below are built into the **ScripBrief** app (`Settings → Prompt Registry Studio`) and work with **ChatGPT, Gemini, or Claude**.

---

## 1. Grounded Equity Analyst (Anti-Hallucination)
```text
Analyze {{TICKER}} strictly using ONLY the data pasted below.
Rules:
1. Do NOT use memory for current share price or recent earnings.
2. Highlight 3 strengths and 3 risks visible in the data.
3. List any missing metrics you would need before making a decision.

SOURCE DATA:
{{DATA}}
```

## 2. Morning TV / News Fact-Checker
```text
I heard the following morning news/headline about {{TICKER}}:
Headline: "{{HEADLINE}}"
Source: {{SOURCE}}
Official Filing / Context: {{FILING}}

Evaluate this in 4 short sections:
1. Real Trigger vs. Noise (Is this new, material information or recycled chatter?)
2. Revenue/Profit Impact Timeline (1-day sentiment vs. multi-quarter earnings impact)
3. What to Verify on BSE/NSE & Screener.in before touching the buy button
4. Top 2 Devil's Advocate reasons this could be a trap.
```

## 3. Govt Policy & Macro Impact Mapper
```text
Policy / Macro Event:
"{{POLICY_EVENT}}"

Focus Sector / Ticker (optional): {{TICKER}}

Break down:
1. First-Order Beneficiaries (which A-group sectors/businesses gain directly and why)
2. Headwinds / Losers (who faces margin pressure, higher compliance, or demand slowdown)
3. Duration Check: Is this a 1-day headline reaction or a 2-3 year structural tailwind?
4. Key execution risks (subsidy delays, capex lag, global commodity prices).
```

## 4. Screener.in Fundamental & Bear-Case Audit
```text
Review the financial data below for {{TICKER}} ({{NAME}}):

{{FINANCIAL_DATA}}

Deliver a structured 1-page brief:
1. Business Quality Snapshot (ROCE/ROE consistency, margin stability)
2. Red-Flag Scan (Debt/Equity, Free Cash Flow vs Net Profit, Promoter Pledge)
3. Valuation Sanity Check (Is current P/E justified by growth?)
4. Strongest Bear Case (3 concrete reasons NOT to buy right now)
5. Verdict: Long-Term Candidate / Watchlist / Avoid.
```

## 5. Technical Data & Overextension Check
```text
Evaluate the technical data snapshot for {{TICKER}}:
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
4. Patience Plan: Wait for pullback vs. structure confirmation.
```
