import type { TaskOccurrenceDto } from '../../../types/routines.types';
import { TASK_STATUS_PRIORITY } from '../constants';

export interface OccurrenceStats {
  total: number;
  confirmed: number;
  pending: number;
  missedOrSkipped: number;
}

export const getOccurrenceStats = (occurrences: TaskOccurrenceDto[]): OccurrenceStats =>
  occurrences.reduce<OccurrenceStats>(
    (stats, { status }) => {
      if (status === 'confirmed') stats.confirmed += 1;
      else if (status === 'pending') stats.pending += 1;
      else if (status === 'missed' || status === 'skipped') stats.missedOrSkipped += 1;
      return stats;
    },
    { total: occurrences.length, confirmed: 0, pending: 0, missedOrSkipped: 0 }
  );

export const sortOccurrencesByPriority = (occurrences: TaskOccurrenceDto[]): TaskOccurrenceDto[] =>
  [...occurrences].sort((a, b) => {
    const priorityDiff = TASK_STATUS_PRIORITY[a.status] - TASK_STATUS_PRIORITY[b.status];
    if (priorityDiff !== 0) return priorityDiff;
    return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
  });

