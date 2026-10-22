import React from 'react';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Map as MapIcon, Home, Navigation } from 'lucide-react';
import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../../types/geozones.types';
import { MapView } from './MapView';
import { GeozoneListItem } from './GeozoneListItem';

interface GeozonesMapProps {
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto | null;
  latestLocation?: LatestLocationDto | null;
  seniorName?: string;
  onEdit: (zone: GeoZoneDto) => void;
  onDelete: (zoneId: string) => void;
}

export const GeozonesMap: React.FC<GeozonesMapProps> = ({
  geozones,
  homeAddress,
  latestLocation,
  seniorName,
  onEdit,
  onDelete
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <CardTitle className="text-title-medium sm:text-title-large flex items-center gap-2">
          <MapIcon className="w-5 h-5" />
          Mapa i zdefiniowane strefy
        </CardTitle>
        {latestLocation && (
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-error/10 border border-error/20 text-error text-label-small w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-error" />
            </span>
            Pozycja na żywo
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <MapView
          geozones={geozones}
          homeAddress={homeAddress}
          latestLocation={latestLocation}
          seniorName={seniorName}
        />

        <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
          {homeAddress && (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/15">
              <Home className="w-4 h-4 text-primary shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-label-medium text-on-surface">Adres domowy</span>
                <p className="text-body-small text-on-surface-variant break-words">{homeAddress.formattedAddress}</p>
              </div>
            </div>
          )}

          {latestLocation ? (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-error/5 border border-error/15">
              <Navigation className="w-4 h-4 text-error shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-label-medium text-on-surface">
                    {seniorName ? `Pozycja seniora (${seniorName})` : 'Pozycja seniora na żywo'}
                  </span>
                  <span className="text-caption text-on-surface-variant">
                    {new Date(latestLocation.capturedAt).toLocaleTimeString('pl-PL')}
                  </span>
                </div>
                <p className="text-body-small text-on-surface-variant break-words">
                  {latestLocation.coordinates.latitude.toFixed(5)}, {latestLocation.coordinates.longitude.toFixed(5)}
                  {latestLocation.accuracyMeters !== null && ` (±${Math.round(latestLocation.accuracyMeters)} m)`}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200">
              <Navigation className="w-4 h-4 text-gray-400 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="text-label-medium text-on-surface">Pozycja seniora na żywo</span>
                <p className="text-body-small text-on-surface-variant">Brak zarejestrowanej pozycji GPS z urządzenia seniora.</p>
              </div>
            </div>
          )}
        </div>

        {geozones.length === 0 ? (
          <p className="text-body-medium text-on-surface-variant text-center py-4">
            Brak zdefiniowanych stref. Kliknij „Dodaj geostrefę", aby utworzyć pierwszą.
          </p>
        ) : (
          <div className="grid gap-2.5 sm:gap-3 grid-cols-1 md:grid-cols-2">
            {geozones.map((zone) => (
              <GeozoneListItem
                key={zone.zoneId}
                zone={zone}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
