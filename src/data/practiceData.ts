import { PracticeCaseStudy } from '../types/scripbrief';

export const PRACTICE_CASES: PracticeCaseStudy[] = [
  {
    id: 'reliance',
    ticker: 'RELIANCE',
    exchangeTicker: 'NSE:RELIANCE',
    name: 'Reliance Industries Ltd',
    sector: 'Energy, Retail & Digital',
    price: 1295,
    marketCapCr: 1752000,
    pe: 25.4,
    roce: 9.8,
    roe: 9.2,
    debtToEquity: 0.41,
    promoterHolding: 50.3,
    promoterPledge: 0,
    fcfCr: 18400,
    dma50: 1272,
    dma200: 1310,
    rsi14: 54,
    volumeVsAvg: '1.15x',
    supportZone: '₹1,240 – ₹1,260',
    resistanceZone: '₹1,330 – ₹1,355',
    morningNewsHeadline: 'Big tariff hike tailwind & new energy capex update could spark rally in Reliance',
    morningNewsSource: 'Morning Business TV',
    actualFilingSummary:
      'Quarterly filing confirms steady Jio ARPU improvement and retail store rationalization; new energy gigafactory commissioning remains phased over next 4–6 quarters.',
    policyTrigger: 'Green Hydrogen / Solar PLI incentives & telecom spectrum policy updates',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),466924,699962,877835,901064,932400
Operating Profit (Cr),80737,110460,142162,162233,167800
OPM %,17%,16%,16%,18%,18%
Net Profit (Cr),53739,67845,73670,79020,81200
Debt to Equity,0.36,0.34,0.44,0.41,0.41`,
  },
  {
    id: 'hal',
    ticker: 'HAL',
    exchangeTicker: 'NSE:HAL',
    name: 'Hindustan Aeronautics Ltd',
    sector: 'Aerospace & Defence',
    price: 4320,
    marketCapCr: 288900,
    pe: 36.2,
    roce: 38.5,
    roe: 28.9,
    debtToEquity: 0.0,
    promoterHolding: 71.6,
    promoterPledge: 0,
    fcfCr: 6150,
    dma50: 4180,
    dma200: 4410,
    rsi14: 63,
    volumeVsAvg: '1.65x',
    supportZone: '₹4,050 – ₹4,120',
    resistanceZone: '₹4,480 – ₹4,560',
    morningNewsHeadline: 'Defence Ministry clears ₹25,000 Cr indigenous aircraft & engine procurement',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'DAC AoN (Acceptance of Necessity) approved; actual order conversion and revenue recognition typically span 18–36 months based on engine delivery schedules.',
    policyTrigger: 'Union Budget Defence Capex allocation & Atmanirbhar Bharat indigenization list',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),22755,24620,26928,30381,31950
Operating Profit (Cr),5360,5409,6679,9741,10210
OPM %,24%,22%,25%,32%,32%
Net Profit (Cr),3246,5080,5828,7621,7980
Debt to Equity,0.00,0.00,0.00,0.00,0.00`,
  },
  {
    id: 'hdfcbank',
    ticker: 'HDFCBANK',
    exchangeTicker: 'NSE:HDFCBANK',
    name: 'HDFC Bank Ltd',
    sector: 'Banking & Financial Services',
    price: 1765,
    marketCapCr: 1345000,
    pe: 19.6,
    roce: 7.4,
    roe: 16.2,
    debtToEquity: 0.0,
    promoterHolding: 0.0,
    promoterPledge: 0,
    fcfCr: 0,
    dma50: 1720,
    dma200: 1645,
    rsi14: 61,
    volumeVsAvg: '1.25x',
    supportZone: '₹1,700 – ₹1,720',
    resistanceZone: '₹1,805 – ₹1,830',
    morningNewsHeadline: 'RBI CRR cut chatter boosts private banking pack ahead of policy meet',
    morningNewsSource: 'Morning Market Desk',
    actualFilingSummary:
      'CD ratio normalizing steadily post-merger; deposit growth outpacing loan growth to protect Net Interest Margins (NIMs).',
    policyTrigger: 'RBI MPC Repo Rate / CRR liquidity stance & unsecured lending risk-weight norms',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Revenue (Cr),128552,135936,170754,283649,310400
Net Profit (Cr),31833,38053,45997,64062,68500
GNPA %,1.32%,1.17%,1.12%,1.24%,1.33%
ROE %,16.6%,16.7%,17.0%,16.1%,16.2%`,
  },
  {
    id: 'tatamotors',
    ticker: 'TATAMOTORS',
    exchangeTicker: 'NSE:TATAMOTORS',
    name: 'Tata Motors Ltd',
    sector: 'Automobiles & EV',
    price: 810,
    marketCapCr: 298000,
    pe: 9.8,
    roce: 20.1,
    roe: 28.4,
    debtToEquity: 1.15,
    promoterHolding: 42.6,
    promoterPledge: 0,
    fcfCr: 26900,
    dma50: 845,
    dma200: 935,
    rsi14: 38,
    volumeVsAvg: '1.40x',
    supportZone: '₹775 – ₹790',
    resistanceZone: '₹850 – ₹875',
    morningNewsHeadline: 'Global luxury auto demand slowdown weighs on JLR wholesale numbers',
    morningNewsSource: 'Morning Business TV',
    actualFilingSummary:
      'JLR wholesale mix remains skewed toward high-margin Range Rover/Defender; domestic PV/EV facing sharper competition and discounting.',
    policyTrigger: 'PM E-DRIVE EV subsidy scheme & US/EU auto import tariff developments',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),249795,278454,345967,437928,441200
Operating Profit (Cr),30555,24799,31816,59538,57900
OPM %,12%,9%,9%,14%,13%
Net Profit (Cr),-13395,-11309,2690,31807,30400
Debt to Equity,2.57,3.14,2.76,1.15,1.08`,
  },
];

export const SAMPLE_TRADEBOOK_CSV = `date,time,symbol,side,qty,price,pnl,tag
2026-11-18,09:22,RELIANCE,BUY,50,1285,-1450,Morning TV Spike
2026-11-18,10:15,HAL,BUY,20,4290,2600,Fundamental Pullback
2026-11-19,09:18,TATAMOTORS,BUY,100,825,-1900,Morning TV Spike
2026-11-19,14:42,TATAMOTORS,BUY,150,812,-2250,Revenge Trade
2026-11-20,10:35,HDFCBANK,BUY,60,1745,3100,Support Bounce
2026-11-21,11:10,INFY,BUY,40,1855,1800,Technical Breakout
2026-11-22,14:55,RELIANCE,BUY,80,1298,-1750,Late Day Impulse
2026-11-25,10:05,HAL,BUY,25,4310,3400,Policy + Support`;
