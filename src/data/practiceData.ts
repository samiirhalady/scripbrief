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
  {
    id: 'tcs',
    ticker: 'TCS',
    exchangeTicker: 'NSE:TCS',
    name: 'Tata Consultancy Services Ltd',
    sector: 'IT Services',
    price: 4180,
    marketCapCr: 1512000,
    pe: 29.5,
    roce: 64.2,
    roe: 51.4,
    debtToEquity: 0.08,
    promoterHolding: 71.8,
    promoterPledge: 0,
    fcfCr: 44100,
    dma50: 4110,
    dma200: 4020,
    rsi14: 58,
    volumeVsAvg: '1.05x',
    supportZone: '₹4,020 – ₹4,080',
    resistanceZone: '₹4,320 – ₹4,400',
    morningNewsHeadline: 'US BFSI discretionary tech spend recovery lifts large-cap IT deal pipeline',
    morningNewsSource: 'Morning Market Desk',
    actualFilingSummary:
      'TCV deal wins remain healthy above $8.5B/quarter; North America BFSI showing early green shoots while Europe stays cautious.',
    policyTrigger: 'US Fed rate trajectory, H-1B visa norms & Rupee-USD exchange rate moves',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),164177,191754,225458,240893,251200
Operating Profit (Cr),46546,53057,59259,64296,67400
OPM %,28%,28%,26%,27%,27%
Net Profit (Cr),32562,38449,42303,46099,48200
Debt to Equity,0.09,0.09,0.08,0.08,0.08`,
  },
  {
    id: 'infy',
    ticker: 'INFY',
    exchangeTicker: 'NSE:INFY',
    name: 'Infosys Ltd',
    sector: 'IT Services',
    price: 1890,
    marketCapCr: 785000,
    pe: 27.8,
    roce: 40.2,
    roe: 31.8,
    debtToEquity: 0.09,
    promoterHolding: 14.6,
    promoterPledge: 0,
    fcfCr: 24800,
    dma50: 1845,
    dma200: 1725,
    rsi14: 60,
    volumeVsAvg: '1.18x',
    supportZone: '₹1,810 – ₹1,840',
    resistanceZone: '₹1,945 – ₹1,980',
    morningNewsHeadline: 'Infosys raises full-year constant-currency revenue guidance on AI cloud deals',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'Guidance revised upward modestly; Project Maximus margin initiatives offsetting wage hike pressure.',
    policyTrigger: 'US corporate tech capex cycle & global data-privacy/AI compliance spending',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),100472,121641,146767,153670,159800
Operating Profit (Cr),27889,31491,35130,36425,38100
OPM %,28%,26%,24%,24%,24%
Net Profit (Cr),19423,22146,24108,26248,27400
Debt to Equity,0.07,0.07,0.11,0.09,0.09`,
  },
  {
    id: 'icicibank',
    ticker: 'ICICIBANK',
    exchangeTicker: 'NSE:ICICIBANK',
    name: 'ICICI Bank Ltd',
    sector: 'Banking & Financial Services',
    price: 1315,
    marketCapCr: 926000,
    pe: 19.2,
    roce: 8.1,
    roe: 18.4,
    debtToEquity: 0.0,
    promoterHolding: 0.0,
    promoterPledge: 0,
    fcfCr: 0,
    dma50: 1285,
    dma200: 1210,
    rsi14: 62,
    volumeVsAvg: '1.12x',
    supportZone: '₹1,260 – ₹1,280',
    resistanceZone: '₹1,350 – ₹1,375',
    morningNewsHeadline: 'Private banks in focus as credit-deposit growth gap narrows',
    morningNewsSource: 'Morning Business TV',
    actualFilingSummary:
      'Consistent 15–17% loan book growth with benign credit costs and industry-leading RoA around 2.3%.',
    policyTrigger: 'RBI MPC liquidity stance & retail/SME credit risk-weight circulars',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Revenue (Cr),89163,95407,121067,159516,174200
Net Profit (Cr),18384,25110,34037,44256,47800
GNPA %,4.96%,3.60%,2.81%,2.16%,2.10%
ROE %,12.3%,14.8%,17.3%,18.9%,18.4%`,
  },
  {
    id: 'sbin',
    ticker: 'SBIN',
    exchangeTicker: 'NSE:SBIN',
    name: 'State Bank of India',
    sector: 'PSU Banking',
    price: 835,
    marketCapCr: 745000,
    pe: 10.4,
    roce: 6.9,
    roe: 18.8,
    debtToEquity: 0.0,
    promoterHolding: 57.5,
    promoterPledge: 0,
    fcfCr: 0,
    dma50: 818,
    dma200: 792,
    rsi14: 55,
    volumeVsAvg: '1.22x',
    supportZone: '₹795 – ₹810',
    resistanceZone: '₹865 – ₹885',
    morningNewsHeadline: 'PSU banks rally on treasury gains and strong corporate capex loan sanctions',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'Asset quality at multi-year best (Net NPA < 0.6%); CASA ratio steady though deposit competition remains watchable.',
    policyTrigger: 'Govt infrastructure capex, PSU dividend norms & RBI bond yield movements',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Revenue (Cr),278115,289973,350845,439189,472000
Net Profit (Cr),22405,35374,55648,67085,71400
GNPA %,4.98%,3.97%,2.78%,2.24%,2.13%
ROE %,8.9%,13.0%,18.1%,19.4%,18.8%`,
  },
  {
    id: 'bhartiartl',
    ticker: 'BHARTIARTL',
    exchangeTicker: 'NSE:BHARTIARTL',
    name: 'Bharti Airtel Ltd',
    sector: 'Telecom & Digital',
    price: 1640,
    marketCapCr: 935000,
    pe: 48.5,
    roce: 13.8,
    roe: 16.5,
    debtToEquity: 1.82,
    promoterHolding: 53.1,
    promoterPledge: 0,
    fcfCr: 29400,
    dma50: 1590,
    dma200: 1475,
    rsi14: 64,
    volumeVsAvg: '1.30x',
    supportZone: '₹1,560 – ₹1,585',
    resistanceZone: '₹1,690 – ₹1,720',
    morningNewsHeadline: 'Airtel ARPU crosses ₹235 mark as tariff hike flow-through boosts free cash flow',
    morningNewsSource: 'Morning Market Desk',
    actualFilingSummary:
      'India mobile EBITDA margin expanding steadily; 5G capex intensity moderating, enabling faster debt deleveraging.',
    policyTrigger: 'TRAI tariff/satellite spectrum policy & DoT AGR dues framework',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),100616,116547,139145,149982,161400
