import React, { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { BACKEND_HEALTH_QUERY_KEY, useBackendHealth } from '../../hooks/queries/useBackendHealth';
import { Spinner } from '../ui/Spinner';
import { BackendUnavailableScreen } from './BackendUnavailableScreen';

export interface BackendConnectionGuardProps {
  children: React.ReactNode;
}

export const BackendConnectionGuard: React.FC<BackendConnectionGuardProps> = ({ children }) => {
  const queryClient = useQueryClient();
  const { data: health, isLoading, isFetching, refetch } = useBackendHealth();
  const wasUnavailableRef = useRef(false);

  const isUnavailable = Boolean(health && health.status !== 'healthy');

  useEffect(() => {
    if (!health) return;

    if (health.status !== 'healthy') {
      wasUnavailableRef.current = true;
      return;
    }

    if (wasUnavailableRef.current) {
      wasUnavailableRef.current = false;
      toast.success('Przywrócono połączenie z serwerem');
      void queryClient.invalidateQueries({
        predicate: (query) => query.queryKey[0] !== BACKEND_HEALTH_QUERY_KEY[0],
      });
    }
  }, [health, queryClient]);

  if (isLoading && !health) {
    return (
      <div className="min-h-dvh w-full bg-background flex items-center justify-center p-6">
        <Spinner size="lg" label="Sprawdzanie połączenia z serwerem..." />
      </div>
    );
  }

  if (isUnavailable) {
    return (
      <BackendUnavailableScreen
        isRetrying={isFetching}
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  return <>{children}</>;
};
