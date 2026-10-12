import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsService } from '../../services/notifications.service';
import { notificationsKeys } from '../queries/useNotifications';

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) =>
      notificationsService.markNotificationAsRead(notificationId),
    onSuccess: (updated) => {
      queryClient.setQueryData(notificationsKeys.detail(updated.notificationId), updated);
      queryClient.invalidateQueries({ queryKey: notificationsKeys.lists() });
    },
  });
};

