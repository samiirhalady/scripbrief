import { useState } from 'react';
import { AIConfig, AppMode, PracticeCaseStudy, PromptTemplate } from '../../types/scripbrief';
import { interpolatePrompt } from '../../lib/aiAdapter';
import { AIPromptRunner } from '../AIPromptRunner';
import { StageGuide } from '../StageGuide';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Textarea } from '../ui/input';
import { TabsList } from '../ui/sheet';

interface NewsPolicyModuleProps {
  mode: AppMode;
  activeCase: PracticeCaseStudy;
  aiConfig: AIConfig;
  newsPrompt: PromptTemplate;
  policyPrompt: PromptTemplate;
}

export function NewsPolicyModule({
  mode,
  activeCase,
  aiConfig,
  newsPrompt,
  policyPrompt,
}: NewsPolicyModuleProps) {
  const [subTab, setSubTab] = useState('news');
  const [ticker, setTicker] = useState(activeCase.ticker);
  const [headline, setHeadline] = useState(activeCase.morningNewsHeadline);
  const [source, setSource] = useState(activeCase.morningNewsSource);
  const [filing, setFiling] = useState(activeCase.actualFilingSummary);
  const [policyEvent, setPolicyEvent] = useState(activeCase.policyTrigger);

  const curTicker = mode === 'practice' ? activeCase.ticker : ticker;
  const curHeadline = mode === 'practice' ? activeCase.morningNewsHeadline : headline;
  const curSource = mode === 'practice' ? activeCase.morningNewsSource : source;
  const curFiling = mode === 'practice' ? activeCase.actualFilingSummary : filing;
  const curPolicy = mode === 'practice' ? activeCase.policyTrigger : policyEvent;

  const generatedNewsPrompt = interpolatePrompt(newsPrompt.template, {
    TICKER: curTicker,
    HEADLINE: curHeadline,
    SOURCE: curSource,
    FILING: curFiling,
  });

  const generatedPolicyPrompt = interpolatePrompt(policyPrompt.template, {
    POLICY_EVENT: curPolicy,
    TICKER: curTicker,
  });

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 2"
        goal="Filter morning TV hype in 3 minutes and map Govt/RBI policies to A-Group scripts"
        steps={[
          'Choose "Morning News Fact-Checker" for TV/headline claims, or "Govt & Macro Policy Mapper" for policy news.',
          'Review the pre-loaded Practice example (or switch to Live Mode to enter today’s news).',
          'Click the button below to get a 4-point noise filter + Devil’s Advocate trap check.',
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <TabsList
          value={subTab}
          onValueChange={setSubTab}
          items={[
            { value: 'news', label: 'Morning News Fact-Checker' },
            { value: 'policy', label: 'Govt & Macro Policy Mapper' },
          ]}
        />
      </div>

      {subTab === 'news' ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Morning TV / Headline Input</CardTitle>
              <CardDescription>
                {mode === 'practice'
                  ? `Practice sample loaded for ${activeCase.ticker}. Switch to Live Mode to enter today's news.`
                  : 'Enter the stock, TV/news headline, and official BSE/NSE filing context.'}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="np-ticker">Stock Ticker</Label>
                <Input
                  id="np-ticker"
                  value={curTicker}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                />
              </div>
              <div>
                <Label htmlFor="np-source">News Source</Label>
                <Input
                  id="np-source"
                  value={curSource}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setSource(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="np-headline">Headline / TV Claim</Label>
                <Input
                  id="np-headline"
                  value={curHeadline}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setHeadline(e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="np-filing">Official BSE/NSE Filing Context (Optional)</Label>
                <Textarea
                  id="np-filing"
                  rows={3}
                  value={curFiling}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setFiling(e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <AIPromptRunner
            title={newsPrompt.title}
            description={newsPrompt.description}
            aiConfig={aiConfig}
            systemRole={newsPrompt.systemRole}
            promptText={generatedNewsPrompt}
            primaryLabel={
              aiConfig.provider === 'copy'
                ? 'Copy Fact-Check Prompt (Paste in ChatGPT)'
                : 'Run 3-Minute Fact-Check Below'
            }
            expectationText={
              aiConfig.provider === 'copy'
                ? 'Copies the fact-checker prompt. Paste into ChatGPT to separate real corporate triggers from TV hype.'
                : 'Displays a 4-part fact-check separating real triggers, earnings timeline, and trap risks.'
            }
          />
        </>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Government Policy / Macro Trigger</CardTitle>
              <CardDescription>
                Trace how Union Budget, PLI schemes, RBI MPC moves, or GST/tariff changes hit A-Group scripts.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-4">
              <div>
                <Label htmlFor="pol-ticker">Focus Script (Optional)</Label>
                <Input
                  id="pol-ticker"
                  value={curTicker}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setTicker(e.target.value.toUpperCase())}
                />
              </div>
              <div className="md:col-span-3">
                <Label htmlFor="pol-event">Policy / Macro Announcement</Label>
                <Textarea
                  id="pol-event"
                  rows={3}
                  value={curPolicy}
                  readOnly={mode === 'practice'}
                  onChange={(e) => setPolicyEvent(e.target.value)}
                  placeholder="e.g. RBI cuts CRR by 50 bps; or Union Budget raises railway/defence capex by 15%..."
                />
              </div>
            </CardContent>
          </Card>

          <AIPromptRunner
            title={policyPrompt.title}
            description={policyPrompt.description}
            aiConfig={aiConfig}
            systemRole={policyPrompt.systemRole}
            promptText={generatedPolicyPrompt}
            primaryLabel={
              aiConfig.provider === 'copy'
                ? 'Copy Policy Impact Prompt (Paste in ChatGPT)'
                : 'Map Policy Winners & Risks Below'
            }
            expectationText={
              aiConfig.provider === 'copy'
                ? 'Copies the policy-mapping prompt. Paste into ChatGPT to see first-order winners, losers, and execution risks.'
                : 'Generates a breakdown of sector winners, headwinds, duration, and execution risks below.'
            }
          />
        </>
      )}
    </div>
  );
}
