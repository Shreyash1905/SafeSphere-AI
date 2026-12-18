import type {
  HealthStatus,
  MessageSourceType,
  ResponseStyle,
  ScamAnalysisResult,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function buildUrl(path: string): string {
  return API_BASE ? `${API_BASE}${path}` : path;
}

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status = 500, code = 'API_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

async function requestJson<T>(
  path: string,
  options?: RequestInit
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(path), {
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
      ...options,
    });
  } catch (err: any) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    throw new ApiError(
      'Unable to connect to the SafeSphere backend server. Ensure the Express server is running on port 3001.',
      0,
      'NETWORK_ERROR'
    );
  }

  let payload: any = null;
  try {
    payload = await response.json();
  } catch {
    throw new ApiError(
      `Server returned an invalid response (HTTP ${response.status}).`,
      response.status,
      'INVALID_RESPONSE'
    );
  }

  if (!response.ok || !payload?.ok) {
    const errorMessage =
      payload?.error?.message ||
      `Request failed with status ${response.status}.`;
    const errorCode = payload?.error?.code || 'API_ERROR';
    throw new ApiError(errorMessage, response.status, errorCode);
  }

  return payload as T;
}

export async function checkHealth(): Promise<HealthStatus> {
  return requestJson<HealthStatus>('/api/health', { method: 'GET' });
}

export async function sendChatMessage(
  params: {
    message: string;
    history: Array<{ role: 'user' | 'assistant'; content: string }>;
    responseStyle: ResponseStyle;
  },
  signal?: AbortSignal
): Promise<{ reply: string; model: string; timestamp: string }> {
  const res = await requestJson<{
    ok: true;
    data: { reply: string; model: string; timestamp: string };
  }>('/api/chat', {
    method: 'POST',
    body: JSON.stringify(params),
    signal,
  });
  return res.data;
}

export async function analyzeSuspiciousMessage(
  params: {
    content: string;
    sourceType: MessageSourceType;
  },
  signal?: AbortSignal
): Promise<ScamAnalysisResult> {
  const res = await requestJson<{
    ok: true;
    data: ScamAnalysisResult;
  }>('/api/analyze-message', {
    method: 'POST',
    body: JSON.stringify(params),
    signal,
  });
  return res.data;
}
