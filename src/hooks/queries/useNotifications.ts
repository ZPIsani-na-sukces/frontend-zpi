import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { notificationsService } from '../../services/notifications.service';
import type { GetNotificationsParams } from '../../types/notifications.types';

export const notificationsKeys = {
  all: ['notifications'] as const,
  lists: () => [...notificationsKeys.all, 'list'] as const,
  list: (params?: Omit<GetNotificationsParams, 'cursor'>) =>
    [...notificationsKeys.lists(), params] as const,
  details: () => [...notificationsKeys.all, 'detail'] as const,
  detail: (id: string) => [...notificationsKeys.details(), id] as const,
};

export const useNotifications = (params?: Omit<GetNotificationsParams, 'cursor'>) => {
  return useInfiniteQuery({
    queryKey: notificationsKeys.list(params),
    queryFn: ({ pageParam }) =>
      notificationsService.getNotifications({
        ...params,
        cursor: pageParam as string | undefined,
      }),
    getNextPageParam: (lastPage) => lastPage.nextCursor || undefined,
    initialPageParam: undefined as string | undefined,
  });
};

export const useNotificationDetails = (notificationId: string | null) => {
  return useQuery({
    queryKey: notificationsKeys.detail(notificationId!),
    queryFn: () => notificationsService.getNotificationById(notificationId!),
    enabled: !!notificationId,
  });
};

