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
    meta: {
      successMessage: 'Dodano zadanie',
      errorMessage: 'Nie udało się dodać zadania',
    },
  });
};

export const useUpdateRoutineTask = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      data,
      etag
    }: {
      taskId: string;
      data: SaveRoutineTaskRequest;
      etag: string | number;
    }) => routinesService.updateRoutineTask(seniorId, taskId, data, etag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: routinesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: routinesKeys.occurrencesLists() });
    },
    meta: {
      successMessage: 'Zaktualizowano zadanie',
      errorMessage: 'Nie udało się zaktualizować zadania',
    },
  });
};

export const useDeleteRoutineTask = (seniorId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, etag }: { taskId: string; etag: string | number }) =>
      routinesService.deleteRoutineTask(seniorId, taskId, etag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: routinesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: routinesKeys.occurrencesLists() });
    },
    meta: {
      successMessage: 'Usunięto zadanie',
      errorMessage: 'Nie udało się usunąć zadania',
    },
  });
};
