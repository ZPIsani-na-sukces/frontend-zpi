import React, { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Map as MapIcon, MapPin, Navigation, Trash2, Edit, Home } from 'lucide-react';
import type { GeoZoneDto, HomeAddressDto } from '../../../types/geozones.types';
import { MapView } from './MapView';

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
        <CardTitle className="flex items-center gap-2">
          <MapIcon className="w-5 h-5" />
          Mapa i zdefiniowane strefy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MapView geozones={geozones} homeAddress={homeAddress} />

        <div className="flex flex-wrap items-center gap-2 max-w-lg mb-4">
          {homeAddress && (
            <Badge variant="primary" className="flex items-center gap-1 bg-primary text-on-primary">
              <Home className="w-3 h-3" />
              Dom
            </Badge>
          )}
          {geozones.map(zone => (
            <Badge key={zone.zoneId} variant={zone.isActive ? 'primary' : 'neutral'} className="flex items-center gap-1">
              <Navigation className="w-3 h-3" />
              {zone.name} ({zone.radiusMeters}m)
            </Badge>
          ))}
        </div>

        <div className="space-y-3 mt-4">
          <h3 className="font-semibold text-on-surface">Zdefiniowane geostrefy</h3>
          {geozones.length === 0 ? (
            <p className="text-sm text-on-surface-variant">Brak zdefiniowanych stref.</p>
          ) : (
            <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
              {geozones.map((zone) => (
                <div key={zone.zoneId} className="flex items-center justify-between p-3 border border-black/10 rounded-lg bg-surface">
                  <div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="font-medium">{zone.name}</span>
                      {!zone.isActive && <Badge variant="neutral">Nieaktywna</Badge>}
                    </div>
                    <div className="text-sm text-on-surface-variant mt-1">
                      Promień: {zone.radiusMeters}m {zone.smsOnExitEnabled && '• SMS aktywny'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="text" size="sm" onClick={() => onEdit(zone)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="text" size="sm" onClick={() => onDelete(zone.zoneId)} className="text-error">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
