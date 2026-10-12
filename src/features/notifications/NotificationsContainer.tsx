import React, { useState, useMemo } from 'react';
import { PageHeader } from '../../components/ui/PageHeader';
import { PageLayout } from '../../components/layout/PageLayout';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useNotifications } from '../../hooks/queries/useNotifications';
import { useMarkNotificationAsRead } from '../../hooks/mutations/useNotifications';
import {
  NotificationFilters,
  type NotificationFiltersState,
} from './components/NotificationFilters';
import { NotificationsTable } from './components/NotificationsTable';
import { NotificationDetailsModal } from './components/NotificationDetailsModal';
import type { NotificationDto } from '../../types/notifications.types';

export const NotificationsContainer: React.FC = () => {
  const { activeSenior, seniors } = useActiveSenior();

  const [filters, setFilters] = useState<NotificationFiltersState>({
    status: 'all',
    type: '',
    seniorId: '',
  });

  const [selectedNotification, setSelectedNotification] = useState<NotificationDto | null>(
    null
  );

  const seniorMap = useMemo(() => {
    const map: Record<string, string> = {};
    seniors.forEach((s) => {
      map[s.senior.userId] = `${s.senior.firstName} ${s.senior.lastName}`;
    });
    return map;
  }, [seniors]);

  const queryParams = useMemo(() => {
    return {
      seniorId: filters.seniorId ? filters.seniorId : undefined,
      type: filters.type ? filters.type : undefined,
      isRead:
        filters.status === 'unread'
          ? false
          : filters.status === 'read'
          ? true
          : undefined,
    };
  }, [filters]);

  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useNotifications(queryParams);

  const markAsReadMutation = useMarkNotificationAsRead();

  const allItems = useMemo(() => {
    return data?.pages.flatMap((page) => page.items) ?? [];
  }, [data]);

  const activeModalNotification = useMemo(() => {
    if (!selectedNotification) return null;
    return (
      allItems.find((n) => n.notificationId === selectedNotification.notificationId) ??
      selectedNotification
    );
  }, [selectedNotification, allItems]);

  const handleMarkAsRead = (notificationId: string) => {
    markAsReadMutation.mutate(notificationId);
  };

  const handleResetFilters = () => {
    setFilters({
      status: 'all',
      type: '',
      seniorId: '',
    });
  };

  return (
    <PageLayout>
      <PageHeader
        title="Powiadomienia i alerty"
        description="Historia alertów bezpieczeństwa, przypomnień o zadaniach oraz statusy dostarczenia wiadomości SMS."
      />

      <NotificationFilters
        filters={filters}
        onChange={setFilters}
        onReset={handleResetFilters}
        seniors={seniors}
        activeSenior={activeSenior}
      />

      <NotificationsTable
        items={allItems}
        isLoading={isLoading}
        isError={isError}
        onRetry={() => refetch()}
        seniorMap={seniorMap}
        onMarkAsRead={handleMarkAsRead}
        onOpenDetails={setSelectedNotification}
        isMarkingRead={markAsReadMutation.isPending}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        onFetchNextPage={() => fetchNextPage()}
      />

      <NotificationDetailsModal
        isOpen={Boolean(activeModalNotification)}
        onClose={() => setSelectedNotification(null)}
        notification={activeModalNotification}
        seniorName={
          activeModalNotification?.seniorId
            ? seniorMap[activeModalNotification.seniorId]
            : undefined
        }
        onMarkAsRead={handleMarkAsRead}
        isMarkingRead={markAsReadMutation.isPending}
      />
    </PageLayout>
  );
};

