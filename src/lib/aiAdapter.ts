import { AIConfig } from '../types/scripbrief';

export interface RunAIResult {
  modeUsed: 'copy' | 'live';
  promptText: string;
  responseText?: string;
}

export function interpolatePrompt(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce((acc, [key, value]) => {
    return acc.split(`{{${key}}}`).join(String(value ?? ''));
  }, template);
}

export async function runAgnosticAI(
  config: AIConfig,
  systemRole: string,
  promptText: string
): Promise<RunAIResult> {
  if (config.provider === 'copy') {
    const fullPrompt = `${systemRole}\n\n---\n\n${promptText}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(fullPrompt);
    }
    return { modeUsed: 'copy', promptText: fullPrompt };
  }

  if (!config.apiKey.trim()) {
    throw new Error('Please add your API key in Settings, or switch AI Provider to "Copy-Prompt (₹0)".');
  }

  if (config.provider === 'gemini') {
    const model = config.model || 'gemini-2.5-flash';
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(config.apiKey.trim())}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemRole }] },
          contents: [{ role: 'user', parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.3 },
        }),
      }
    );
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Gemini API error (${res.status}): ${err.slice(0, 180)}`);
    }
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Gemini returned an empty response.');
    return { modeUsed: 'live', promptText, responseText: text };
  }

  if (config.provider === 'anthropic') {
    const model = config.model || 'claude-3-5-sonnet-latest';
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': config.apiKey.trim(),
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model,
        max_tokens: 1200,
        system: systemRole,
        messages: [{ role: 'user', content: promptText }],
      }),
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Anthropic API error (${res.status}): ${err.slice(0, 180)}`);
    }
    const json = await res.json();
    const text = json?.content?.[0]?.text;
    if (!text) throw new Error('Anthropic returned an empty response.');
    return { modeUsed: 'live', promptText, responseText: text };
  }

  // OpenAI or Custom OpenAI-compatible endpoint
  const baseUrl =
    config.provider === 'custom' && config.baseUrl?.trim()
      ? config.baseUrl.trim().replace(/\/$/, '')
      : 'https://api.openai.com/v1';
  const model = config.model || 'gpt-4o-mini';

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      messages: [
        { role: 'system', content: systemRole },
        { role: 'user', content: promptText },
      ],
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`API error (${res.status}): ${err.slice(0, 180)}`);
  }
  const json = await res.json();
  const text = json?.choices?.[0]?.message?.content;
  if (!text) throw new Error('Model returned an empty response.');
  return { modeUsed: 'live', promptText, responseText: text };
}
