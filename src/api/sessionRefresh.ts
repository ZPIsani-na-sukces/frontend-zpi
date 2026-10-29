import { env } from '../config/env';
import { ApiError, createApiError } from './apiError';
import { tokenStorage } from './tokenStorage';

export const REFRESH_PATH = '/auth/refresh';

export const REFRESH_EXEMPT_PATHS: readonly string[] = [
  '/auth/login',
  REFRESH_PATH,
  '/auth/registrations',
  '/auth/phone-verifications',
  '/auth/phone-verifications/confirm',
  '/auth/password-reset-requests',
  '/auth/password-resets',
  '/auth/password-resets/verify',
  '/auth/email-verifications/confirm',
];

const SESSION_EXPIRED_MESSAGE = 'Session expired';

let refreshPromise: Promise<void> | null = null;
let sessionExpiredHandler: (() => void) | null = null;

export const setSessionExpiredHandler = (handler: (() => void) | null): void => {
  sessionExpiredHandler = handler;
};

const hasAccessToken = (payload: unknown): payload is { accessToken: string } =>
  typeof payload === 'object' &&
  payload !== null &&
  typeof (payload as { accessToken?: unknown }).accessToken === 'string';

const performRefresh = async (): Promise<void> => {
  let response: Response;
  try {
    response = await fetch(`${env.API_URL}${REFRESH_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ clientType: 'web' }),
    });
  } catch {
    throw new ApiError(0, 'Błąd połączenia z serwerem');
  }

  if (!response.ok) {
    throw await createApiError(response, 'POST', REFRESH_PATH);
  }

  const payload: unknown = await response.json();
  if (!hasAccessToken(payload)) {
    throw new ApiError(502, 'Invalid refresh response');
  }

  tokenStorage.setToken(payload.accessToken);
};

const isAuthRejection = (error: unknown): boolean =>
  error instanceof ApiError && (error.status === 401 || error.status === 403);

export const refreshSession = (): Promise<void> => {
  if (!refreshPromise) {
    refreshPromise = performRefresh()
      .catch((error: unknown) => {
        if (isAuthRejection(error)) {
          tokenStorage.setToken(null);
          sessionExpiredHandler?.();
          throw new ApiError(401, SESSION_EXPIRED_MESSAGE);
        }
        throw error;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};
