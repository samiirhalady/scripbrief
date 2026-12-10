import { useState } from 'react';
import { Upload, AlertTriangle, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { AIConfig, AppMode, PromptTemplate } from '../../types/scripbrief';
import { SAMPLE_TRADEBOOK_CSV } from '../../data/practiceData';
import { auditTradebook, parseTradebookCsv } from '../../lib/parsers';
import { interpolatePrompt } from '../../lib/aiAdapter';
import { AIPromptRunner } from '../AIPromptRunner';
import { StageGuide } from '../StageGuide';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Select, Textarea } from '../ui/input';
import { Badge } from '../ui/badge';

interface RiskJournalModuleProps {
  mode: AppMode;
  aiConfig: AIConfig;
  promptTemplate: PromptTemplate;
}

export function RiskJournalModule({ mode, aiConfig, promptTemplate }: RiskJournalModuleProps) {
  const [capital, setCapital] = useState('200000');
  const [riskPct, setRiskPct] = useState('1');
  const [entryPrice, setEntryPrice] = useState('1295');
  const [stopLoss, setStopLoss] = useState('1265');
  const [targetPrice, setTargetPrice] = useState('1355');
  const [tradeType, setTradeType] = useState<'intraday' | 'delivery'>('intraday');
  const [tradeCsv, setTradeCsv] = useState(SAMPLE_TRADEBOOK_CSV);

  const capNum = Number(capital) || 0;
  const riskNum = Number(riskPct) || 0;
  const entryNum = Number(entryPrice) || 0;
  const slNum = Number(stopLoss) || 0;
  const targetNum = Number(targetPrice) || 0;

  const maxRiskRupees = (capNum * riskNum) / 100;
  const riskPerShare = Math.abs(entryNum - slNum);
  const rewardPerShare = Math.abs(targetNum - entryNum);
  const recommendedQty = riskPerShare > 0 ? Math.floor(maxRiskRupees / riskPerShare) : 0;
  const positionValue = recommendedQty * entryNum;
  const rrRatio = riskPerShare > 0 ? rewardPerShare / riskPerShare : 0;
  const riskRuleOk = riskNum <= 2 && rrRatio >= 1.5 && riskPerShare > 0;

  // Estimated Indian Equity Charges (NSE + Upstox/Discount Broker)
  const buyTurnover = recommendedQty * entryNum;
  const sellTurnover = recommendedQty * (targetNum > 0 ? targetNum : entryNum);
  const totalTurnover = buyTurnover + sellTurnover;
  const brokerage =
    tradeType === 'intraday'
      ? Math.min(20, buyTurnover * 0.0005) + Math.min(20, sellTurnover * 0.0005)
      : Math.min(20, buyTurnover * 0.001) + Math.min(20, sellTurnover * 0.001);
  const stt = tradeType === 'intraday' ? sellTurnover * 0.00025 : totalTurnover * 0.001;
  const exchangeTxn = totalTurnover * 0.0000297;
  const sebiCharges = totalTurnover * 0.000001;
  const stampDuty = tradeType === 'intraday' ? buyTurnover * 0.00003 : buyTurnover * 0.00015;
  const gst = (brokerage + exchangeTxn + sebiCharges) * 0.18;
  const totalCharges = recommendedQty > 0 ? brokerage + stt + exchangeTxn + sebiCharges + stampDuty + gst : 0;
  const breakevenPerShare = recommendedQty > 0 ? totalCharges / recommendedQty : 0;
  const grossTargetProfit = recommendedQty * rewardPerShare;
  const netTargetProfit = grossTargetProfit - totalCharges;

  const activeCsv = mode === 'practice' ? SAMPLE_TRADEBOOK_CSV : tradeCsv;
  const trades = parseTradebookCsv(activeCsv);
  const summary = auditTradebook(trades);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setTradeCsv(String(reader.result ?? ''));
      toast.success(`Loaded tradebook (${file.name}) and updated leak stats below.`);
    };
    reader.readAsText(file);
  };

  const statsText = `Total Trades: ${summary.totalTrades} | Win Rate: ${summary.winRate}% | Net P&L: ₹${summary.netPnl} | Avg Win: ₹${summary.avgWin} | Avg Loss: ₹${summary.avgLoss} | 09:15-09:30 P&L: ₹${summary.morningImpulsePnl} | After 14:00 P&L: ₹${summary.lateDayPnl}`;
  const generatedPrompt = interpolatePrompt(promptTemplate.template, {
    STATS_SUMMARY: statsText,
    TRADE_ROWS: activeCsv.split('\n').slice(0, 25).join('\n'),
  });

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 5"
        goal="Size every trade by stop-loss math and audit past Upstox trades for behavioral leaks"
        steps={[
          'Enter your capital, max risk % (1–2%), entry, and stop-loss to see exact share quantity.',
          'Review the Tradebook Audit below (in Live Mode, upload your Upstox/broker CSV export).',
          'Run the Behavioral Leak Detector prompt to get 3 concrete rules for next week.',
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Pre-Trade Risk & Position-Sizing Gate</CardTitle>
              <CardDescription className="mt-1">
                Calculate exact share quantity before placing any order in Upstox.
              </CardDescription>
            </div>
            <Badge variant={riskRuleOk ? 'success' : 'danger'}>
              {riskRuleOk ? 'Risk Gate: PASS' : 'Risk Gate: CAUTION'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <div>
              <Label htmlFor="rk-type">Trade Type</Label>
              <Select
                id="rk-type"
                value={tradeType}
                onChange={(e) => setTradeType(e.target.value as 'intraday' | 'delivery')}
              >
                <option value="intraday">Intraday Equity</option>
                <option value="delivery">Delivery Equity</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="rk-cap">Trading Capital (₹)</Label>
              <Input
                id="rk-cap"
                type="number"
                className="tabular-nums"
                value={capital}
                onChange={(e) => setCapital(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rk-pct">Max Risk / Trade (%)</Label>
              <Input
                id="rk-pct"
                type="number"
                step="0.25"
                className="tabular-nums"
                value={riskPct}
                onChange={(e) => setRiskPct(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rk-entry">Entry Price (₹)</Label>
              <Input
                id="rk-entry"
                type="number"
                className="tabular-nums"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rk-sl">Stop-Loss (₹)</Label>
              <Input
                id="rk-sl"
                type="number"
                className="tabular-nums"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="rk-tgt">Target Price (₹)</Label>
              <Input
                id="rk-tgt"
                type="number"
                className="tabular-nums"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
            <div>
              <div className="text-xs text-slate-500">Recommended Qty</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                {recommendedQty} shares
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Max Loss if SL Hits</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-rose-700">
                ₹{Math.round(maxRiskRupees).toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Capital Deployed</div>
              <div className="mt-1 text-xl font-bold tabular-nums text-slate-900">
                ₹{Math.round(positionValue).toLocaleString('en-IN')}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Risk : Reward</div>
              <div className="mt-1 flex items-center gap-2 text-xl font-bold tabular-nums text-slate-900">
                1 : {rrRatio.toFixed(2)}
                {riskRuleOk ? (
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-4 rounded-lg border border-stone-200 bg-[#FAF8F5] p-4 sm:grid-cols-3">
            <div>
              <div className="text-xs text-slate-500">Est. Brokerage + STT + Taxes</div>
              <div className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                ₹{Math.round(totalCharges).toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500">
                Round-trip ({tradeType === 'intraday' ? 'Intraday' : 'Delivery'} NSE estimate)
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Breakeven Move Needed</div>
              <div className="mt-1 text-base font-semibold tabular-nums text-slate-900">
                +₹{breakevenPerShare.toFixed(2)} / share
              </div>
              <div className="text-[11px] text-slate-500">
                {entryNum > 0 ? `${((breakevenPerShare / entryNum) * 100).toFixed(2)}% just to break even` : '—'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">Net Target Profit (After Charges)</div>
              <div
                className={`mt-1 text-base font-semibold tabular-nums ${
                  netTargetProfit >= 0 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                ₹{Math.round(netTargetProfit).toLocaleString('en-IN')}
              </div>
              <div className="text-[11px] text-slate-500">
                Gross: ₹{Math.round(grossTargetProfit).toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Upstox / Broker Tradebook Audit</CardTitle>
              <CardDescription className="mt-1">
                {mode === 'practice'
                  ? 'Practice tradebook loaded showing classic morning-TV spike & revenge-trade leaks.'
                  : 'Upload your Upstox, Zerodha, or Dhan tradebook CSV to audit behavioral patterns.'}
              </CardDescription>
            </div>
            {mode === 'live' && (
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 hover:bg-slate-50">
                <Upload className="h-4 w-4" />
                Upload Upstox / Broker CSV
                <input type="file" accept=".csv,.txt" className="hidden" onChange={handleFileUpload} />
              </label>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {mode === 'live' && (
            <div>
              <Label htmlFor="tb-csv">Paste Tradebook CSV</Label>
              <Textarea
                id="tb-csv"
                rows={4}
                value={tradeCsv}
                onChange={(e) => setTradeCsv(e.target.value)}
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Total Trades</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">{summary.totalTrades}</div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Win Rate</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">{summary.winRate}%</div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Net P&L</div>
              <div
                className={`mt-1 text-lg font-semibold tabular-nums ${
                  summary.netPnl >= 0 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                ₹{summary.netPnl.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs text-slate-500">09:15–09:30 Window</div>
              <div
                className={`mt-1 text-lg font-semibold tabular-nums ${
                  summary.morningImpulsePnl >= 0 ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                ₹{summary.morningImpulsePnl.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {summary.leaks.length > 0 && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-800">
                Detected Behavioral Leaks
              </div>
              <ul className="space-y-1 text-sm text-amber-900">
                {summary.leaks.map((leak, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    {leak}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      <AIPromptRunner
        title={promptTemplate.title}
        description={promptTemplate.description}
        aiConfig={aiConfig}
        systemRole={promptTemplate.systemRole}
        promptText={generatedPrompt}
        primaryLabel={
          aiConfig.provider === 'copy'
            ? 'Copy Tradebook Audit Prompt (Paste in ChatGPT)'
            : 'Diagnose Behavioral Leaks Below'
        }
        expectationText={
          aiConfig.provider === 'copy'
            ? 'Copies your trade stats + rows. Paste into ChatGPT to identify your top 3 leaks and rules for next week.'
            : 'Generates your top 3 behavioral leaks, what is working, and 3 rules for next week below.'
        }
      />
    </div>
  );
}