Operating Profit (Cr),45372,57534,71274,78292,86100
OPM %,45%,49%,51%,52%,53%
Net Profit (Cr),-12364,8305,12287,8558,16200
Debt to Equity,2.75,2.55,2.92,2.62,1.82`,
  },
  {
    id: 'lt',
    ticker: 'LT',
    exchangeTicker: 'NSE:LT',
    name: 'Larsen & Toubro Ltd',
    sector: 'Infrastructure & EPC',
    price: 3680,
    marketCapCr: 506000,
    pe: 35.8,
    roce: 14.2,
    roe: 15.6,
    debtToEquity: 1.32,
    promoterHolding: 0.0,
    promoterPledge: 0,
    fcfCr: 14900,
    dma50: 3590,
    dma200: 3540,
    rsi14: 57,
    volumeVsAvg: '1.10x',
    supportZone: '₹3,510 – ₹3,560',
    resistanceZone: '₹3,790 – ₹3,850',
    morningNewsHeadline: 'L&T bags mega domestic & Middle East power transmission EPC order',
    morningNewsSource: 'Morning Business TV',
    actualFilingSummary:
      'Order book tops ₹5 lakh Cr (~2.2x TTM revenue); execution pace strong while core EPC margins stay around 8.2–8.5%.',
    policyTrigger: 'Union Budget Central Capex outlay, National Infrastructure Pipeline & green energy grid spend',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),135979,156521,183341,221113,241500
Operating Profit (Cr),15624,18217,20753,23494,25600
OPM %,11%,12%,11%,11%,11%
Net Profit (Cr),11583,8669,10471,13059,14200
Debt to Equity,1.76,1.50,1.33,1.32,1.28`,
  },
  {
    id: 'itc',
    ticker: 'ITC',
    exchangeTicker: 'NSE:ITC',
    name: 'ITC Ltd',
    sector: 'FMCG, Hotels & Agri',
    price: 478,
    marketCapCr: 598000,
    pe: 28.4,
    roce: 36.8,
    roe: 28.2,
    debtToEquity: 0.0,
    promoterHolding: 0.0,
    promoterPledge: 0,
    fcfCr: 16200,
    dma50: 485,
    dma200: 468,
    rsi14: 46,
    volumeVsAvg: '0.95x',
    supportZone: '₹462 – ₹470',
    resistanceZone: '₹498 – ₹510',
    morningNewsHeadline: 'ITC Hotels demerger record date & FMCG rural recovery in focus',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'Cigarette volumes stable; FMCG-Others margin gradually improving while paperboards face near-term imported pulp competition.',
    policyTrigger: 'GST Council sin-tax / cigarette excise duty decisions & rural consumption stimulus',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),49273,60668,70937,70881,74500
