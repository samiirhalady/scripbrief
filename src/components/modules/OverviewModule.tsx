import { ArrowRight, BookOpen, Trash2, ShieldCheck, Newspaper, BarChart3, LineChart, Calculator } from 'lucide-react';
import { AppMode, NavSection, SavedThesis } from '../../types/scripbrief';
import { StageGuide } from '../StageGuide';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface OverviewModuleProps {
  mode: AppMode;
  theses: SavedThesis[];
  onNavigate: (section: NavSection) => void;
  onDeleteThesis: (id: string) => void;
}

const SESSION_CARDS: {
  session: string;
  title: string;
  summary: string;
  buttonText: string;
  target: NavSection;
  icon: typeof BookOpen;
}[] = [
  {
    session: 'Session 1',
    title: 'Prompt & Hallucination Lab',
    summary: 'See why vague prompts invent numbers and how data-grounded prompts keep AI honest.',
    buttonText: 'Open Prompt Lab (Compare Prompts)',
    target: 'prompt-lab',
    icon: ShieldCheck,
  },
  {
    session: 'Session 2',
    title: 'Morning News & Govt Policy Brief',
    summary: 'Filter morning TV hype in 3 minutes and map Budget, RBI, or PLI policies to sectors.',
    buttonText: 'Open News & Policy Filter',
    target: 'news-policy',
    icon: Newspaper,
  },
  {
    session: 'Session 3',
    title: 'Fundamentals & Red-Flag Analyzer',
    summary: 'Import Screener.in tables, scan debt/cash-flow flags, and generate a Bear Case.',
    buttonText: 'Open Fundamentals & Bear-Case Tool',
    target: 'fundamentals',
    icon: BarChart3,
  },
  {
    session: 'Session 4',
    title: 'Technical Data & Chart Study',
    summary: 'Combine live charts with 50/200 DMA, RSI, and volume checks to avoid chasing spikes.',
    buttonText: 'Open Live Chart & Structure Check',
    target: 'technicals',
    icon: LineChart,
  },
  {
    session: 'Session 5',
    title: 'Risk Gate & Tradebook Audit',
    summary: 'Calculate exact share quantity from stop-loss and audit broker CSVs for behavioral leaks.',
    buttonText: 'Open Risk Gate & Tradebook Audit',
    target: 'risk-journal',
    icon: Calculator,
  },
];

export function OverviewModule({ mode, theses, onNavigate, onDeleteThesis }: OverviewModuleProps) {
  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Start Here"
        goal="Follow the 6-step research workflow from Practice Sandbox to Live Decisions"
        steps={[
          'Use Practice Mode (top-right toggle) during learning to test sample A-Group stocks safely.',
          'Switch to Live Mode when ready to paste your own Screener.in tables, news, or Upstox CSVs.',
          'Click any module below to generate a structured AI brief and save your thesis memos.',
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Course & Research Modules</CardTitle>
              <CardDescription className="mt-1">
                {mode === 'practice'
                  ? 'Practice Mode is active: explore pre-loaded Indian A-Group case studies risk-free.'
                  : 'Live Mode is active: paste your own Screener.in exports, Upstox tradebooks, and live tickers.'}
              </CardDescription>
            </div>
            <Badge variant={mode === 'practice' ? 'warning' : 'success'}>
              {mode === 'practice' ? 'Practice Sandbox' : 'Live Decision Mode'}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SESSION_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.session}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <Badge variant="outline">{item.session}</Badge>
                      <Icon className="h-4 w-4 text-slate-500" />
                    </div>
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.summary}</p>
                  </div>
                  <Button
                    variant="outline"
                    className="mt-4 w-full justify-between text-xs"
                    onClick={() => onNavigate(item.target)}
                  >
                    <span className="truncate">{item.buttonText}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Saved Investment Theses</CardTitle>
              <CardDescription className="mt-1">
                1-page research memos saved from the Fundamentals & Bear-Case Analyzer.
              </CardDescription>
            </div>
            <Button onClick={() => onNavigate('fundamentals')}>
              Create New Thesis Memo
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {theses.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <BookOpen className="mx-auto h-8 w-8 text-slate-400" />
              <h4 className="mt-3 text-sm font-semibold text-slate-900">No saved theses yet</h4>
              <p className="mt-1 text-xs text-slate-500">
                Analyze an A-group stock in Fundamentals (S3) and save your verdict + Bear Case here.
              </p>
              <Button variant="outline" className="mt-4" onClick={() => onNavigate('fundamentals')}>
                Open Fundamentals (S3) to Create First Thesis
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-2 pr-4">Ticker</th>
                    <th className="py-2 pr-4">Mode</th>
                    <th className="py-2 pr-4">Verdict</th>
                    <th className="py-2 pr-4">Summary</th>
                    <th className="py-2 pr-4">Date</th>
                    <th className="py-2 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {theses.map((t) => (
                    <tr key={t.id}>
                      <td className="py-3 pr-4 font-semibold text-slate-900">{t.ticker}</td>
                      <td className="py-3 pr-4">
                        <Badge variant={t.mode === 'practice' ? 'warning' : 'success'}>{t.mode}</Badge>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge
                          variant={
                            t.verdict === 'Long-Term'
                              ? 'success'
                              : t.verdict === 'Watchlist'
                                ? 'warning'
                                : 'danger'
                          }
                        >
                          {t.verdict}
                        </Badge>
                      </td>
                      <td className="max-w-xs truncate py-3 pr-4 text-slate-600">{t.summary}</td>
                      <td className="py-3 pr-4 tabular-nums text-xs text-slate-500">{t.createdAt}</td>
                      <td className="py-3 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDeleteThesis(t.id)}
                          aria-label={`Delete thesis for ${t.ticker}`}
                          title="Delete this saved thesis"
                        >
                          <Trash2 className="h-4 w-4 text-slate-500" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
