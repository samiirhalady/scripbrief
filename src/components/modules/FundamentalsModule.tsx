import { useState } from 'react';
import { Upload, BookmarkPlus } from 'lucide-react';
import { toast } from 'sonner';
import { AIConfig, AppMode, PracticeCaseStudy, PromptTemplate, SavedThesis } from '../../types/scripbrief';
import { parseDelimitedTable } from '../../lib/parsers';
import { interpolatePrompt } from '../../lib/aiAdapter';
import { AIPromptRunner } from '../AIPromptRunner';
import { StageGuide } from '../StageGuide';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Select, Textarea } from '../ui/input';
import { Badge } from '../ui/badge';
import { TabsList } from '../ui/sheet';

const SAMPLE_PEER_A = {
  ticker: 'TCS',
  data: `Metric,FY22,FY23,FY24,TTM
Sales (Cr),191754,225458,240893,251200
OPM %,28%,26%,27%,27%
Net Profit (Cr),38449,42303,46099,48200
ROCE %,55%,59%,64%,64%
P/E,29.5x`,
};

const SAMPLE_PEER_B = {
  ticker: 'INFY',
  data: `Metric,FY22,FY23,FY24,TTM
Sales (Cr),121641,146767,153670,159800
OPM %,26%,24%,24%,24%
Net Profit (Cr),22146,24108,26248,27400
ROCE %,37%,40%,40%,39%
P/E,27.8x`,
};

interface FundamentalsModuleProps {
  mode: AppMode;
  activeCase: PracticeCaseStudy;
  aiConfig: AIConfig;
  promptTemplate: PromptTemplate;
  insiderPrompt: PromptTemplate;
  peerPrompt: PromptTemplate;
  onSaveThesis: (thesis: SavedThesis) => void;
}

