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
  async get<T>(path: string): Promise<T> {
    const response = await fetch(`${env.API_URL}${path}`, {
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

  async delete(path: string): Promise<void> {
    const response = await fetch(`${env.API_URL}${path}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new ApiError(response.status, `DELETE ${path} failed`);
    }
  },
};
