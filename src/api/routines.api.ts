import { apiClient } from './client';
import type { PageDto, RoutineTaskDto, SaveRoutineTaskRequest, TaskOccurrenceDto } from '../types/routines.types';

export const routinesApi = {
  getRoutineTasks: (seniorId: string, type?: string, isActive?: boolean): Promise<PageDto<RoutineTaskDto>> => {
    return apiClient.get<PageDto<RoutineTaskDto>>(`/seniors/${seniorId}/routine-tasks`, { type, isActive });
  },

  getRoutineTask: (seniorId: string, taskId: string): Promise<RoutineTaskDto> => {
    return apiClient.get<RoutineTaskDto>(`/seniors/${seniorId}/routine-tasks/${taskId}`);
  },

  createRoutineTask: (seniorId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return apiClient.post<RoutineTaskDto, SaveRoutineTaskRequest>(`/seniors/${seniorId}/routine-tasks`, data);
  },

  updateRoutineTask: (seniorId: string, taskId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return apiClient.put<RoutineTaskDto, SaveRoutineTaskRequest>(`/seniors/${seniorId}/routine-tasks/${taskId}`, data);
  },

  deleteRoutineTask: (seniorId: string, taskId: string): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/routine-tasks/${taskId}`);
  },

  getTaskOccurrences: (seniorId: string, from: string, to: string, type?: string, taskId?: string): Promise<PageDto<TaskOccurrenceDto>> => {
    return apiClient.get<PageDto<TaskOccurrenceDto>>(`/seniors/${seniorId}/task-occurrences`, { from, to, type, taskId });
  }
};
