import { env } from '../config/env';
import { healthApi } from '../api/health.api';
import { healthMockService } from '../mocks/services/health.mock';
import type { BackendHealthResult } from '../types/health.types';

export const healthService = {
  checkHealth: (): Promise<BackendHealthResult> => {
    return env.USE_MOCKS ? healthMockService.checkHealth() : healthApi.checkHealth();
  },
};


