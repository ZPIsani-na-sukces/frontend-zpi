import type { PageDto, UUID, Instant } from './care.types';

export type NotificationType =
  | 'sos'
  | 'geofenceExit'
  | 'geofenceEntry'
  | 'lowBattery'
  | 'routineReminder'
  | 'careInvitation';

export type NotificationDeliveryChannel = 'sms' | 'inApp' | 'push';

export type NotificationDeliveryStatus =
  | 'pending'
  | 'sent'
  | 'delivered'
  | 'failed'
  | 'cancelled';

export interface NotificationDeliveryDto {
  channel: NotificationDeliveryChannel;
  status: NotificationDeliveryStatus;
  sentAt: Instant | null;
  deliveredAt: Instant | null;
}

export type NotificationTargetDto =
  | {
      kind: 'geoZone';
      zoneId: UUID;
    }
  | {
      kind: 'incident';
      incidentId: UUID;
    }
  | {
      kind: 'taskOccurrence';
      occurrenceId: UUID;
    }
  | {
      kind: 'careInvitation';
      invitationId: UUID;
    };

export interface NotificationDto {
  notificationId: UUID;
  seniorId: UUID | null;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: Instant;
  readAt: Instant | null;
  target: NotificationTargetDto | null;
  deliveries: NotificationDeliveryDto[];
}

export type PageOfNotificationDto = PageDto<NotificationDto>;

export interface GetNotificationsParams {
  seniorId?: UUID;
  type?: NotificationType;
  isRead?: boolean;
  from?: Instant;
  to?: Instant;
  cursor?: string;
  limit?: number;
}

