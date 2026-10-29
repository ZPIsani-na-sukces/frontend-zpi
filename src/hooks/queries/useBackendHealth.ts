import { useQuery } from '@tanstack/react-query';
import { healthService } from '../../services/health.service';
import type { BackendHealthResult } from '../../types/health.types';

export const BACKEND_HEALTH_QUERY_KEY = ['backendHealth'] as const;

const UNHEALTHY_POLL_INTERVAL_MS = 10_000;
const HEALTHY_POLL_INTERVAL_MS = 30_000;

export const useBackendHealth = () => {
  return useQuery<BackendHealthResult>({
    queryKey: BACKEND_HEALTH_QUERY_KEY,
    queryFn: () => healthService.checkHealth(),
    staleTime: 0,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: (q) =>
      q.state.data && q.state.data.status !== 'healthy'
        ? UNHEALTHY_POLL_INTERVAL_MS
        : HEALTHY_POLL_INTERVAL_MS,
    meta: {
      hideErrorToast: true,
    },
  });
};


