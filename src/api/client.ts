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

  async post<T, U = unknown>(path: string, body?: U): Promise<T> {
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      throw new ApiError(response.status, `POST ${path} failed`);
    }
    return response.json();
  },

  async put<T, U = unknown>(path: string, body?: U): Promise<T> {
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) {
      throw new ApiError(response.status, `PUT ${path} failed`);
    }
    return response.json();
  },

  async delete(path: string): Promise<void> {
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new ApiError(response.status, `DELETE ${path} failed`);
    }
  },
};
