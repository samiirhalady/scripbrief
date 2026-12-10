# Session 1 Teacher's Crib Sheet — AI Ground Rules for Indian Markets

**Duration:** 60 minutes  
**Your Role:** AI Workflow Coach (you do NOT need to predict stocks—she brings the market context, you bring the AI discipline).  
**App Tab:** `Prompt Lab (S1)` in **Practice Mode**.

---

## Session Flow (Minute-by-Minute)

1. **0–10 min — Set Expectations & Ground Rules:**
   - Reiterate: *"We are building an AI research & discipline system for A-Group stocks—not chasing tips or 5-minute intraday predictions."*
   - Ask her to open ChatGPT in another tab so she can paste prompts live.

2. **10–25 min — The Hallucination Trap (Live Demo):**
   - Point to the **Weak "Gambling" Prompt** card in `ScripBrief`:
     > *"Should I buy RELIANCE today for 5% profit? What is its current price and target?"*
   - Explain why this fails: ChatGPT doesn't have live NSE tick data, may invent an old price, and is trained to sound helpful—so it gives a confident opinion without checking risk.

3. **25–45 min — The Grounded Analyst Formula:**
   - Switch to the **Grounded Analyst Prompt** in `ScripBrief` (Practice Mode → `RELIANCE`):
     - **Role:** Objective Indian equity analyst
     - **Hard Rule:** Cite ONLY from pasted Screener data; say *"Not provided"* if missing
     - **Output:** 3 strengths, 3 risks, and missing metrics
   - Click **Copy Prompt for ChatGPT / Gemini**, paste it into ChatGPT together, and inspect the output.
   - Repeat quickly with `HAL` from the top-bar dropdown so she sees how consistent the structure is.

4. **45–55 min — ChatGPT Custom Instructions Setup:**
   - Have her paste this into her ChatGPT Custom Instructions (or a dedicated ChatGPT Project):
     > *"When I ask about Indian stocks (NSE/BSE), never invent live prices or ratios. Always ask me for Screener.in data or official filings if missing. Present balanced bull and bear points, and remind me to check position sizing."*

5. **55–60 min — Homework:**
   - Pick 1 A-Group stock she already owns or tracks.
   - Copy its table from **Screener.in (Free)**, switch ScripBrief to **Live Mode**, paste the table into `Prompt Lab (S1)`, and run it in ChatGPT.

---

## Plain-English Stock Terms Cheat Sheet (For Your Reference)

| Term | Plain-English Meaning |
| :--- | :--- |
| **A-Group Stock** | Large, liquid blue-chip stocks on BSE/NSE (harder to manipulate). |
| **Market Cap** | Total value of the company (`Share Price × Total Shares`). |
| **P/E Ratio** | How expensive the stock is vs. its annual profit (`Price ÷ EPS`). |
| **ROCE / ROE** | How efficiently the company turns capital/equity into profit (higher is usually better). |
| **Debt-to-Equity** | Borrowed money vs. own money (lower is safer). |
| **Free Cash Flow (FCF)** | Real cash left over after expenses and capex—harder to fake than accounting profit. |
| **Promoter Pledge** | % of founder shares mortgaged for loans (0% is clean; high % is a red flag). |
| **50 / 200 DMA** | Average closing price over the last 50 or 200 trading days (shows trend). |
| **RSI (14)** | Momentum gauge (0–100). Above 70 = stretched/overbought; below 30 = oversold. |
| **Stop-Loss (SL)** | Pre-decided exit price if a trade goes wrong, to cap your loss. |
| **Position Sizing** | Exact share count so that if SL hits, you only lose 1–2% of capital. |
