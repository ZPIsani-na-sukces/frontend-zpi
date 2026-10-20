import { env } from '../config/env';
import { routinesApi } from '../api/routines.api';
import { routinesMockService } from '../mocks/services/routines.mock';
import type { PageDto, RoutineTaskDto, SaveRoutineTaskRequest, TaskOccurrenceDto } from '../types/routines.types';

export const routinesService = {
  getRoutineTasks: (seniorId: string, type?: string, isActive?: boolean, cursor?: string, limit?: number): Promise<PageDto<RoutineTaskDto>> => {
    return env.USE_MOCKS ? routinesMockService.getRoutineTasks(seniorId, type, isActive, cursor, limit) : routinesApi.getRoutineTasks(seniorId, type, isActive, cursor, limit);
  },

  createRoutineTask: (seniorId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return env.USE_MOCKS ? routinesMockService.createRoutineTask(seniorId, data) : routinesApi.createRoutineTask(seniorId, data);
  },

  updateRoutineTask: (seniorId: string, taskId: string, data: SaveRoutineTaskRequest, etag: string | number): Promise<RoutineTaskDto> => {
    return env.USE_MOCKS
      ? routinesMockService.updateRoutineTask(seniorId, taskId, data, etag)
      : routinesApi.updateRoutineTask(seniorId, taskId, data, etag);
  },

  deleteRoutineTask: (seniorId: string, taskId: string, etag: string | number): Promise<void> => {
    return env.USE_MOCKS
      ? routinesMockService.deleteRoutineTask(seniorId, taskId, etag)
      : routinesApi.deleteRoutineTask(seniorId, taskId, etag);
  },

  getTaskOccurrences: (seniorId: string, from: string, to: string, type?: string, taskId?: string, cursor?: string, limit?: number): Promise<PageDto<TaskOccurrenceDto>> => {
    return env.USE_MOCKS ? routinesMockService.getTaskOccurrences(seniorId, from, to, type, taskId, cursor, limit) : routinesApi.getTaskOccurrences(seniorId, from, to, type, taskId, cursor, limit);
  }
};
