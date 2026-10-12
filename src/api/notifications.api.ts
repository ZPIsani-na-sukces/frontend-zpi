import { apiClient } from './client';
import type {
  GetNotificationsParams,
  NotificationDto,
  PageOfNotificationDto,
} from '../types/notifications.types';

export const notificationsApi = {
  getNotifications: (params?: GetNotificationsParams): Promise<PageOfNotificationDto> => {
    return apiClient.get<PageOfNotificationDto>('/me/notifications', {
      seniorId: params?.seniorId,
      type: params?.type,
      isRead: params?.isRead,
      from: params?.from,
      to: params?.to,
      cursor: params?.cursor,
      limit: params?.limit,
    });
  },

  getNotificationById: (notificationId: string): Promise<NotificationDto> => {
    return apiClient.get<NotificationDto>(`/me/notifications/${notificationId}`);
  },

  markNotificationAsRead: (notificationId: string): Promise<NotificationDto> => {
    return apiClient.put<NotificationDto>(`/me/notifications/${notificationId}/read`);
  },
};

