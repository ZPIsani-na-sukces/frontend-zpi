import { env } from '../config/env';
import { notificationsApi } from '../api/notifications.api';
import { notificationsMockService } from '../mocks/services/notifications.mock';
import type {
  GetNotificationsParams,
  NotificationDto,
  PageOfNotificationDto,
} from '../types/notifications.types';

export const notificationsService = {
  getNotifications: (params?: GetNotificationsParams): Promise<PageOfNotificationDto> => {
    return env.USE_MOCKS
      ? notificationsMockService.getNotifications(params)
      : notificationsApi.getNotifications(params);
  },

  getNotificationById: (notificationId: string): Promise<NotificationDto> => {
    return env.USE_MOCKS
      ? notificationsMockService.getNotificationById(notificationId)
      : notificationsApi.getNotificationById(notificationId);
  },

  markNotificationAsRead: (notificationId: string): Promise<NotificationDto> => {
    return env.USE_MOCKS
      ? notificationsMockService.markNotificationAsRead(notificationId)
      : notificationsApi.markNotificationAsRead(notificationId);
  },
};

