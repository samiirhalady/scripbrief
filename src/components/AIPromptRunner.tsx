import { useState } from 'react';
import { Copy, Sparkles, Check, Terminal } from 'lucide-react';
import { toast } from 'sonner';
import { AIConfig } from '../types/scripbrief';
import { runAgnosticAI } from '../lib/aiAdapter';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge, Skeleton } from './ui/badge';

interface AIPromptRunnerProps {
  title: string;
  description: string;
  aiConfig: AIConfig;
  systemRole: string;
  promptText: string;
  primaryLabel?: string;
  expectationText?: string;
}

export function AIPromptRunner({
  title,
  description,
  aiConfig,
  systemRole,
  promptText,
  primaryLabel,
  expectationText,
}: AIPromptRunnerProps) {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const isCopyMode = aiConfig.provider === 'copy';

  const handleRun = async () => {
    setLoading(true);
    try {
      const result = await runAgnosticAI(aiConfig, systemRole, promptText);
      if (result.modeUsed === 'copy') {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        toast.success('Copied! Now paste this into Claude, ChatGPT, or Gemini to read your brief.');
      } else {
        setResponse(result.responseText ?? '');
        toast.success('AI brief generated below.');
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to run AI request.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyOnly = async () => {
    const full = `${systemRole}\n\n---\n\n${promptText}`;
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success('Raw prompt copied to clipboard.');
  };

  return (
    <Card className="overflow-hidden border-teal-200">
      <CardHeader className="border-b border-teal-100 bg-[#F0FDFA]/70 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base text-[#134E4A]">{title}</CardTitle>
            <CardDescription className="mt-1">{description}</CardDescription>
          </div>
          <Badge variant={isCopyMode ? 'warning' : 'success'}>
            {isCopyMode ? 'Copy-Prompt (₹0)' : `Live: ${aiConfig.provider.toUpperCase()}`}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 pt-5">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5" />
              Ready-to-Use Prompt Preview
            </span>
            <button
              type="button"
              onClick={handleCopyOnly}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              Copy raw text
            </button>
          </div>
          <pre className="max-h-48 overflow-auto whitespace-pre-wrap font-mono text-xs text-slate-700">
            {promptText}
          </pre>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={handleRun} disabled={loading}>
              {isCopyMode ? (
                <>
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {primaryLabel ?? 'Copy Prompt for Claude / ChatGPT'}
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  {loading ? 'Generating Brief...' : primaryLabel ?? 'Generate AI Brief Below'}
                </>
              )}
            </Button>
            {!isCopyMode && (
              <Button variant="outline" onClick={handleCopyOnly} disabled={loading}>
                <Copy className="h-4 w-4" />
                Copy Prompt Instead (₹0)
              </Button>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {expectationText ??
              (isCopyMode
                ? 'Clicking copies the full prompt + data to your clipboard. Paste it into Claude, ChatGPT, or Gemini to get your structured brief.'
                : 'Clicking sends only the data shown above to your connected AI key and displays the brief right below.')}
          </p>
        </div>

        {loading && (
          <div className="space-y-2 pt-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )}

        {!loading && response && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-4">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-800">
              AI Output
            </div>
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-800">{response}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
