import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { AIConfig, AppMode, PracticeCaseStudy, PromptTemplate } from '../../types/scripbrief';
import { interpolatePrompt } from '../../lib/aiAdapter';
import { AIPromptRunner } from '../AIPromptRunner';
import { StageGuide } from '../StageGuide';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Textarea } from '../ui/input';
import { Badge } from '../ui/badge';

interface PromptLabModuleProps {
  mode: AppMode;
  activeCase: PracticeCaseStudy;
  aiConfig: AIConfig;
  promptTemplate: PromptTemplate;
}

export function PromptLabModule({ mode, activeCase, aiConfig, promptTemplate }: PromptLabModuleProps) {
  const [ticker, setTicker] = useState(activeCase.ticker);
  const [sourceData, setSourceData] = useState(activeCase.screenerCsv);

  const effectiveTicker = mode === 'practice' ? activeCase.ticker : ticker;
  const effectiveData = mode === 'practice' ? activeCase.screenerCsv : sourceData;

  const generatedPrompt = interpolatePrompt(promptTemplate.template, {
    TICKER: effectiveTicker,
    DATA: effectiveData,
  });

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 1"
        goal="Learn why grounded prompts prevent AI from inventing stock prices or fake ratios"
        steps={[
          'Compare the Weak "Gambling" Prompt vs. the Grounded Analyst Prompt below.',
          'In Live Mode, paste your own verified Screener.in or filing data in the input box.',
          'Click the action button at the bottom to copy the safe prompt (or run it via your API key).',
        ]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-rose-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base text-rose-800">Weak "Gambling" Prompt</CardTitle>
              <Badge variant="danger">Avoid</Badge>
            </div>
            <CardDescription>Why beginners get burned by AI in stock markets.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <div className="rounded-md bg-rose-50 p-3 font-mono text-xs text-rose-900">
              "Should I buy {effectiveTicker} today for 5% profit? What is its current price and target?"
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                AI may hallucinate an outdated or completely wrong share price.
              </li>
              <li className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                Forces a confident buy/sell opinion without risk, horizon, or financials.
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-emerald-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base text-emerald-800">Grounded Analyst Prompt</CardTitle>
              <Badge variant="success">Use This</Badge>
            </div>
            <CardDescription>Feeds verified data and forces AI to admit gaps.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <div className="rounded-md bg-emerald-50 p-3 font-mono text-xs text-emerald-900">
              "Analyze {effectiveTicker} strictly using ONLY the pasted Screener data. Say 'Not provided' for missing metrics."
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                Zero price hallucination because AI works only on your verified numbers.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                Surfaces both strengths and risks so you stay objective.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {mode === 'live' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your Grounded Input Data</CardTitle>
            <CardDescription>Paste any verified financial snippet or NSE/BSE filing text.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-4">
            <div>
              <Label htmlFor="lab-ticker">Stock Ticker</Label>
              <Input
                id="lab-ticker"
                value={ticker}
                onChange={(e) => setTicker(e.target.value.toUpperCase())}
                placeholder="e.g. INFY"
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="lab-data">Verified Source Data</Label>
              <Textarea
                id="lab-data"
                rows={4}
                value={sourceData}
                onChange={(e) => setSourceData(e.target.value)}
                placeholder="Paste Screener.in table or quarterly result highlights..."
              />
            </div>
          </CardContent>
        </Card>
      )}

      <AIPromptRunner
        title={promptTemplate.title}
        description={promptTemplate.description}
        aiConfig={aiConfig}
        systemRole={promptTemplate.systemRole}
        promptText={generatedPrompt}
        primaryLabel={
          aiConfig.provider === 'copy'
            ? 'Copy Grounded Prompt (Paste in ChatGPT/Gemini)'
            : 'Run Grounded Analysis Below'
        }
        expectationText={
          aiConfig.provider === 'copy'
            ? 'Copies the anti-hallucination prompt + source data. Paste into ChatGPT to get 3 strengths, 3 risks, and missing metrics.'
            : 'Generates 3 strengths, 3 risks, and missing metrics directly below using only your source data.'
        }
      />
    </div>
  );
}
