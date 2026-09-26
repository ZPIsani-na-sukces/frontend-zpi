export type RoutineType = "medication" | "meal" | "hydration";
export type OccurrenceStatus = "pending" | "confirmed" | "skipped" | "missed" | "cancelled";

export interface RoutineScheduleInputDto {
  timeZone: string;
  daysOfWeek: number[];
  times: string[];
}

export interface SaveRoutineTaskRequest {
  type: RoutineType;
  title: string;
  instructions: string;
  startsOn: string;
  endsOn: string | null;
  isActive: boolean;
  schedule: RoutineScheduleInputDto;
}

export interface UserSummaryDto {
  userId: string;
  firstName: string;
  lastName: string;
  role: "senior" | "caretaker";
}

export interface RoutineTaskDto extends SaveRoutineTaskRequest {
  taskId: string;
  seniorId: string;
  scheduleRevision: number;
  reminderOffsetsMinutes: number[];
  createdBy: UserSummaryDto;
  createdAt: string;
  updatedAt: string;
  version: number;
}

export interface TaskDecisionDto {
  clientOperationId: string;
  decision: "confirmed" | "skipped";
  performedAt: string;
  receivedAt: string;
  recordedByUserId: string;
}

export interface TaskOccurrenceDto {
  occurrenceId: string;
  seniorId: string;
  taskId: string;
  scheduleRevision: number;
  type: RoutineType;
  title: string;
  instructions: string;
  scheduledAt: string;
  timeZone: string;
  status: OccurrenceStatus;
  reminderAt: string[];
  decision: TaskDecisionDto | null;
  updatedAt: string;
}

export interface PageDto<T> {
  items: T[];
  nextCursor: string | null;
}