export function FundamentalsModule({
  mode,
  activeCase,
  aiConfig,
  promptTemplate,
  insiderPrompt,
  peerPrompt,
  onSaveThesis,
}: FundamentalsModuleProps) {
  const [subTab, setSubTab] = useState('single');
  const [ticker, setTicker] = useState(activeCase.ticker);
  const [name, setName] = useState(activeCase.name);
  const [rawCsv, setRawCsv] = useState(activeCase.screenerCsv);
  const [dealNotes, setDealNotes] = useState(
    'Promoter holding steady; mutual funds increased stake by +0.6% last quarter; 1 block deal of ₹140 Cr by domestic fund.'
  );
  const [peerATicker, setPeerATicker] = useState(SAMPLE_PEER_A.ticker);
  const [peerAData, setPeerAData] = useState(SAMPLE_PEER_A.data);
  const [peerBTicker, setPeerBTicker] = useState(SAMPLE_PEER_B.ticker);
  const [peerBData, setPeerBData] = useState(SAMPLE_PEER_B.data);
  const [verdict, setVerdict] = useState<SavedThesis['verdict']>('Watchlist');
  const [summary, setSummary] = useState('');
  const [bearCase, setBearCase] = useState('');

  const curTicker = mode === 'practice' ? activeCase.ticker : ticker;
  const curName = mode === 'practice' ? activeCase.name : name;
  const curCsv = mode === 'practice' ? activeCase.screenerCsv : rawCsv;

  const parsed = parseDelimitedTable(curCsv);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRawCsv(String(reader.result ?? ''));
      toast.success(`Loaded ${file.name} into the financial table below.`);
    };
    reader.readAsText(file);
  };

  const handleSave = () => {
    if (!summary.trim()) {
      toast.error('Add a short 1-line thesis summary before saving.');
      return;
    }
    onSaveThesis({
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString().slice(0, 10),
      mode,
      ticker: curTicker || 'UNKNOWN',
      verdict,
      summary: summary.trim(),
      bearCase: bearCase.trim(),
    });
    setSummary('');
    setBearCase('');
    toast.success(`Saved thesis memo for ${curTicker} to Overview.`);
  };

  const generatedPrompt = interpolatePrompt(promptTemplate.template, {
    TICKER: curTicker,
    NAME: curName,
    FINANCIAL_DATA: curCsv,
  });

  const generatedInsiderPrompt = interpolatePrompt(insiderPrompt.template, {
    TICKER: curTicker,
    DEAL_NOTES: dealNotes,
  });

  const curPeerATicker = mode === 'practice' ? SAMPLE_PEER_A.ticker : peerATicker;
  const curPeerAData = mode === 'practice' ? SAMPLE_PEER_A.data : peerAData;
  const curPeerBTicker = mode === 'practice' ? SAMPLE_PEER_B.ticker : peerBTicker;
  const curPeerBData = mode === 'practice' ? SAMPLE_PEER_B.data : peerBData;

  const generatedPeerPrompt = interpolatePrompt(peerPrompt.template, {
    TICKER_A: curPeerATicker,
    DATA_A: curPeerAData,
    TICKER_B: curPeerBTicker,
    DATA_B: curPeerBData,
  });

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 3"
        goal="Audit 10-year Screener.in financials, compare sector peers, and build a Bear Case before buying"
        steps={[
          'Choose "Single Stock Audit" for deep dives or "Peer Comparison (A vs. B)" to compare two sector leaders.',
          'In Live Mode, paste or upload Screener.in tables directly from Screener / Excel.',
          'Run the AI brief and save your 1-page Thesis Memo to Overview.',
        ]}
      />

      <TabsList
        value={subTab}
        onValueChange={setSubTab}
        items={[
          { value: 'single', label: 'Single Stock & Bear Case' },
          { value: 'peer', label: 'Peer Comparison (A vs. B)' },
        ]}
      />

      {subTab === 'peer' ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Side-by-Side Peer Data (Stock A vs. Stock B)</CardTitle>
              <CardDescription>
                {mode === 'practice'
                  ? 'Practice comparison loaded for TCS vs. INFY. Switch to Live Mode to compare any two A-Group peers.'
                  : 'Paste Screener.in financial tables for both companies to compare growth, ROCE, and valuation.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="peer-a-ticker">Stock A Ticker</Label>
                  <Input
                    id="peer-a-ticker"
                    value={curPeerATicker}
                    readOnly={mode === 'practice'}
                    onChange={(e) => setPeerATicker(e.target.value.toUpperCase())}
                  />
                </div>
                <div>
                  <Label htmlFor="peer-a-data">Stock A Screener Data</Label>
                  <Textarea
                    id="peer-a-data"
                    rows={6}
                    className="font-mono text-xs"
                    value={curPeerAData}
                    readOnly={mode === 'practice'}
                    onChange={(e) => setPeerAData(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="peer-b-ticker">Stock B Ticker</Label>
                  <Input
                    id="peer-b-ticker"
                    value={curPeerBTicker}
                    readOnly={mode === 'practice'}
                    onChange={(e) => setPeerBTicker(e.target.value.toUpperCase())}
                  />
                </div>
                <div>
                  <Label htmlFor="peer-b-data">Stock B Screener Data</Label>
                  <Textarea
                    id="peer-b-data"
                    rows={6}
                    className="font-mono text-xs"
                    value={curPeerBData}
                    readOnly={mode === 'practice'}
                    onChange={(e) => setPeerBData(e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <AIPromptRunner
            title={peerPrompt.title}
            description={peerPrompt.description}
            aiConfig={aiConfig}
            systemRole={peerPrompt.systemRole}
            promptText={generatedPeerPrompt}
            primaryLabel={
              aiConfig.provider === 'copy'
                ? `Copy ${curPeerATicker} vs ${curPeerBTicker} Prompt (Paste in ChatGPT)`
                : `Compare ${curPeerATicker} vs ${curPeerBTicker} Below`
            }
            expectationText={
              aiConfig.provider === 'copy'
                ? 'Copies both tables + comparison prompt. Paste into ChatGPT for a side-by-side quality and valuation verdict.'
                : 'Generates a side-by-side comparison of margins, ROCE, valuation, and risks below.'
            }
          />
        </>
      ) : (
        <>

      {mode === 'practice' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardContent className="p-4">
              <div className="text-xs text-slate-500">Market Cap</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">
                ₹{activeCase.marketCapCr.toLocaleString('en-IN')} Cr
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-xs text-slate-500">P/E Ratio</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">{activeCase.pe}x</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-xs text-slate-500">ROCE / ROE</div>
              <div className="mt-1 text-lg font-semibold tabular-nums">
                {activeCase.roce}% / {activeCase.roe}%
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-xs text-slate-500">Debt / Equity</div>
              <div className="mt-1 flex items-center gap-2 text-lg font-semibold tabular-nums">
                {activeCase.debtToEquity}
                <Badge variant={activeCase.debtToEquity <= 0.5 ? 'success' : 'warning'}>
                  {activeCase.debtToEquity <= 0.5 ? 'Low' : 'Moderate'}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-xs text-slate-500">Promoter Pledge</div>
              <div className="mt-1 flex items-center gap-2 text-lg font-semibold tabular-nums">
                {activeCase.promoterPledge}%
                <Badge variant={activeCase.promoterPledge === 0 ? 'success' : 'danger'}>
                  {activeCase.promoterPledge === 0 ? 'Clean' : 'Flag'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Screener.in / Financial Table Importer</CardTitle>
              <CardDescription className="mt-1">
                {mode === 'practice'
                  ? `Showing sample Screener table for ${activeCase.name}.`
                  : 'Upload a Screener.in CSV export or paste a copied table directly from Screener / Excel.'}
              </CardDescription>
            </div>
            {mode === 'live' && (
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-900 hover:bg-slate-50">
                <Upload className="h-4 w-4" />
                Upload Screener CSV (.csv/.tsv)
                <input type="file" accept=".csv,.tsv,.txt" className="hidden" onChange={handleFileUpload} />
              </label>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {mode === 'live' && (
            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <Label htmlFor="fund-ticker">Ticker</Label>
                <Input
                  id="fund-ticker"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="fund-name">Company Name</Label>
                <Input id="fund-name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="md:col-span-3">
                <Label htmlFor="fund-csv">Paste Screener Table (CSV or Tab-Separated)</Label>
                <Textarea
                  id="fund-csv"
                  rows={4}
                  value={rawCsv}
                  onChange={(e) => setRawCsv(e.target.value)}
                />
              </div>
            </div>
          )}

          {parsed.headers.length > 0 && (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    {parsed.headers.map((h, i) => (
                      <th key={i} className="px-3 py-2 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {parsed.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`px-3 py-2 ${ci === 0 ? 'font-medium text-slate-900' : 'tabular-nums text-slate-700'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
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
            ? 'Copy Fundamental Audit Prompt (Paste in ChatGPT)'
            : 'Generate Fundamental & Bear-Case Brief Below'
        }
        expectationText={
          aiConfig.provider === 'copy'
            ? 'Copies the financial table + audit prompt. Paste into ChatGPT for a 1-page quality, red-flag, and Bear-Case brief.'
            : 'Generates a structured quality check, red-flag scan, valuation check, and Bear Case below.'
        }
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Bulk / Block Deal & Insider Flow Notes</CardTitle>
          <CardDescription>
            Paste any NSE bulk/block deal, FII/DII shareholding shift, or promoter buy/sell disclosure from Screener.in.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Label htmlFor="deal-notes">Deal / Shareholding Disclosure Notes</Label>
          <Textarea
            id="deal-notes"
            rows={3}
            value={dealNotes}
            onChange={(e) => setDealNotes(e.target.value)}
            placeholder="Paste NSE bulk/block deal or promoter/MF holding change..."
          />
        </CardContent>
      </Card>

      <AIPromptRunner
        title={insiderPrompt.title}
        description={insiderPrompt.description}
        aiConfig={aiConfig}
        systemRole={insiderPrompt.systemRole}
        promptText={generatedInsiderPrompt}
        primaryLabel={
          aiConfig.provider === 'copy'
            ? 'Copy Bulk / Insider Check Prompt (Paste in ChatGPT)'
            : 'Analyze Bulk / Insider Signal Below'
        }
        expectationText={
          aiConfig.provider === 'copy'
            ? 'Copies the deal notes + prompt. Paste into ChatGPT to separate real conviction from routine fund rebalancing.'
            : 'Evaluates whether the deal looks like genuine accumulation or routine rebalancing.'
        }
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Save 1-Page Investment Thesis Memo</CardTitle>
          <CardDescription>
            Record your own conclusion and Bear Case. Saved memos appear in your Overview table.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div>
            <Label htmlFor="thesis-verdict">Verdict</Label>
            <Select
              id="thesis-verdict"
              value={verdict}
              onChange={(e) => setVerdict(e.target.value as SavedThesis['verdict'])}
            >
              <option value="Watchlist">Watchlist</option>
              <option value="Long-Term">Long-Term</option>
              <option value="Avoid">Avoid</option>
            </Select>
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="thesis-summary">Core Thesis (1–2 lines)</Label>
            <Input
              id="thesis-summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g. Debt-free defence leader; wait for pullback near 50 DMA."
            />
          </div>
          <div className="md:col-span-3">
            <Label htmlFor="thesis-bear">Key Bear-Case Risk</Label>
            <Input
              id="thesis-bear"
              value={bearCase}
              onChange={(e) => setBearCase(e.target.value)}
              placeholder="e.g. Execution delays if imported engine supply slips."
            />
          </div>
          <div className="md:col-span-3 space-y-1.5">
            <Button onClick={handleSave}>
              <BookmarkPlus className="h-4 w-4" />
              Save Thesis Memo to Overview
            </Button>
            <p className="text-xs text-slate-500">
              Saves this stock’s verdict, summary, and Bear Case locally in your browser’s Overview table.
            </p>
          </div>
        </CardContent>
      </Card>
        </>
      )}
    </div>
  );
}
