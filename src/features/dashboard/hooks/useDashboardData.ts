import { useState } from 'react';
import { useSeniorDevices } from '../../../hooks/queries/useDevices';
import { useGeozones, useHomeAddress, useLatestLocation } from '../../../hooks/queries/useGeozones';
import { useIncidents } from '../../../hooks/queries/useIncidents';
import { useNotifications } from '../../../hooks/queries/useNotifications';
import { useTaskOccurrences } from '../../../hooks/queries/useRoutines';
import { DASHBOARD_FETCH_LIMITS } from '../constants';
import { getTodayRange } from '../utils/dayRange';

export const useDashboardData = (seniorId: string | undefined) => {
  const [{ startOfDayIso, endOfDayIso }] = useState(getTodayRange);

  const devicesQuery = useSeniorDevices(seniorId);
  const geozonesQuery = useGeozones(seniorId);
  const homeQuery = useHomeAddress(seniorId);
  const { data: latestLocation } = useLatestLocation(seniorId);
  const openIncidentsQuery = useIncidents(seniorId, {
    status: 'open',
    limit: DASHBOARD_FETCH_LIMITS.incidents,
  });
  const acknowledgedIncidentsQuery = useIncidents(seniorId, {
    status: 'acknowledged',
    limit: DASHBOARD_FETCH_LIMITS.incidents,
  });
  const notificationsQuery = useNotifications({
    seniorId,
    limit: DASHBOARD_FETCH_LIMITS.notifications,
  });
  const occurrencesQuery = useTaskOccurrences(
    seniorId,
    startOfDayIso,
    endOfDayIso,
    undefined,
    undefined,
    DASHBOARD_FETCH_LIMITS.occurrences
  );

  const devices = devicesQuery.data ?? [];
  const notifications = notificationsQuery.data?.pages[0]?.items ?? [];

  return {
    activeDevice: devices.find((device) => device.monitoringEnabled) ?? devices[0],
    activeIncidents: [
      ...(openIncidentsQuery.data?.pages[0]?.items ?? []),
      ...(acknowledgedIncidentsQuery.data?.pages[0]?.items ?? []),
    ],
    notifications,
    unreadNotificationsCount: notifications.filter((notification) => !notification.readAt).length,
    todayOccurrences: occurrencesQuery.data?.pages[0]?.items ?? [],
    geozones: geozonesQuery.data ?? [],
    homeAddress: homeQuery.data,
    latestLocation,
    isLoadingDevices: devicesQuery.isLoading,
    isLoadingMap: geozonesQuery.isLoading || homeQuery.isLoading,
    isLoadingNotifications: notificationsQuery.isLoading,
    isErrorNotifications: notificationsQuery.isError,
    refetchNotifications: notificationsQuery.refetch,
    isLoadingOccurrences: occurrencesQuery.isLoading,
    isErrorOccurrences: occurrencesQuery.isError,
    refetchOccurrences: occurrencesQuery.refetch,
  };
};
