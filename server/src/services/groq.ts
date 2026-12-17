import { env } from '../config/env.js';

function trimPrompt(user: string): string {
  const MAX = 12000;
  if (user.length <= MAX) return user;
  return user.slice(0, 9000) + '\n...[trimmed]...\n' + user.slice(-3000);
}

export async function groqJson<T>(system: string, user: string): Promise<T> {
  if (!env.GROQ_API_KEY) throw new Error('Groq is not configured. Add GROQ_API_KEY to the server environment.');
  const prompt = trimPrompt(user);
  let last: unknown;
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.GROQ_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: env.GROQ_MODEL,
        temperature: 0.2,
        max_completion_tokens: 1000,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: system + ' Return valid JSON only. Never invent facts; use null or empty arrays for unknown information.' },
          { role: 'user', content: prompt },
        ],
      }),
      signal: AbortSignal.timeout(35000),
    });
    const raw = await response.text();
    if (!response.ok) {
      last = new Error(`Groq API error (${response.status}): ${raw.slice(0, 500)}`);
      if (response.status < 500 && response.status !== 429) break;
      continue;
    }
    try {
      const data = JSON.parse(raw);
      const content = data.choices?.[0]?.message?.content;
      if (!content) throw new Error('Groq returned empty content');
      return JSON.parse(content) as T;
    } catch (e) { last = e; }
  }
  throw last instanceof Error ? last : new Error('Groq request failed');
}

export async function groqText(system: string, user: string) {
  const out = await groqJson<{ text: string }>(system + ' Return JSON with one string property named text.', user);
  return out.text;
}
