import { env } from '../config/env.js';

function cfg(bankId?: string) {
  if (!env.HINDSIGHT_API_KEY) throw new Error('Hindsight is not configured. Add HINDSIGHT_API_KEY.');
  if (!bankId) throw new Error('This workspace has no Hindsight memory bank.');
  return {
    bank: bankId,
    key: env.HINDSIGHT_API_KEY,
    base: env.HINDSIGHT_BASE_URL.replace(/\/$/, ''),
  };
}

async function request(path: string, method: string, body?: unknown) {
  if (!env.HINDSIGHT_API_KEY) throw new Error('Hindsight is not configured. Add HINDSIGHT_API_KEY.');
  const c = {
    key: env.HINDSIGHT_API_KEY,
    base: env.HINDSIGHT_BASE_URL.replace(/\/$/, ''),
  };
  const response = await fetch(`${c.base}/v1/default${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${c.key}`,
      'Content-Type': 'application/json',
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    signal: AbortSignal.timeout(30000),
  });
  const raw = await response.text();
  let data: any;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { message: raw };
  }
  if (!response.ok) {
    throw new Error(`Hindsight ${method} ${path} failed (${response.status}): ${data.detail || data.message || raw}`);
  }
  return data;
}

export async function ensureBank(bankId: string) {
  return request('/banks/' + encodeURIComponent(bankId), 'PUT', {
    name: 'ClientMind AI Workspace',
    reflect_mission: 'You are a deal intelligence agent. Use only relevant client-scoped memories to help prepare meetings, track commitments and recommend next steps.',
    retain_mission: 'Retain client requirements, budgets, timelines, communication preferences, objections, decisions, promises, pending tasks and explicit deal outcomes. Preserve timestamps and client context. Do not infer unstated facts.',
    observations_mission: 'Consolidate stable client preferences, evolving requirements, recurring objections and strategies associated with recorded successful or unsuccessful outcomes.',
  });
}

export async function retainClientMemory(input: {
  bankId: string;
  clientId: string;
  clientName: string;
  workspaceId: string;
  content: string;
  meetingId: string;
  occurredAt: string;
  synthetic?: boolean;
}) {
  const c = cfg(input.bankId);
  const tags = [`workspace:${input.workspaceId}`, `client:${input.clientId}`];
  const res = await fetch(`${c.base}/v1/default/banks/${encodeURIComponent(c.bank)}/memories`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${c.key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      async: false,
      items: [
        {
          content: input.content,
          context: `Client ${input.clientName}. ${input.synthetic ? 'Synthetic demonstration history.' : 'Confirmed workspace client interaction.'}`,
          document_id: `clientmind-meeting-${input.meetingId}`,
          timestamp: input.occurredAt,
          tags,
          metadata: {
            workspaceId: input.workspaceId,
            clientId: input.clientId,
            meetingId: input.meetingId,
            synthetic: String(!!input.synthetic),
          },
        },
      ],
    }),
    signal: AbortSignal.timeout(60000),
  });
  const raw = await res.text();
  let data: any;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { message: raw };
  }
  if (!res.ok) {
    throw new Error(`Hindsight retain failed (${res.status}): ${data.detail || data.message || raw}`);
  }
  return data;
}

export async function recallClientMemory(input: {
  bankId: string;
  clientId: string;
  workspaceId: string;
  query: string;
}) {
  const c = cfg(input.bankId);
  const response = await fetch(`${c.base}/v1/default/banks/${encodeURIComponent(c.bank)}/memories/recall`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${c.key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: input.query,
      tags: [`workspace:${input.workspaceId}`, `client:${input.clientId}`],
      tags_match: 'all_strict',
      types: ['world', 'experience', 'observation'],
      budget: 'high',
      trace: true,
    }),
    signal: AbortSignal.timeout(30000),
  });
  const raw = await response.text();
  let data: any;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { message: raw };
  }
  if (!response.ok) {
    throw new Error(`Hindsight recall failed (${response.status}): ${data.detail || data.message || raw}`);
  }
  return data;
}

export async function checkHindsight(bankId?: string) {
  if (!env.HINDSIGHT_API_KEY) {
    return { configured: false, connected: false, reason: 'HINDSIGHT_API_KEY missing' };
  }
  if (!bankId) {
    return { configured: true, connected: false, reason: 'Workspace memory bank missing' };
  }
  try {
    const c = cfg(bankId);
    const r = await fetch(`${c.base}/v1/default/banks/${encodeURIComponent(bankId)}/stats`, {
      headers: { Authorization: `Bearer ${c.key}` },
      signal: AbortSignal.timeout(8000),
    });
    return { configured: true, connected: r.ok, bankId, status: r.status };
  } catch (e) {
    return {
      configured: true,
      connected: false,
      reason: e instanceof Error ? e.message : 'Connection failed',
    };
  }
}
