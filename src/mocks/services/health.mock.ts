import type { BackendHealthResult } from '../../types/health.types';

export const healthMockService = {
  checkHealth: async (): Promise<BackendHealthResult> => {
    return {
      status: 'healthy',
    };
  },
};


