import { apiClient, formatEtag } from './client';
import type { PageDto, RoutineTaskDto, SaveRoutineTaskRequest, TaskOccurrenceDto } from '../types/routines.types';

export const routinesApi = {
  getRoutineTasks: (seniorId: string, type?: string, isActive?: boolean, cursor?: string, limit?: number): Promise<PageDto<RoutineTaskDto>> => {
    return apiClient.get<PageDto<RoutineTaskDto>>(`/seniors/${seniorId}/routine-tasks`, { type, isActive, cursor, limit });
  },

  createRoutineTask: (seniorId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return apiClient.post<RoutineTaskDto, SaveRoutineTaskRequest>(`/seniors/${seniorId}/routine-tasks`, data);
  },

  updateRoutineTask: (seniorId: string, taskId: string, data: SaveRoutineTaskRequest, etag: string | number): Promise<RoutineTaskDto> => {
    return apiClient.put<RoutineTaskDto, SaveRoutineTaskRequest>(
      `/seniors/${seniorId}/routine-tasks/${taskId}`,
      data,
      { headers: { 'If-Match': formatEtag(etag) } }
    );
  },

  deleteRoutineTask: (seniorId: string, taskId: string, etag: string | number): Promise<void> => {
    return apiClient.delete(`/seniors/${seniorId}/routine-tasks/${taskId}`, {
      headers: { 'If-Match': formatEtag(etag) }
    });
  },

  getTaskOccurrences: (seniorId: string, from: string, to: string, type?: string, taskId?: string, cursor?: string, limit?: number): Promise<PageDto<TaskOccurrenceDto>> => {
    return apiClient.get<PageDto<TaskOccurrenceDto>>(`/seniors/${seniorId}/task-occurrences`, { from, to, type, taskId, cursor, limit });
  }
};
