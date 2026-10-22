import { useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsService } from '../../services/incidents.service';
import { incidentsKeys } from '../queries/useIncidents';
import { notificationsKeys } from '../queries/useNotifications';
import type { ResolveIncidentRequest } from '../../types/incidents.types';

export const useAcknowledgeIncident = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      seniorId,
      incidentId,
    }: {
      seniorId: string;
      incidentId: string;
    }) => incidentsService.acknowledgeIncident(seniorId, incidentId),
    onSuccess: (updated) => {
      queryClient.setQueryData(
        incidentsKeys.detail(updated.seniorId, updated.incidentId),
        updated
      );
      queryClient.invalidateQueries({ queryKey: incidentsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
    meta: {
      successMessage: 'Zgłoszenie zostało potwierdzone',
      errorMessage: 'Nie udało się potwierdzić zgłoszenia',
    },
  });
};

export const useResolveIncident = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      seniorId,
      incidentId,
      data,
    }: {
      seniorId: string;
      incidentId: string;
      data: ResolveIncidentRequest;
    }) => incidentsService.resolveIncident(seniorId, incidentId, data),
    onSuccess: (updated) => {
      queryClient.setQueryData(
        incidentsKeys.detail(updated.seniorId, updated.incidentId),
        updated
      );
      queryClient.invalidateQueries({ queryKey: incidentsKeys.lists() });
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
    meta: {
      successMessage: 'Zgłoszenie zostało zamknięte',
      errorMessage: 'Nie udało się zamknąć zgłoszenia',
    },
  });
};

