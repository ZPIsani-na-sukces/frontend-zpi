import React from 'react';
import { Bell } from 'lucide-react';
import { ErrorState } from '../../../components/ui/ErrorState';
import { Card, CardContent } from '../../../components/ui/Card';
import { Spinner } from '../../../components/ui/Spinner';
import { EmptyState } from '../../../components/ui/EmptyState';
import type { NotificationDto } from '../../../types/notifications.types';
import { DASHBOARD_VISIBLE_ITEMS } from '../constants';
import { DashboardAlertItem } from './DashboardAlertItem';
import { DashboardCardHeader } from './DashboardCardHeader';

export interface DashboardAlertsCardProps {
  notifications: NotificationDto[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onMarkAsRead: (notificationId: string) => void;
  isMarkingRead: boolean;
  onOpenDetails: (notification: NotificationDto) => void;
  onNavigateNotifications: () => void;
}

export const DashboardAlertsCard: React.FC<DashboardAlertsCardProps> = ({
  notifications,
  isLoading,
  isError = false,
  onRetry,
  onMarkAsRead,
  isMarkingRead,
  onOpenDetails,
  onNavigateNotifications,
}) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      );
    }

    if (isError) {
      return (
        <ErrorState description="Nie udało się pobrać powiadomień." onRetry={onRetry} compact className="py-10 px-4" />
      );
    }

    if (notifications.length === 0) {
      return (
        <EmptyState
          icon={<Bell className="w-8 h-8" />}
          title="Brak powiadomień"
          description="Nie odnotowano żadnych nowych alertów ani ostrzeżeń."
          className="py-10 px-4"
        />
      );
    }

    return (
      <ul className="divide-y divide-gray-100">
        {notifications.slice(0, DASHBOARD_VISIBLE_ITEMS.notifications).map((notification) => (
          <DashboardAlertItem
            key={notification.notificationId}
            notification={notification}
            isMarkingRead={isMarkingRead}
            onOpenDetails={onOpenDetails}
            onMarkAsRead={onMarkAsRead}
          />
        ))}
      </ul>
    );
  };

  return (
    <Card shadow="xs" className="h-full flex flex-col overflow-hidden">
      <DashboardCardHeader
        icon={Bell}
        title="Ostatnie powiadomienia"
        actionLabel="Wszystkie"
        onAction={onNavigateNotifications}
      />
      <CardContent className="p-0 flex-1 flex flex-col justify-between">
        {renderContent()}
      </CardContent>
    </Card>
  );
};
