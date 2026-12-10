import { useState } from 'react';
import { RotateCcw, Save, Download } from 'lucide-react';
import { toast } from 'sonner';
import { AIConfig, AIProviderId, PromptTemplate } from '../../types/scripbrief';
import { StageGuide } from '../StageGuide';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input, Label, Select, Textarea } from '../ui/input';
import { Badge } from '../ui/badge';

interface SettingsModuleProps {
  aiConfig: AIConfig;
  prompts: PromptTemplate[];
  onSaveAIConfig: (cfg: AIConfig) => void;
  onUpdatePrompt: (prompt: PromptTemplate) => void;
  onResetPrompts: () => void;
}

const DEFAULT_MODELS: Record<AIProviderId, string> = {
  copy: '',
  openai: 'gpt-4o-mini',
  gemini: 'gemini-2.5-flash',
  anthropic: 'claude-3-5-sonnet-latest',
  custom: 'openai/gpt-4o-mini',
};

export function SettingsModule({
  aiConfig,
  prompts,
  onSaveAIConfig,
  onUpdatePrompt,
  onResetPrompts,
}: SettingsModuleProps) {
  const [draft, setDraft] = useState<AIConfig>(aiConfig);
  const [selectedPromptId, setSelectedPromptId] = useState(prompts[0]?.id ?? '');

  const activePrompt = prompts.find((p) => p.id === selectedPromptId) ?? prompts[0];

  const handleProviderChange = (provider: AIProviderId) => {
    setDraft((prev) => ({
      ...prev,
      provider,
      model: DEFAULT_MODELS[provider],
    }));
  };

  const handleSaveConfig = () => {
    onSaveAIConfig(draft);
    toast.success('AI provider settings saved locally in your browser.');
  };

  const handleExportPrompts = () => {
    const blob = new Blob([JSON.stringify(prompts, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scripbrief-prompts.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded scripbrief-prompts.json.');
  };

  return (
    <div className="space-y-6">
      <StageGuide
        stageLabel="Session 6 & Setup"
        goal="Connect any AI provider (or stay on ₹0 Copy-Prompt Mode) and customize your prompt templates"
        steps={[
          'Keep "Copy-Prompt Mode (₹0)" to use your free ChatGPT/Gemini web account, or enter an API key for in-app briefs.',
          'Click "Save AI Settings to Browser" — your key never leaves your own device.',
          'Use the Prompt Registry Studio below to edit, export, or reset any module’s prompt.',
        ]}
      />

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Agnostic AI Provider Configuration</CardTitle>
              <CardDescription className="mt-1">
                Keys are stored only in your browser localStorage. Use Copy-Prompt Mode for ₹0 cost with ChatGPT/Gemini web.
              </CardDescription>
            </div>
            <Badge variant="outline">BYOK / Zero Lock-In</Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="ai-provider">AI Provider</Label>
            <Select
              id="ai-provider"
              value={draft.provider}
              onChange={(e) => handleProviderChange(e.target.value as AIProviderId)}
            >
              <option value="copy">Copy-Prompt Mode (₹0 — Paste into ChatGPT / Gemini Web)</option>
              <option value="openai">OpenAI (ChatGPT API)</option>
              <option value="gemini">Google Gemini API</option>
              <option value="anthropic">Anthropic Claude API</option>
              <option value="custom">Custom OpenAI-Compatible (OpenRouter / Local)</option>
            </Select>
          </div>

          {draft.provider !== 'copy' && (
            <>
              <div>
                <Label htmlFor="ai-model">Model ID</Label>
                <Input
                  id="ai-model"
                  value={draft.model}
                  onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="ai-key">API Key (Stored Locally Only)</Label>
                <Input
                  id="ai-key"
                  type="password"
                  value={draft.apiKey}
                  onChange={(e) => setDraft({ ...draft, apiKey: e.target.value })}
                  placeholder="Paste your API key..."
                />
              </div>
            </>
          )}

          {draft.provider === 'custom' && (
            <div className="md:col-span-2">
              <Label htmlFor="ai-base">Base URL</Label>
              <Input
                id="ai-base"
                value={draft.baseUrl ?? ''}
                onChange={(e) => setDraft({ ...draft, baseUrl: e.target.value })}
                placeholder="https://openrouter.ai/api/v1"
              />
            </div>
          )}

          <div className="md:col-span-2 space-y-1.5">
            <Button onClick={handleSaveConfig}>
              <Save className="h-4 w-4" />
              Save AI Settings to Browser
            </Button>
            <p className="text-xs text-slate-500">
              Updates all modules immediately to either Copy-Prompt Mode or live in-app generation.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base">Prompt Registry Studio</CardTitle>
              <CardDescription className="mt-1">
                Customize or white-label the prompts used across all ScripBrief modules. Edits auto-save locally.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleExportPrompts}>
                <Download className="h-4 w-4" />
                Export Prompts (.json)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  onResetPrompts();
                  toast.success('All prompts restored to course defaults.');
                }}
              >
                <RotateCcw className="h-4 w-4" />
                Reset All to Defaults
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="prompt-select">Select Prompt Template</Label>
            <Select
              id="prompt-select"
              value={activePrompt.id}
              onChange={(e) => setSelectedPromptId(e.target.value)}
            >
              {prompts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </Select>
          </div>

          {activePrompt && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="prompt-sys">System Role</Label>
                <Textarea
                  id="prompt-sys"
                  rows={2}
                  value={activePrompt.systemRole}
                  onChange={(e) =>
                    onUpdatePrompt({ ...activePrompt, systemRole: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="prompt-body">Prompt Template (keep {'{{PLACEHOLDERS}}'} intact)</Label>
                <Textarea
                  id="prompt-body"
                  rows={7}
                  className="font-mono text-xs"
                  value={activePrompt.template}
                  onChange={(e) =>
                    onUpdatePrompt({ ...activePrompt, template: e.target.value })
                  }
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
