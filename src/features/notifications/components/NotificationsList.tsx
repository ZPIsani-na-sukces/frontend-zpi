import React from 'react';
import { BellOff, AlertCircle } from 'lucide-react';
import { Spinner } from '../../../components/ui/Spinner';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Button } from '../../../components/ui/Button';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { NotificationItem } from './NotificationItem';
import type { NotificationDto } from '../../../types/notifications.types';

interface NotificationsListProps {
  items: NotificationDto[];
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
  seniorMap: Record<string, string>;
  onMarkAsRead: (notificationId: string) => void;
  onOpenDetails: (notification: NotificationDto) => void;
  isMarkingRead?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onFetchNextPage?: () => void;
}

export const NotificationsList: React.FC<NotificationsListProps> = ({
  items,
  isLoading,
  isError,
  onRetry,
  seniorMap,
  onMarkAsRead,
  onOpenDetails,
  isMarkingRead = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  onFetchNextPage,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-16 gap-3">
        <Spinner size="lg" />
        <span className="text-body-medium text-on-surface/70">
          Wczytywanie powiadomień...
        </span>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={<AlertCircle className="w-10 h-10 text-error" />}
        title="Wystąpił błąd"
        description="Nie udało się pobrać listy powiadomień z serwera."
        action={
          onRetry && (
            <Button variant="secondary" onClick={onRetry}>
              Spróbuj ponownie
            </Button>
          )
        }
      />
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<BellOff className="w-12 h-12 text-on-surface/30" />}
        title="Brak powiadomień"
        description="Nie masz żadnych powiadomień spełniających wybrane kryteria."
      />
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((notification) => {
        const seniorName = notification.seniorId
          ? seniorMap[notification.seniorId]
          : undefined;

        return (
          <NotificationItem
            key={notification.notificationId}
            notification={notification}
            seniorName={seniorName}
            onMarkAsRead={onMarkAsRead}
            onOpenDetails={onOpenDetails}
            isMarkingRead={isMarkingRead}
          />
        );
      })}

      {hasNextPage && onFetchNextPage && (
        <LoadMoreButton
          onClick={onFetchNextPage}
          isLoading={isFetchingNextPage}
          label="Załaduj starsze powiadomienia"
        />
      )}
    </div>
  );
};

