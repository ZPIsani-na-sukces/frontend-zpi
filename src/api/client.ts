import { env } from '../config/env';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

export const apiClient = {
  async get<T>(path: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const url = new URL(`${env.API_URL}${path}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    const response = await fetch(url.toString(), {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new ApiError(response.status, `GET ${path} failed`);
    }
    return response.json();
  },

  async post<T, U = unknown>(path: string, body?: U, options?: { headers?: Record<string, string> }): Promise<T> {
    const isFormData = body instanceof FormData;
    const headers: Record<string, string> = {
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...(options?.headers && !isFormData ? options.headers : {}),
    };

    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'POST',
      headers,
      body: isFormData ? (body as unknown as BodyInit) : (body ? JSON.stringify(body) : undefined),
    });
    if (!response.ok) {
      throw new ApiError(response.status, `POST ${path} failed`);
    }
    return response.json();
  },

  async put<T, U = unknown>(path: string, body?: U, options?: { headers?: Record<string, string> }): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options?.headers,
    };
    
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'PUT',
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      throw new ApiError(response.status, `PUT ${path} failed`);
    }
    return response.json();
  },

  async delete(path: string, options?: { headers?: Record<string, string> }): Promise<void> {
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'DELETE',
      headers: options?.headers,
    });
    if (!response.ok) {
      throw new ApiError(response.status, `DELETE ${path} failed`);
    }
  },
};
