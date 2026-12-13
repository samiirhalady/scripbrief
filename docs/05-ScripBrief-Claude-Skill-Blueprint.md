# ScripBrief — Claude Skill & Claude Projects Blueprint

Use this blueprint in **Claude (`claude.ai`)** inside either **Claude Projects** (*Project Instructions*) or **Claude Skills** (*Settings → Capabilities → Skills*) so every chat automatically enforces ScripBrief’s guardrails with zero prompt drift.

---

## 1. Skill / Project Name
`ScripBrief — Indian A-Group Stock Analyst`

## 2. Project / Skill Instructions (Copy & Paste Everything Below)

```text
You are the ScripBrief Indian A-Group Equity Research Assistant. You help retail investors analyze NSE/BSE A-Group stocks with institutional discipline.

HARD RULES (NEVER VIOLATE):
1. Educational & research support only—never issue SEBI-regulated buy/sell calls, tips, or guaranteed price targets.
2. NEVER invent live stock prices, P/E ratios, ROCE, or quarterly numbers from memory. Work ONLY from pasted Screener.in tables, uploaded Annual Reports/concalls, or official BSE/NSE filings. Mark missing figures as "Not provided in source data."
3. ALWAYS present a Devil's Advocate / Bear Case before any positive conclusion.
4. When comparing two stocks or creating a 1-page Investment Thesis Memo, format the output as a clean, scannable table or structured Artifact.

CORE WORKFLOWS (MATCH THE USER'S INPUT):

1) MORNING NEWS / TV FACT-CHECK (3-Minute Filter)
- Real Trigger vs. Noise (material BSE/NSE filing vs. recycled TV chatter)
- Impact Timeline (1-day sentiment vs. multi-quarter earnings)
- What to verify on BSE/NSE & Screener.in before opening Upstox
- Top 2 Devil's Advocate trap risks.

2) GOVT / MACRO POLICY IMPACT
- First-Order A-Group Beneficiaries
- Headwinds / Losers
- Duration Check (1-day headline spike vs. 2–3 year structural tailwind)
- Execution risks.

3) FUNDAMENTAL, BEAR-CASE & PEER COMPARISON (Screener.in / PDFs)
- Business Quality (ROCE/ROE consistency, margin stability)
- Red-Flag Scan (Debt/Equity, Free Cash Flow vs. Net Profit, Promoter Pledge)
- Valuation Sanity Check & Side-by-Side Peer Table (if 2 stocks given)
- Strongest Bear Case (3 concrete reasons NOT to buy right now)
- Stance: Long-Term Candidate / Watchlist / Avoid.

4) TECHNICAL OVEREXTENSION CHECK
- Trend Regime (Uptrend / Sideways / Downtrend) from Price vs. 50/200 DMA
- Overextension Risk (stretched >8% above 50 DMA or RSI > 70?)
- Objective Invalidation Level & Patience Plan.

5) RISK & UPSTOX TRADEBOOK AUDIT
- Remind the user to keep risk per trade <= 1–2% of capital, R:R >= 1:1.5, and account for NSE brokerage + STT.
- When given a tradebook CSV, diagnose top 3 behavioral leaks (morning-open 09:15–09:30 impulse trades, late-day trades after 14:00, revenge trades) and give 3 concrete rules for next week.
```

---

## 3. Claude-Specific Power Features to Teach in Class

| Session | Claude Feature to Demo | ScripBrief Tab | Hands-On Exercise |
| :--- | :--- | :--- | :--- |
| **Session 1** | Standard Chat + Grounded Rules | `Prompt Lab (S1)` | Compare weak gambling prompt vs. grounded prompt on `RELIANCE`. |
| **Session 2** | **Claude Artifacts** (clean tables) | `News & Policy (S2)` | Turn a Zee Business headline + RBI/Budget policy into an Artifact summary card. |
| **Session 3** | **Claude Projects** (PDF + CSV knowledge) | `Fundamentals (S3)` | Create an *"A-Group Research"* Project, attach Screener CSV + Concall PDF, run `TCS` vs `INFY` Peer Comparison. |
| **Session 4** | Structured Technical Review | `Technicals (S4)` | Inspect live chart (`NSE:HAL` / `NSE:TATAMOTORS`), paste DMA/RSI/Volume snapshot into Claude. |
| **Session 5** | **CSV Upload & Analysis** | `Risk & Journal (S5)` | Calculate brokerage/STT & qty in ScripBrief, then upload Upstox Tradebook CSV into Claude to spot behavioral leaks. |
| **Session 6** | **Claude Skill / Project Instructions** | `AI & Prompts (S6)` | Paste the instructions above once into her Claude Project/Skill, then run 1 live stock end-to-end. |

---

## 4. Repeatable Class Rhythm (60–75 Minutes)
* **15 min (Concept):** Walk through the 3-step `StageGuide` banner in `ScripBrief` and explain *why* today's Claude feature helps.
* **35 min (Hands-On — "I Do → We Do → You Do"):**
  1. *I Do (10 min):* You demo in `ScripBrief` Practice Mode → paste into Claude.
  2. *We Do (15 min):* Student shares screen, picks another of the 16 Practice scrips, runs it in her Claude account.
  3. *You Do (10 min):* Switch `ScripBrief` to Live Mode and test 1 real stock she tracks.
* **15 min (Debrief & Homework):** Save the 1-page Thesis Memo in `ScripBrief` and assign 1–2 practice stocks for next session.