Operating Profit (Cr),17065,20658,25704,26318,27100
OPM %,35%,34%,36%,37%,36%
Net Profit (Cr),13161,15243,19428,20751,21100
Debt to Equity,0.00,0.00,0.00,0.00,0.00`,
  },
  {
    id: 'sunpharma',
    ticker: 'SUNPHARMA',
    exchangeTicker: 'NSE:SUNPHARMA',
    name: 'Sun Pharmaceutical Industries Ltd',
    sector: 'Pharmaceuticals',
    price: 1815,
    marketCapCr: 435000,
    pe: 38.6,
    roce: 19.4,
    roe: 17.8,
    debtToEquity: 0.05,
    promoterHolding: 54.5,
    promoterPledge: 0,
    fcfCr: 9800,
    dma50: 1840,
    dma200: 1710,
    rsi14: 49,
    volumeVsAvg: '1.08x',
    supportZone: '₹1,750 – ₹1,780',
    resistanceZone: '₹1,900 – ₹1,940',
    morningNewsHeadline: 'US specialty dermatology portfolio drives Sun Pharma margin expansion',
    morningNewsSource: 'Morning Market Desk',
    actualFilingSummary:
      'Global specialty sales now >18% of revenue with strong domestic chronic therapy leadership; R&D spend ~7–8% of sales.',
    policyTrigger: 'USFDA plant inspection clearances, US tariff/pricing policy & India NLEM price caps',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),33498,38654,43886,48497,51800
Operating Profit (Cr),8491,10398,11647,13023,14400
OPM %,25%,27%,27%,27%,28%
Net Profit (Cr),2904,3273,8474,9576,11200
Debt to Equity,0.08,0.03,0.12,0.05,0.04`,
  },
  {
    id: 'bel',
    ticker: 'BEL',
    exchangeTicker: 'NSE:BEL',
    name: 'Bharat Electronics Ltd',
    sector: 'Defence Electronics',
    price: 308,
    marketCapCr: 225000,
    pe: 46.2,
    roce: 34.6,
    roe: 26.8,
    debtToEquity: 0.0,
    promoterHolding: 51.1,
    promoterPledge: 0,
    fcfCr: 4100,
    dma50: 296,
    dma200: 278,
    rsi14: 61,
    volumeVsAvg: '1.50x',
    supportZone: '₹288 – ₹295',
    resistanceZone: '₹322 – ₹330',
    morningNewsHeadline: 'BEL wins ₹3,200 Cr radar & electronic warfare order from Indian Armed Forces',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'Order book exceeds ₹74,000 Cr giving 3+ years of revenue visibility; zero debt and steady 24%+ EBITDA margins.',
    policyTrigger: 'Union Budget Defence Capital Outlay & Positive Indigenisation Lists (PIL)',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),14109,15368,17734,20268,22400
