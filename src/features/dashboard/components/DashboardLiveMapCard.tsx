import React from 'react';
import { Map as MapIcon, Home, Navigation } from 'lucide-react';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Spinner } from '../../../components/ui/Spinner';
import { MapView } from '../../geozones/components/MapView';
import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../../types/geozones.types';
import { formatTimeWithSeconds } from '../utils/formatters';
import { DashboardCardHeader } from './DashboardCardHeader';
import { DashboardInfoTile } from './DashboardInfoTile';

export interface DashboardLiveMapCardProps {
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto | null;
  latestLocation?: LatestLocationDto | null;
  seniorName?: string;
  isLoading: boolean;
  onNavigateGeozones: () => void;
}

const formatCoordinates = ({ coordinates, accuracyMeters }: LatestLocationDto): string => {
  const position = `${coordinates.latitude.toFixed(5)}, ${coordinates.longitude.toFixed(5)}`;
  return accuracyMeters !== null ? `${position} (±${Math.round(accuracyMeters)} m)` : position;
};

export const DashboardLiveMapCard: React.FC<DashboardLiveMapCardProps> = ({
  geozones,
  homeAddress,
  latestLocation,
  seniorName,
  isLoading,
  onNavigateGeozones,
}) => (
  <Card shadow="xs" className="h-full flex flex-col">
    <DashboardCardHeader
      icon={MapIcon}
      title="Lokalizacja i geostrefy"
      actionLabel="Zarządzaj strefami"
      onAction={onNavigateGeozones}
    />

    <CardContent className="space-y-4 flex-1 flex flex-col justify-between">
      {isLoading ? (
        <div className="flex items-center justify-center h-[280px] sm:h-[350px]">
          <Spinner />
        </div>
      ) : (
        <MapView
          geozones={geozones}
          homeAddress={homeAddress}
          latestLocation={latestLocation}
          seniorName={seniorName}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {latestLocation ? (
          <DashboardInfoTile
            icon={Navigation}
            title="Ostatnia pozycja GPS"
            meta={formatTimeWithSeconds(latestLocation.capturedAt)}
            description={formatCoordinates(latestLocation)}
          />
        ) : (
          <DashboardInfoTile
            icon={Navigation}
            title="Pozycja GPS"
            description="Oczekiwanie na sygnał GPS z urządzenia seniora."
            muted
          />
        )}

        {homeAddress ? (
          <DashboardInfoTile
            icon={Home}
            title="Adres domowy"
            description={homeAddress.formattedAddress}
          />
        ) : (
          <DashboardInfoTile
            icon={Home}
            title="Adres domowy"
            description="Nie skonfigurowano adresu powrotu"
            muted
            action={
              <Button variant="secondary" size="sm" onClick={onNavigateGeozones}>
                Ustaw
              </Button>
            }
          />
        )}
      </div>
    </CardContent>
  </Card>
);
