import { env } from '../config/env';
import { routinesApi } from '../api/routines.api';
import { routinesMockService } from '../mocks/services/routines.mock';
import type { PageDto, RoutineTaskDto, SaveRoutineTaskRequest, TaskOccurrenceDto } from '../types/routines.types';

export const routinesService = {
  getRoutineTasks: (seniorId: string, type?: string, isActive?: boolean): Promise<PageDto<RoutineTaskDto>> => {
    return env.USE_MOCKS ? routinesMockService.getRoutineTasks(seniorId, type, isActive) : routinesApi.getRoutineTasks(seniorId, type, isActive);
  },

  getRoutineTask: (seniorId: string, taskId: string): Promise<RoutineTaskDto> => {
    return env.USE_MOCKS ? routinesMockService.getRoutineTask(seniorId, taskId) : routinesApi.getRoutineTask(seniorId, taskId);
  },

  createRoutineTask: (seniorId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return env.USE_MOCKS ? routinesMockService.createRoutineTask(seniorId, data) : routinesApi.createRoutineTask(seniorId, data);
  },

  updateRoutineTask: (seniorId: string, taskId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    return env.USE_MOCKS ? routinesMockService.updateRoutineTask(seniorId, taskId, data) : routinesApi.updateRoutineTask(seniorId, taskId, data);
  },

  deleteRoutineTask: (seniorId: string, taskId: string): Promise<void> => {
    return env.USE_MOCKS ? routinesMockService.deleteRoutineTask(seniorId, taskId) : routinesApi.deleteRoutineTask(seniorId, taskId);
  },

  getTaskOccurrences: (seniorId: string, from: string, to: string, type?: string, taskId?: string): Promise<PageDto<TaskOccurrenceDto>> => {
    return env.USE_MOCKS ? routinesMockService.getTaskOccurrences(seniorId, from, to, type, taskId) : routinesApi.getTaskOccurrences(seniorId, from, to, type, taskId);
  }
};
