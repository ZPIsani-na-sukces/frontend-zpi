import { mockNotifications } from '../data/notifications.mock';
import type {
  GetNotificationsParams,
  NotificationDto,
  PageOfNotificationDto,
} from '../../types/notifications.types';

const notificationsStore: NotificationDto[] = [...mockNotifications];

const delay = (ms: number = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export const notificationsMockService = {
  getNotifications: async (params?: GetNotificationsParams): Promise<PageOfNotificationDto> => {
    await delay();

    let filtered = [...notificationsStore];

    if (params?.seniorId) {
      filtered = filtered.filter((n) => n.seniorId === params.seniorId);
    }

    if (params?.type) {
      filtered = filtered.filter((n) => n.type === params.type);
    }

    if (params?.isRead !== undefined) {
      filtered = filtered.filter((n) => (params.isRead ? n.readAt !== null : n.readAt === null));
    }

    if (params?.from) {
      const fromDate = new Date(params.from).getTime();
      filtered = filtered.filter((n) => new Date(n.createdAt).getTime() >= fromDate);
    }

    if (params?.to) {
      const toDate = new Date(params.to).getTime();
      filtered = filtered.filter((n) => new Date(n.createdAt).getTime() < toDate);
    }

    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const limit = params?.limit ?? 10;
    let startIndex = 0;

    if (params?.cursor) {
      const cursorIndex = filtered.findIndex((n) => n.notificationId === params.cursor);
      if (cursorIndex !== -1) {
        startIndex = cursorIndex + 1;
      }
    }

    const paginatedItems = filtered.slice(startIndex, startIndex + limit);
    const hasMore = startIndex + limit < filtered.length;
    const nextCursor = hasMore ? paginatedItems[paginatedItems.length - 1]?.notificationId ?? null : null;

    return {
      items: paginatedItems,
      nextCursor,
    };
  },

  getNotificationById: async (notificationId: string): Promise<NotificationDto> => {
    await delay();
    const item = notificationsStore.find((n) => n.notificationId === notificationId);
    if (!item) {
      throw new Error(`Notification not found: ${notificationId}`);
    }
    return item;
  },

  markNotificationAsRead: async (notificationId: string): Promise<NotificationDto> => {
    await delay();
    const itemIndex = notificationsStore.findIndex((n) => n.notificationId === notificationId);
    if (itemIndex === -1) {
      throw new Error(`Notification not found: ${notificationId}`);
    }

    const existing = notificationsStore[itemIndex];
    if (!existing.readAt) {
      const updated: NotificationDto = {
        ...existing,
        readAt: new Date().toISOString(),
      };
      notificationsStore[itemIndex] = updated;
      return updated;
    }

    return existing;
  },
};

