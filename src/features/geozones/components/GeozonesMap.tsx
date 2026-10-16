import React from 'react';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Map as MapIcon, Home } from 'lucide-react';
import type { GeoZoneDto, HomeAddressDto } from '../../../types/geozones.types';
import { MapView } from './MapView';
import { GeozoneListItem } from './GeozoneListItem';

interface GeozonesMapProps {
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto;
  onEdit: (zone: GeoZoneDto) => void;
  onDelete: (zoneId: string) => void;
}

export const GeozonesMap: React.FC<GeozonesMapProps> = ({
  geozones,
  homeAddress,
  onEdit,
  onDelete
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-title-medium sm:text-title-large flex items-center gap-2">
          <MapIcon className="w-5 h-5" />
          Mapa i zdefiniowane strefy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MapView geozones={geozones} homeAddress={homeAddress} />

        {homeAddress && (
          <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/15">
            <Home className="w-4 h-4 text-primary shrink-0" />
            <div className="min-w-0 flex-1">
              <span className="text-label-medium text-on-surface">Adres domowy</span>
              <p className="text-body-small text-on-surface-variant break-words">{homeAddress.formattedAddress}</p>
            </div>
          </div>
        )}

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
