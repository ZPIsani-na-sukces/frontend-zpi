import type { UUID, Instant, PageDto, UserSummaryDto } from './care.types';
import type { CoordinatesDto } from './geozones.types';

export type IncidentStatus = 'open' | 'acknowledged' | 'resolved';

export type IncidentType = 'sos' | 'geofenceExit' | 'lowBattery';

export interface PositionDto {
  coordinates: CoordinatesDto;
  accuracyMeters: number | null;
  speedMps: number | null;
  capturedAt: Instant;
}

export type IncidentDetailsDto =
  | {
      kind: 'sos';
    }
  | {
      kind: 'geofenceExit';
      zoneId: UUID;
      zoneName: string;
    }
  | {
      kind: 'lowBattery';
      batteryLevelPercent: number;
    };

export interface IncidentDto {
  incidentId: UUID;
  seniorId: UUID;
  deviceId: UUID;
  type: IncidentType;
  status: IncidentStatus;
  occurredAt: Instant;
  receivedAt: Instant;
  position: PositionDto | null;
  details: IncidentDetailsDto;
  acknowledgedAt: Instant | null;
  acknowledgedBy: UserSummaryDto | null;
  resolvedAt: Instant | null;
  resolvedBy: UserSummaryDto | null;
  resolutionNote: string | null;
}

export type PageOfIncidentDto = PageDto<IncidentDto>;

export interface ResolveIncidentRequest {
  note: string | null;
}

export interface GetIncidentsParams {
  type?: IncidentType;
  status?: IncidentStatus;
  from?: Instant;
  to?: Instant;
  cursor?: string;
  limit?: number;
}

