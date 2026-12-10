import { useState } from 'react';
import { AIConfig, AppMode, PracticeCaseStudy, PromptTemplate } from '../../types/scripbrief';
import { interpolatePrompt } from '../../lib/aiAdapter';
import { AIPromptRunner } from '../AIPromptRunner';
import { StageGuide } from '../StageGuide';
import { TradingViewWidget } from '../TradingViewWidget';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Textarea } from '../ui/input';
import { Badge } from '../ui/badge';

interface TechnicalsModuleProps {
  mode: AppMode;
  activeCase: PracticeCaseStudy;
  aiConfig: AIConfig;
  promptTemplate: PromptTemplate;
}

export function TechnicalsModule({ mode, activeCase, aiConfig, promptTemplate }: TechnicalsModuleProps) {
  const [symbol, setSymbol] = useState(activeCase.exchangeTicker);
  const [price, setPrice] = useState(String(activeCase.price));
  const [dma50, setDma50] = useState(String(activeCase.dma50));
  const [dma200, setDma200] = useState(String(activeCase.dma200));
  const [rsi, setRsi] = useState(String(activeCase.rsi14));
  const [volume, setVolume] = useState(activeCase.volumeVsAvg);
  const [support, setSupport] = useState(activeCase.supportZone);
  const [resistance, setResistance] = useState(activeCase.resistanceZone);
  const [notes, setNotes] = useState('Checking if morning news spike is overextended.');

  const curSymbol = mode === 'practice' ? activeCase.exchangeTicker : symbol;
  const curPrice = mode === 'practice' ? activeCase.price : Number(price) || 0;
  const curDma50 = mode === 'practice' ? activeCase.dma50 : Number(dma50) || 0;
  const curDma200 = mode === 'practice' ? activeCase.dma200 : Number(dma200) || 0;
  const curRsi = mode === 'practice' ? activeCase.rsi14 : Number(rsi) || 50;
  const curVolume = mode === 'practice' ? activeCase.volumeVsAvg : volume;
  const curSupport = mode === 'practice' ? activeCase.supportZone : support;
  const curResistance = mode === 'practice' ? activeCase.resistanceZone : resistance;

  const pctAbove50 = curDma50 > 0 ? ((curPrice - curDma50) / curDma50) * 100 : 0;
  const isExtended = curRsi > 70 || pctAbove50 > 8;

  const generatedPrompt = interpolatePrompt(promptTemplate.template, {
    TICKER: curSymbol,
    PRICE: curPrice,
    DMA50: curDma50,
    DMA200: curDma200,
    RSI: curRsi,
    VOLUME: curVolume,
    SUPPORT: curSupport,
    RESISTANCE: curResistance,
    NOTES: notes,
  });

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 4"
        goal="Check trend, 50/200 DMA, RSI, and volume so you never buy an overextended TV spike"
        steps={[
          'Inspect the live TradingView chart below (matches Upstox charts).',
          'Check "Distance from 50 DMA" and RSI—if stretched >8% or RSI >70, wait for a pullback.',
          'Run the Technical Structure prompt below to define an objective invalidation level.',
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Live Chart & Technical Structure</CardTitle>
              <CardDescription className="mt-1">
                Powered by TradingView embed (matches Upstox charts). Study trend, 50/200 DMA, RSI, and volume.
              </CardDescription>
            </div>
            <Badge variant={isExtended ? 'danger' : 'success'}>
              {isExtended ? 'Overextension Caution' : 'Healthy Structure'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {mode === 'live' && (
            <div className="max-w-xs">
              <Label htmlFor="tv-symbol">TradingView Symbol (NSE/BSE)</Label>
              <Input
                id="tv-symbol"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                placeholder="NSE:RELIANCE"
              />
            </div>
          )}
          <TradingViewWidget symbol={curSymbol} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Technical Data Snapshot</CardTitle>
          <CardDescription>
            {mode === 'practice'
              ? `Loaded snapshot for ${activeCase.ticker}.`
              : 'Enter the key levels from Upstox / TradingView before prompting AI.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Label htmlFor="tech-price">Current Price (₹)</Label>
            <Input
              id="tech-price"
              type="number"
              className="tabular-nums"
              value={curPrice}
              readOnly={mode === 'practice'}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-50">50 DMA (₹)</Label>
            <Input
              id="tech-50"
              type="number"
              className="tabular-nums"
              value={curDma50}
              readOnly={mode === 'practice'}
              onChange={(e) => setDma50(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-200">200 DMA (₹)</Label>
            <Input
              id="tech-200"
              type="number"
              className="tabular-nums"
              value={curDma200}
              readOnly={mode === 'practice'}
              onChange={(e) => setDma200(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-rsi">RSI (14)</Label>
            <Input
              id="tech-rsi"
              type="number"
              className="tabular-nums"
              value={curRsi}
              readOnly={mode === 'practice'}
              onChange={(e) => setRsi(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-vol">Volume vs 20D Avg</Label>
            <Input
              id="tech-vol"
              value={curVolume}
              readOnly={mode === 'practice'}
              onChange={(e) => setVolume(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-sup">Support Zone</Label>
            <Input
              id="tech-sup"
              value={curSupport}
              readOnly={mode === 'practice'}
              onChange={(e) => setSupport(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="tech-res">Resistance Zone</Label>
            <Input
              id="tech-res"
              value={curResistance}
              readOnly={mode === 'practice'}
              onChange={(e) => setResistance(e.target.value)}
            />
          </div>
          <div>
            <Label>Distance from 50 DMA</Label>
            <div className="flex h-10 items-center rounded-md border border-slate-200 bg-slate-50 px-3 text-sm font-semibold tabular-nums">
              {pctAbove50 >= 0 ? '+' : ''}
              {pctAbove50.toFixed(1)}%
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-4">
            <Label htmlFor="tech-notes">Chart Observation Notes</Label>
            <Textarea
              id="tech-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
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
            ? 'Copy Technical Structure Prompt (Paste in ChatGPT)'
            : 'Check Trend & Overextension Risk Below'
        }
        expectationText={
          aiConfig.provider === 'copy'
            ? 'Copies your chart metrics + prompt. Paste into ChatGPT to get trend regime, overextension risk, and invalidation levels.'
            : 'Evaluates trend regime, overextension risk, and an objective patience/invalidation plan below.'
        }
      />
    </div>
  );
}
