import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { PageHeader } from '../../components/ui/PageHeader';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useMarkNotificationAsRead } from '../../hooks/mutations/useNotifications';
import { NotificationDetailsModal } from '../notifications/components/NotificationDetailsModal';
import type { NotificationDto } from '../../types/notifications.types';
import { DASHBOARD_ROUTES } from './constants';
import { useDashboardData } from './hooks/useDashboardData';
import { DashboardStatusCards } from './components/DashboardStatusCards';
import { DashboardLiveMapCard } from './components/DashboardLiveMapCard';
import { DashboardAlertsCard } from './components/DashboardAlertsCard';
import { DashboardTodayTasksCard } from './components/DashboardTodayTasksCard';
import { DashboardQuickNav } from './components/DashboardQuickNav';

export const DashboardContainer: React.FC = () => {
  const navigate = useNavigate();
  const { activeSenior, isLoadingSeniors } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;
  const seniorName = activeSenior
    ? `${activeSenior.senior.firstName} ${activeSenior.senior.lastName}`.trim()
    : undefined;

  const [selectedNotification, setSelectedNotification] = useState<NotificationDto | null>(null);

  const data = useDashboardData(seniorId);
  const markAsReadMutation = useMarkNotificationAsRead();

  const activeModalNotification = selectedNotification
    ? (data.notifications.find((n) => n.notificationId === selectedNotification.notificationId) ??
      selectedNotification)
    : null;

  const handleNavigate = (path: string) => navigate(path);
  const handleMarkAsRead = (notificationId: string) => markAsReadMutation.mutate(notificationId);

  if (isLoadingSeniors) {
    return (
      <PageLayout>
        <div className="flex justify-center p-10">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader
        title="Pulpit"
        description="Podgląd statusu urządzenia, lokalizacji, powiadomień i dzisiejszych zadań podopiecznego."
      />

      {!seniorId ? (
        <EmptyState
          icon={<User className="w-10 h-10" />}
          title="Brak wybranego podopiecznego"
          description="Wybierz podopiecznego z menu bocznego, aby wyświetlić podgląd."
          className="py-12"
        />
      ) : (
        <>
          <DashboardStatusCards
            device={data.activeDevice}
            isLoadingDevices={data.isLoadingDevices}
            activeIncidents={data.activeIncidents}
            unreadNotificationsCount={data.unreadNotificationsCount}
            todayOccurrences={data.todayOccurrences}
            geozones={data.geozones}
            homeAddress={data.homeAddress}
            latestLocation={data.latestLocation}
            onNavigate={handleNavigate}
          />

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 items-stretch">
            <div className="xl:col-span-7">
              <DashboardLiveMapCard
                geozones={data.geozones}
                homeAddress={data.homeAddress}
                latestLocation={data.latestLocation}
                seniorName={seniorName}
                isLoading={data.isLoadingMap}
                onNavigateGeozones={() => navigate(DASHBOARD_ROUTES.geozones)}
              />
            </div>

            <div className="xl:col-span-5">
              <DashboardAlertsCard
                notifications={data.notifications}
                isLoading={data.isLoadingNotifications}
                onMarkAsRead={handleMarkAsRead}
                isMarkingRead={markAsReadMutation.isPending}
                onOpenDetails={setSelectedNotification}
                onNavigateNotifications={() => navigate(DASHBOARD_ROUTES.notifications)}
              />
            </div>
          </div>

          <DashboardTodayTasksCard
            occurrences={data.todayOccurrences}
            isLoading={data.isLoadingOccurrences}
            onNavigateRoutines={() => navigate(DASHBOARD_ROUTES.routines)}
          />
        </>
      )}

      <DashboardQuickNav onNavigate={handleNavigate} />

      <NotificationDetailsModal
        isOpen={Boolean(activeModalNotification)}
        onClose={() => setSelectedNotification(null)}
        notification={activeModalNotification}
        seniorName={seniorName}
        onMarkAsRead={handleMarkAsRead}
        isMarkingRead={markAsReadMutation.isPending}
      />
    </PageLayout>
  );
};
