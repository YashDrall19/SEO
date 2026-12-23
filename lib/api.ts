export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, '') || 'http://127.0.0.1:8000/api/v1';

export class ApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

let csrfToken = '';
let sessionVersion = 0;

export function resetClientSession() {
  sessionVersion++;
  csrfToken = '';
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback;
  const obj = payload as Record<string, unknown>;
  if (obj.error && typeof obj.error === 'object') {
    const err = obj.error as Record<string, unknown>;
    if (typeof err.message === 'string' && err.message) return err.message;
  }
  if (typeof obj.detail === 'string') return obj.detail;
  if (typeof obj.message === 'string') return obj.message;
  const firstKey = Object.keys(obj)[0];
  if (firstKey) {
    const val = obj[firstKey];
    if (Array.isArray(val) && typeof val[0] === 'string') return `${firstKey}: ${val[0]}`;
    if (typeof val === 'string') return val;
  }
  return fallback;
}

export interface ApiRequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  auth?: boolean;
  responseType?: 'json' | 'blob';
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { body, auth = true, responseType = 'json', headers = {}, ...rest } = options;
  if (!/^\/(?!\/)/.test(path) || /[\\#]/.test(path)) throw new Error('Invalid API path.');
  const version = sessionVersion;
  const method = (rest.method ?? 'GET').toUpperCase();
  const sessionRequest = path === '/auth/browser/';
  const url = auth ? '/api/rankpilot' + path.replace(/\/(?=\?|$)/, '') : API_BASE_URL + path;
  const requestHeaders = new Headers(headers);
  if (body !== undefined) requestHeaders.set('Content-Type', 'application/json');
  if (auth && !['GET', 'HEAD'].includes(method)) {
    if (!csrfToken) await apiRequest('/auth/browser/');
    requestHeaders.set('X-CSRFToken', csrfToken);
  }
  if (version !== sessionVersion) throw new Error('Session changed.');
  const response = await fetch(url, {
    ...rest,
    cache: 'no-store',
    credentials: auth ? 'same-origin' : 'omit',
    redirect: 'error',
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (version !== sessionVersion) throw new Error('Session changed.');
  if (auth && !sessionRequest && response.status === 401) {
    window.dispatchEvent(new Event('rankpilot:session-ended'));
  }
  if (auth && response.status === 403) csrfToken = '';

  if (response.ok && responseType === 'blob') return (await response.blob()) as T;

  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => null);
  if (version !== sessionVersion) throw new Error('Session changed.');
  if (sessionRequest && response.ok && data?.csrfToken) csrfToken = data.csrfToken;
  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(data, `Request failed with status ${response.status}`),
      response.status,
      data,
    );
  }

  return data as T;
}
