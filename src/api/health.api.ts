import { env } from '../config/env';
import type { BackendHealthResult } from '../types/health.types';

const HEALTH_TIMEOUT_MS = 5000;

const getBackendBaseUrl = (): string => {
  return env.API_URL.replace(/\/api\/v\d+\/?$/, '').replace(/\/$/, '');
};

export const healthApi = {
  checkHealth: async (): Promise<BackendHealthResult> => {
    try {
      const response = await fetch(`${getBackendBaseUrl()}/health/ready`, {
        method: 'GET',
        cache: 'no-store',
        signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
      });

      return {
        status: response.ok ? 'healthy' : 'unavailable',
      };
    } catch {
      return {
        status: 'unavailable',
      };
    }
  },
};



