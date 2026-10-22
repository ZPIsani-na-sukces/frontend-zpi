import React from 'react';
import { MapPin } from 'lucide-react';
import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../../../types/geozones.types';
import { formatTime, pluralizePl } from '../../utils/formatters';
import { DashboardStatCard } from '../DashboardStatCard';

export interface DashboardGeozonesCardProps {
  geozones: GeoZoneDto[];
  homeAddress: HomeAddressDto | null | undefined;
  latestLocation: LatestLocationDto | null | undefined;
  onClick: () => void;
}

const getLocationSummary = (
  latestLocation: LatestLocationDto | null | undefined,
  homeAddress: HomeAddressDto | null | undefined
): string => {
  if (latestLocation) return `Ostatni sygnał GPS: ${formatTime(latestLocation.capturedAt)}`;
  if (homeAddress) return `Dom: ${homeAddress.city}`;
  return 'Brak aktywnej pozycji GPS';
};

export const DashboardGeozonesCard: React.FC<DashboardGeozonesCardProps> = ({
  geozones,
  homeAddress,
  latestLocation,
  onClick,
}) => {
  const activeZonesCount = geozones.filter((zone) => zone.isActive).length;

  return (
    <DashboardStatCard
      title="Geostrefy"
      onClick={onClick}
      icon={<MapPin className="w-5 h-5 text-gray-400 shrink-0" />}
      footer={<span className="truncate">{getLocationSummary(latestLocation, homeAddress)}</span>}
    >
      <div className="flex items-baseline gap-2">
        <span className="text-headline-small font-bold text-gray-900">{activeZonesCount}</span>
        <span className="text-body-small text-gray-500">
          {pluralizePl(activeZonesCount, ['aktywna strefa', 'aktywne strefy', 'aktywnych stref'])}
        </span>
      </div>
    </DashboardStatCard>
  );
};

