import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { incidentsService } from '../../services/incidents.service';
import type { GetIncidentsParams } from '../../types/incidents.types';

export const incidentsKeys = {
  all: ['incidents'] as const,
  lists: () => [...incidentsKeys.all, 'list'] as const,
  list: (seniorId: string, params?: Omit<GetIncidentsParams, 'cursor'>) =>
    [...incidentsKeys.lists(), seniorId, params] as const,
  details: () => [...incidentsKeys.all, 'detail'] as const,
  detail: (seniorId: string, incidentId: string) =>
    [...incidentsKeys.details(), seniorId, incidentId] as const,
};

export const useIncidents = (
  seniorId?: string,
  params?: Omit<GetIncidentsParams, 'cursor'>
) => {
  return useInfiniteQuery({
    queryKey: incidentsKeys.list(seniorId!, params),
    queryFn: ({ pageParam }) =>
      incidentsService.getIncidents(seniorId!, {
        ...params,
        cursor: pageParam as string | undefined,
      }),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
    enabled: !!seniorId,
  });
};

export const useIncident = (
  seniorId?: string | null,
  incidentId?: string | null
) => {
  return useQuery({
    queryKey: incidentsKeys.detail(seniorId!, incidentId!),
    queryFn: () => incidentsService.getIncidentById(seniorId!, incidentId!),
    enabled: !!seniorId && !!incidentId,
  });
};

