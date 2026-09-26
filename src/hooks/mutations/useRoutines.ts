import { useMutation, useQueryClient } from '@tanstack/react-query';
import { routinesService } from '../../services/routines.service';
import { routinesKeys } from '../queries/useRoutines';
import type { SaveRoutineTaskRequest } from '../../types/routines.types';

export const useCreateRoutineTask = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SaveRoutineTaskRequest) => routinesService.createRoutineTask(seniorId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: routinesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: routinesKeys.occurrencesLists() });
    },
  });
};

export const useUpdateRoutineTask = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, data }: { taskId: string; data: SaveRoutineTaskRequest }) => 
      routinesService.updateRoutineTask(seniorId, taskId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: routinesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: routinesKeys.detail(seniorId, variables.taskId) });
      queryClient.invalidateQueries({ queryKey: routinesKeys.occurrencesLists() });
    },
  });
};

export const useDeleteRoutineTask = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => routinesService.deleteRoutineTask(seniorId, taskId),
    onSuccess: (_, taskId) => {
      queryClient.invalidateQueries({ queryKey: routinesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: routinesKeys.detail(seniorId, taskId) });
      queryClient.invalidateQueries({ queryKey: routinesKeys.occurrencesLists() });
    },
  });
};
