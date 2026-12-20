import type { ProblemDetails } from '@/types/problem';

export class ApiError extends Error {
  readonly status: number;
  readonly problem: ProblemDetails | null;

  constructor(status: number, problem: ProblemDetails | null, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.problem = problem;
  }
}

const NETWORK_MESSAGE = 'Сервер не ответил. Проверьте соединение и попробуйте ещё раз.';
const FALLBACK_MESSAGE = 'Что-то пошло не так. Попробуйте ещё раз.';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readErrors(value: unknown): Record<string, string[]> | undefined {
  if (!isRecord(value)) return undefined;
  const result: Record<string, string[]> = {};
  for (const [key, messages] of Object.entries(value)) {
    if (Array.isArray(messages)) {
      result[key] = messages.filter((m): m is string => typeof m === 'string');
    } else if (typeof messages === 'string') {
      result[key] = [messages];
    }
  }
  return result;
}

function parseProblemDetails(value: unknown): ProblemDetails | null {
  if (!isRecord(value)) return null;
  return {
    status: typeof value.status === 'number' ? value.status : undefined,
    title: typeof value.title === 'string' ? value.title : undefined,
    detail: typeof value.detail === 'string' ? value.detail : undefined,
    errors: readErrors(value.errors),
  };
}

function messageFor(status: number, problem: ProblemDetails | null) {
  if (problem?.detail) return problem.detail;
  if (status === 400) return 'Проверьте правильность заполнения полей.';
  if (status === 404) return 'Запрошенные данные не найдены.';
  if (status === 409) return 'Такая запись уже существует.';
  if (status >= 500) return 'На сервере произошла ошибка. Попробуйте ещё раз чуть позже.';
  return problem?.title ?? 'Не удалось выполнить запрос.';
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

async function send(path: string, init?: RequestInit): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(path, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    });
  } catch (error) {
    if (init?.signal?.aborted) throw error;
    throw new ApiError(0, null, NETWORK_MESSAGE);
  }

  if (!response.ok) {
    if (response.status === 502 || response.status === 504) throw new ApiError(0, null, NETWORK_MESSAGE);
    const problem = parseProblemDetails(await readJson(response));
    throw new ApiError(response.status, problem, messageFor(response.status, problem));
  }
  return response;
}

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await send(path, { signal });
  return (await response.json()) as T;
}

export async function sendJson<T>(path: string, method: 'POST' | 'PATCH', body: unknown): Promise<T> {
  const response = await send(path, { method, body: JSON.stringify(body) });
  return (await response.json()) as T;
}

export async function sendDelete(path: string): Promise<void> {
  await send(path, { method: 'DELETE' });
}

export function isApiError(error: unknown, status?: number): error is ApiError {
  return error instanceof ApiError && (status === undefined || error.status === status);
}

export function errorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : FALLBACK_MESSAGE;
}

function humanizeFieldMessage(message: string) {
  if (/could not be converted/i.test(message)) return 'Некорректное значение';
  if (/field is required/i.test(message)) return 'Обязательное поле';
  return message;
}

interface FormErrors<F extends string> {
  fields: Partial<Record<F, string>>;
  general: string | null;
}

export function toFormErrors<F extends string>(
  error: unknown,
  fields: readonly F[],
  conflict?: { field: F; message: string },
): FormErrors<F> {
  const result: FormErrors<F> = { fields: {}, general: null };
  if (!(error instanceof ApiError)) {
    result.general = FALLBACK_MESSAGE;
    return result;
  }

  if (error.status === 409 && conflict) {
    result.fields[conflict.field] = conflict.message;
    return result;
  }

  const raw = error.problem?.errors;
  if (error.status === 400 && raw) {
    const unmatched: string[] = [];
    for (const [key, messages] of Object.entries(raw)) {
      const normalized = key.replace(/^\$\.?/, '').toLowerCase();
      const field = fields.find((f) => f.toLowerCase() === normalized);
      const text = messages.map(humanizeFieldMessage).join(' ');
      if (field) result.fields[field] = text;
      else if (text) unmatched.push(text);
    }
    if (unmatched.length > 0) result.general = unmatched.join(' ');
    if (Object.keys(result.fields).length === 0 && !result.general) result.general = error.message;
    return result;
  }

  result.general = error.message;
  return result;
}
