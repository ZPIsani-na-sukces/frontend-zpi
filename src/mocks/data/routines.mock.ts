import type { RoutineTaskDto, TaskOccurrenceDto } from '../../types/routines.types';
import { mockCurrentUser } from './care.mock';

// Generate some mock dates
const now = new Date();
const today = now.toISOString().split('T')[0];
const todayDate = new Date(today);

const tomorrowDate = new Date(todayDate);
tomorrowDate.setDate(tomorrowDate.getDate() + 1);

const yesterdayDate = new Date(todayDate);
yesterdayDate.setDate(yesterdayDate.getDate() - 1);
const yesterday = yesterdayDate.toISOString().split('T')[0];

export let mockRoutineTasks: RoutineTaskDto[] = [
  {
    taskId: 'task-1',
    seniorId: 'sen-1', // Assuming this is mockSenior.userId
    type: 'medication',
    title: 'Aspiryna',
    instructions: 'Jedna tabletka po posiłku',
    startsOn: yesterday,
    endsOn: null,
    isActive: true,
    schedule: {
      timeZone: 'Europe/Warsaw',
      daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
      times: ['08:00:00', '20:00:00']
    },
    scheduleRevision: 1,
    reminderOffsetsMinutes: [15, 0],
    createdBy: mockCurrentUser,
    createdAt: new Date(now.getTime() - 86400000).toISOString(),
    updatedAt: new Date(now.getTime() - 86400000).toISOString(),
    version: 1
  },
  {
    taskId: 'task-2',
    seniorId: 'sen-1',
    type: 'meal',
    title: 'Obiad',
    instructions: 'Lekki obiad, dużo warzyw',
    startsOn: yesterday,
    endsOn: null,
    isActive: true,
    schedule: {
      timeZone: 'Europe/Warsaw',
      daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
      times: ['14:00:00']
    },
    scheduleRevision: 1,
    reminderOffsetsMinutes: [15, 0],
    createdBy: mockCurrentUser,
    createdAt: new Date(now.getTime() - 86400000).toISOString(),
    updatedAt: new Date(now.getTime() - 86400000).toISOString(),
    version: 1
  }
];



for (let i = 3; i <= 25; i++) {
  mockRoutineTasks.push({
    taskId: `task-${i}`,
    seniorId: 'sen-1',
    type: i % 2 === 0 ? 'meal' : 'hydration',
    title: `Zadanie rutynowe ${i}`,
    instructions: `Instrukcja do zadania ${i}`,
    startsOn: yesterday,
    endsOn: null,
    isActive: true,
    schedule: {
      timeZone: 'Europe/Warsaw',
      daysOfWeek: [1, 2, 3, 4, 5, 6, 7],
      times: [`10:00:00`]
    },
    scheduleRevision: 1,
    reminderOffsetsMinutes: [15, 0],
    createdBy: mockCurrentUser,
    createdAt: new Date(now.getTime() - i * 86400000).toISOString(),
    updatedAt: new Date(now.getTime() - i * 86400000).toISOString(),
    version: 1
  });
}


export const setMockRoutineTasks = (tasks: RoutineTaskDto[]) => {
  mockRoutineTasks = tasks;
};

// Generate some occurrences based on the tasks for today
const today0800 = new Date(`${today}T08:00:00.000Z`); // Using UTC for simplicity in mock
const today1400 = new Date(`${today}T14:00:00.000Z`);
const today2000 = new Date(`${today}T20:00:00.000Z`);

export let mockTaskOccurrences: TaskOccurrenceDto[] = [
  {
    occurrenceId: 'occ-1',
    seniorId: 'sen-1',
    taskId: 'task-1',
    scheduleRevision: 1,
    type: 'medication',
    title: 'Aspiryna',
    instructions: 'Jedna tabletka po posiłku',
    scheduledAt: today0800.toISOString(),
    timeZone: 'Europe/Warsaw',
    status: 'confirmed',
    reminderAt: [
      new Date(today0800.getTime() - 15 * 60000).toISOString(),
      today0800.toISOString()
    ],
    decision: {
      clientOperationId: 'op-1',
      decision: 'confirmed',
      performedAt: new Date(today0800.getTime() + 5 * 60000).toISOString(),
      receivedAt: new Date(today0800.getTime() + 5 * 60000).toISOString(),
      recordedByUserId: 'sen-1'
    },
    updatedAt: new Date(today0800.getTime() + 5 * 60000).toISOString()
  },
  {
    occurrenceId: 'occ-2',
    seniorId: 'sen-1',
    taskId: 'task-2',
    scheduleRevision: 1,
    type: 'meal',
    title: 'Obiad',
    instructions: 'Lekki obiad, dużo warzyw',
    scheduledAt: today1400.toISOString(),
    timeZone: 'Europe/Warsaw',
    status: today1400 < now ? 'missed' : 'pending',
    reminderAt: [
      new Date(today1400.getTime() - 15 * 60000).toISOString(),
      today1400.toISOString()
    ],
    decision: null,
    updatedAt: today1400.toISOString()
  },
  {
    occurrenceId: 'occ-3',
    seniorId: 'sen-1',
    taskId: 'task-1',
    scheduleRevision: 1,
    type: 'medication',
    title: 'Aspiryna',
    instructions: 'Jedna tabletka po posiłku',
    scheduledAt: today2000.toISOString(),
    timeZone: 'Europe/Warsaw',
    status: 'pending',
    reminderAt: [
      new Date(today2000.getTime() - 15 * 60000).toISOString(),
      today2000.toISOString()
    ],
    decision: null,
    updatedAt: today2000.toISOString()
  }
];


for (let i = 4; i <= 30; i++) {
  const occTime = new Date(todayDate);
  occTime.setHours(8 + (i % 10), 0, 0, 0);
  
  mockTaskOccurrences.push({
    occurrenceId: `occ-${i}`,
    seniorId: 'sen-1',
    taskId: `task-${i % 25 + 1}`,
    scheduleRevision: 1,
    type: i % 2 === 0 ? 'meal' : 'hydration',
    title: `Wykonanie zadania ${i}`,
    instructions: `Instrukcja ${i}`,
    scheduledAt: occTime.toISOString(),
    timeZone: 'Europe/Warsaw',
    status: occTime < now ? 'missed' : 'pending',
    reminderAt: [
      new Date(occTime.getTime() - 15 * 60000).toISOString(),
      occTime.toISOString()
    ],
    decision: null,
    updatedAt: occTime.toISOString()
  });
}

export const setMockTaskOccurrences = (occurrences: TaskOccurrenceDto[]) => {
  mockTaskOccurrences = occurrences;
};
