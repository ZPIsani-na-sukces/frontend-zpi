import React from 'react';
import type { DeviceDto } from '../../../types/devices.types';
import type { IncidentDto } from '../../../types/incidents.types';
import type { TaskOccurrenceDto } from '../../../types/routines.types';
import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../../types/geozones.types';
import { DASHBOARD_ROUTES } from '../constants';
import { DashboardBatteryCard } from './status/DashboardBatteryCard';
import { DashboardSecurityCard } from './status/DashboardSecurityCard';
import { DashboardTasksSummaryCard } from './status/DashboardTasksSummaryCard';
import { DashboardGeozonesCard } from './status/DashboardGeozonesCard';

export interface DashboardStatusCardsProps {
  device: DeviceDto | undefined;
  isLoadingDevices: boolean;
  activeIncidents: IncidentDto[];
  unreadNotificationsCount: number;
  todayOccurrences: TaskOccurrenceDto[];
  geozones: GeoZoneDto[];
  homeAddress: HomeAddressDto | null | undefined;
  latestLocation: LatestLocationDto | null | undefined;
  onNavigate: (path: string) => void;
}

export const DashboardStatusCards: React.FC<DashboardStatusCardsProps> = ({
  device,
  isLoadingDevices,
  activeIncidents,
  unreadNotificationsCount,
  todayOccurrences,
  geozones,
  homeAddress,
  latestLocation,
  onNavigate,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    <DashboardBatteryCard device={device} isLoading={isLoadingDevices} />
    <DashboardSecurityCard
      activeIncidents={activeIncidents}
      unreadNotificationsCount={unreadNotificationsCount}
      onClick={() => onNavigate(DASHBOARD_ROUTES.notifications)}
    />
    <DashboardTasksSummaryCard
      occurrences={todayOccurrences}
      onClick={() => onNavigate(DASHBOARD_ROUTES.routines)}
    />
    <DashboardGeozonesCard
      geozones={geozones}
      homeAddress={homeAddress}
      latestLocation={latestLocation}
      onClick={() => onNavigate(DASHBOARD_ROUTES.geozones)}
    />
  </div>
);
