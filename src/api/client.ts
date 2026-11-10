import { env } from '../config/env';
import { ApiError, createApiError } from './apiError';
import { REFRESH_EXEMPT_PATHS, refreshSession } from './sessionRefresh';
import { tokenStorage } from './tokenStorage';
import type { QueryParams, RequestOptions } from '../types/api.types';

export { ApiError } from './apiError';
export { tokenStorage } from './tokenStorage';
export { setSessionExpiredHandler } from './sessionRefresh';

export const formatEtag = (etag: string | number): string => {
  const raw = String(etag).trim();
  return raw.startsWith('"') && raw.endsWith('"') ? raw : `"${raw}"`;
};

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestConfig extends RequestOptions {
  body?: unknown;
  params?: QueryParams;
}

const buildUrl = (path: string, params?: QueryParams): string => {
  const url = new URL(`${env.API_URL}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url.toString();
};

const buildHeaders = (customHeaders: Record<string, string> | undefined, hasJsonBody: boolean): Headers => {
  const headers = new Headers(customHeaders);

  if (hasJsonBody && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = tokenStorage.getToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return headers;
};

const buildBody = (body: unknown): BodyInit | undefined => {
  if (body === undefined) return undefined;
  if (body instanceof FormData) return body;
  return JSON.stringify(body);
};

const parseBody = async <T>(response: Response): Promise<T> => {
  if (response.status === 204) return undefined as T;
  const text = await response.text();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiError(response.status, 'Nieprawidłowa odpowiedź z serwera');
  }
};

const requestResponse = async (method: HttpMethod, path: string, config: RequestConfig = {}): Promise<Response> => {
  const { body, params, headers, signal } = config;
  const hasJsonBody = body !== undefined && !(body instanceof FormData);

  const send = async (): Promise<Response> => {
    try {
      return await fetch(buildUrl(path, params), {
        method,
        headers: buildHeaders(headers, hasJsonBody),
        credentials: 'include',
        body: buildBody(body),
        signal,
      });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw error;
      }
      throw new ApiError(0, 'Błąd połączenia z serwerem');
    }
  };

  let response = await send();

  if (response.status === 401 && !REFRESH_EXEMPT_PATHS.includes(path)) {
    await refreshSession();
    response = await send();
  }

  if (!response.ok) {
    throw await createApiError(response, method, path);
  }

  return response;
};

const request = async <T>(method: HttpMethod, path: string, config: RequestConfig = {}): Promise<T> => {
  const response = await requestResponse(method, path, config);
  return parseBody<T>(response);
};

export const apiClient = {
  get: <T>(path: string, params?: QueryParams, options?: RequestOptions): Promise<T> =>
    request<T>('GET', path, { ...options, params }),

  getBlob: async (path: string, params?: QueryParams, options?: RequestOptions): Promise<Blob> => {
    const response = await requestResponse('GET', path, { ...options, params });
    return response.blob();
  },

  post: <T, U = unknown>(path: string, body?: U, options?: RequestOptions): Promise<T> =>
    request<T>('POST', path, { ...options, body }),

  put: <T, U = unknown>(path: string, body?: U, options?: RequestOptions): Promise<T> =>
    request<T>('PUT', path, { ...options, body }),

  delete: <T = void>(path: string, options?: RequestConfig): Promise<T> =>
    request<T>('DELETE', path, options),
};
