import type { PageDto, RoutineTaskDto, SaveRoutineTaskRequest, TaskOccurrenceDto } from '../../types/routines.types';
import { mockRoutineTasks, mockTaskOccurrences, setMockRoutineTasks } from '../data/routines.mock';
import { mockCurrentUser } from '../data/care.mock';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const routinesMockService = {
  getRoutineTasks: async (seniorId: string, type?: string, isActive?: boolean): Promise<PageDto<RoutineTaskDto>> => {
    await delay(300);
    let filtered = mockRoutineTasks.filter(t => t.seniorId === seniorId);
    
    if (type) {
      filtered = filtered.filter(t => t.type === type);
    }
    if (isActive !== undefined) {
      filtered = filtered.filter(t => t.isActive === isActive);
    }

    filtered.sort((a, b) => a.title.localeCompare(b.title));

    return {
      items: filtered,
      nextCursor: null
    };
  },

  getRoutineTask: async (seniorId: string, taskId: string): Promise<RoutineTaskDto> => {
    await delay(300);
    const task = mockRoutineTasks.find(t => t.seniorId === seniorId && t.taskId === taskId);
    if (!task) throw new Error('Task not found');
    return task;
  },

  createRoutineTask: async (seniorId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    await delay(500);
    const newTask: RoutineTaskDto = {
      ...data,
      taskId: `task-${Date.now()}`,
      seniorId,
      scheduleRevision: 1,
      reminderOffsetsMinutes: [15, 0],
      createdBy: mockCurrentUser,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: 1
    };
    setMockRoutineTasks([...mockRoutineTasks, newTask]);
    return newTask;
  },

  updateRoutineTask: async (seniorId: string, taskId: string, data: SaveRoutineTaskRequest): Promise<RoutineTaskDto> => {
    await delay(500);
    const index = mockRoutineTasks.findIndex(t => t.seniorId === seniorId && t.taskId === taskId);
    if (index === -1) throw new Error('Task not found');
    
    const updatedTask: RoutineTaskDto = {
      ...mockRoutineTasks[index],
      ...data,
      updatedAt: new Date().toISOString(),
      version: mockRoutineTasks[index].version + 1,
      scheduleRevision: mockRoutineTasks[index].scheduleRevision + 1
    };
    
    const newTasks = [...mockRoutineTasks];
    newTasks[index] = updatedTask;
    setMockRoutineTasks(newTasks);
    
    return updatedTask;
  },

  deleteRoutineTask: async (seniorId: string, taskId: string): Promise<void> => {
    await delay(500);
    const index = mockRoutineTasks.findIndex(t => t.seniorId === seniorId && t.taskId === taskId);
    if (index === -1) throw new Error('Task not found');
    
    const updatedTask = { ...mockRoutineTasks[index], isActive: false, updatedAt: new Date().toISOString(), version: mockRoutineTasks[index].version + 1 };
    const newTasks = [...mockRoutineTasks];
    newTasks[index] = updatedTask;
    setMockRoutineTasks(newTasks);
  },

  getTaskOccurrences: async (seniorId: string, from: string, to: string, type?: string, taskId?: string): Promise<PageDto<TaskOccurrenceDto>> => {
    await delay(300);
    let filtered = mockTaskOccurrences.filter(o => o.seniorId === seniorId);
    
    const fromDate = new Date(from);
    const toDate = new Date(to);
    
    filtered = filtered.filter(o => {
      const scheduled = new Date(o.scheduledAt);
      return scheduled >= fromDate && scheduled < toDate;
    });

    if (type) {
      filtered = filtered.filter(o => o.type === type);
    }
    
    if (taskId) {
      filtered = filtered.filter(o => o.taskId === taskId);
    }

    filtered.sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());

    return {
      items: filtered,
      nextCursor: null
    };
  }
};
