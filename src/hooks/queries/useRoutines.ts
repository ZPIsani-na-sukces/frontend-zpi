import { useQuery } from '@tanstack/react-query';
import { routinesService } from '../../services/routines.service';

export const routinesKeys = {
  all: ['routines'] as const,
  lists: () => [...routinesKeys.all, 'list'] as const,
  list: (seniorId: string, type?: string, isActive?: boolean) => [...routinesKeys.lists(), seniorId, type, isActive] as const,
  details: () => [...routinesKeys.all, 'detail'] as const,
  detail: (seniorId: string, taskId: string) => [...routinesKeys.details(), seniorId, taskId] as const,
  occurrencesLists: () => [...routinesKeys.all, 'occurrencesList'] as const,
  occurrencesList: (seniorId: string, from: string, to: string, type?: string, taskId?: string) => [...routinesKeys.occurrencesLists(), seniorId, from, to, type, taskId] as const,
};

export const useRoutineTasks = (seniorId: string | undefined, type?: string, isActive?: boolean) => {
  return useQuery({
    queryKey: routinesKeys.list(seniorId!, type, isActive),
    queryFn: () => routinesService.getRoutineTasks(seniorId!, type, isActive),
    enabled: !!seniorId,
  });
};

export const useTaskOccurrences = (seniorId: string | undefined, from: string, to: string, type?: string, taskId?: string) => {
  return useQuery({
    queryKey: routinesKeys.occurrencesList(seniorId!, from, to, type, taskId),
    queryFn: () => routinesService.getTaskOccurrences(seniorId!, from, to, type, taskId),
    enabled: !!seniorId && !!from && !!to,
  });
};