Operating Profit (Cr),3213,3341,4086,5046,5680
OPM %,23%,22%,23%,25%,25%
Net Profit (Cr),2099,2399,2984,3985,4650
Debt to Equity,0.00,0.00,0.00,0.00,0.00`,
  },
  {
    id: 'ntpc',
    ticker: 'NTPC',
    exchangeTicker: 'NSE:NTPC',
    name: 'NTPC Ltd',
    sector: 'Power & Renewables',
    price: 382,
    marketCapCr: 370000,
    pe: 17.5,
    roce: 10.6,
    roe: 13.4,
    debtToEquity: 1.44,
    promoterHolding: 51.1,
    promoterPledge: 0,
    fcfCr: 11200,
    dma50: 394,
    dma200: 376,
    rsi14: 44,
    volumeVsAvg: '1.02x',
    supportZone: '₹365 – ₹374',
    resistanceZone: '₹405 – ₹415',
    morningNewsHeadline: 'Peak power demand surge & NTPC Green capacity additions in spotlight',
    morningNewsSource: 'Morning Business TV',
    actualFilingSummary:
      'Regulated ROE model ensures predictable thermal cash flows while 60 GW renewable target drives multi-year capex.',
    policyTrigger: 'CERC tariff regulations, National Electricity Plan & Renewable Purchase Obligations',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),111531,132669,176207,178501,182400
Operating Profit (Cr),33684,40284,47760,51292,53100
OPM %,30%,30%,27%,29%,29%
Net Profit (Cr),14635,16960,17121,21332,22100
Debt to Equity,1.59,1.54,1.51,1.44,1.40`,
  },
  {
    id: 'maruti',
    ticker: 'MARUTI',
    exchangeTicker: 'NSE:MARUTI',
    name: 'Maruti Suzuki India Ltd',
    sector: 'Automobiles',
    price: 11450,
    marketCapCr: 360000,
    pe: 25.1,
    roce: 21.8,
    roe: 16.9,
    debtToEquity: 0.0,
    promoterHolding: 58.2,
    promoterPledge: 0,
    fcfCr: 12400,
    dma50: 11620,
    dma200: 12100,
    rsi14: 42,
    volumeVsAvg: '0.98x',
    supportZone: '₹11,050 – ₹11,200',
    resistanceZone: '₹11,900 – ₹12,150',
    morningNewsHeadline: 'Festive retail inventory clears up; CNG & hybrid mix cushions entry-car slowdown',
    morningNewsSource: 'Morning Market Desk',
    actualFilingSummary:
      'SUV & CNG mix keeps ASPs and margins resilient; upcoming EV launch capex funded completely from internal cash.',
    policyTrigger: 'Hybrid/EV GST rate parity discussions & CAFE-3 fuel-efficiency norms',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Sales (Cr),70372,88330,117571,141858,147200
Operating Profit (Cr),5412,5706,11011,16401,17300
OPM %,8%,6%,9%,12%,12%
Net Profit (Cr),4389,3880,8211,13488,14300
Debt to Equity,0.01,0.01,0.02,0.00,0.00`,
  },
  {
    id: 'bajfinance',
    ticker: 'BAJFINANCE',
    exchangeTicker: 'NSE:BAJFINANCE',
    name: 'Bajaj Finance Ltd',
    sector: 'NBFC & Consumer Finance',
    price: 6890,
    marketCapCr: 426000,
    pe: 27.6,
    roce: 11.8,
    roe: 20.5,
    debtToEquity: 3.85,
    promoterHolding: 54.7,
    promoterPledge: 0,
    fcfCr: 0,
    dma50: 6780,
    dma200: 6840,
    rsi14: 53,
    volumeVsAvg: '1.14x',
    supportZone: '₹6,620 – ₹6,700',
    resistanceZone: '₹7,120 – ₹7,250',
    morningNewsHeadline: 'Bajaj Finance AUM grows 28% YoY; credit cost guidance watched closely',
    morningNewsSource: 'Zee Business Morning Call',
    actualFilingSummary:
      'Strong customer franchise and AUM growth; slight uptick in rural/unsecured stage-2 delinquencies requires monitoring.',
    policyTrigger: 'RBI unsecured lending norms, repo rate cuts & NBFC liquidity rules',
    screenerCsv: `Metric,FY21,FY22,FY23,FY24,TTM
Revenue (Cr),26668,31632,41406,54969,62100
Net Profit (Cr),4420,7028,11508,14451,15600
GNPA %,1.79%,1.60%,0.94%,0.85%,1.06%
ROE %,12.8%,17.4%,23.5%,22.1%,20.5%`,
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
2026-11-25,10:05,HAL,BUY,25,4310,3400,Policy + Support
2026-11-26,09:20,BEL,BUY,200,312,-950,Morning TV Spike
2026-11-27,10:40,ICICIBANK,BUY,50,1302,2200,Fundamental Pullback
2026-11-28,11:25,TCS,BUY,15,4140,1950,Support Bounce`;
