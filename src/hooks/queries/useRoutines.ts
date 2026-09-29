import { useInfiniteQuery } from '@tanstack/react-query';
import { routinesService } from '../../services/routines.service';

export const routinesKeys = {
  all: ['routines'] as const,
  lists: () => [...routinesKeys.all, 'list'] as const,
  list: (seniorId: string, type?: string, isActive?: boolean, limit?: number) => [...routinesKeys.lists(), seniorId, type, isActive, limit] as const,
  occurrencesLists: () => [...routinesKeys.all, 'occurrencesList'] as const,
  occurrencesList: (seniorId: string, from: string, to: string, type?: string, taskId?: string, limit?: number) => [...routinesKeys.occurrencesLists(), seniorId, from, to, type, taskId, limit] as const,
};

export const useRoutineTasks = (seniorId: string | undefined, type?: string, isActive?: boolean, limit: number = 10) => {
  return useInfiniteQuery({
    queryKey: routinesKeys.list(seniorId!, type, isActive, limit),
    queryFn: ({ pageParam }) => routinesService.getRoutineTasks(seniorId!, type, isActive, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
    enabled: !!seniorId,
  });
};

export const useTaskOccurrences = (seniorId: string | undefined, from: string, to: string, type?: string, taskId?: string, limit: number = 10) => {
  return useInfiniteQuery({
    queryKey: routinesKeys.occurrencesList(seniorId!, from, to, type, taskId, limit),
    queryFn: ({ pageParam }) => routinesService.getTaskOccurrences(seniorId!, from, to, type, taskId, pageParam as string | undefined, limit),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
    enabled: !!seniorId && !!from && !!to,
  });
};
