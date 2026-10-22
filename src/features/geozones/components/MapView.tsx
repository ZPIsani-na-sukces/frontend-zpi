import React, { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { GeoZoneDto, HomeAddressDto, LatestLocationDto } from '../../../types/geozones.types';
import { homeIcon, seniorLocationIcon } from '../utils/mapIcons';
import { DEFAULT_MAP_CENTER, MAP_COLORS } from '../constants';

const MapBoundsFitter: React.FC<{
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto | null;
  latestLocation?: LatestLocationDto | null;
}> = ({ geozones, homeAddress, latestLocation }) => {
  const map = useMap();
  const hasLocation = Boolean(latestLocation);
  
  useEffect(() => {
    const bounds = L.latLngBounds([]);
    if (homeAddress) {
      bounds.extend([homeAddress.coordinates.latitude, homeAddress.coordinates.longitude]);
    }
    if (latestLocation) {
      bounds.extend([latestLocation.coordinates.latitude, latestLocation.coordinates.longitude]);
    }
    geozones.forEach(zone => {
      const latLng: L.LatLngTuple = [zone.center.latitude, zone.center.longitude];
      bounds.extend(latLng);
    });
    
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [map, geozones, homeAddress, hasLocation]);

  return null;
};

export interface MapViewProps {
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto | null;
  latestLocation?: LatestLocationDto | null;
  seniorName?: string;
}

export const MapView: React.FC<MapViewProps> = ({
  geozones,
  homeAddress,
  latestLocation,
  seniorName,
}) => {
  const defaultCenter: L.LatLngTuple = [DEFAULT_MAP_CENTER.latitude, DEFAULT_MAP_CENTER.longitude];

  return (
    <div className="w-full h-[280px] sm:h-[350px] md:h-[400px] border border-black/10 rounded-lg relative overflow-hidden z-0">
      <MapContainer 
        center={defaultCenter} 
        zoom={12} 
        style={{ height: '100%', width: '100%', zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapBoundsFitter
          geozones={geozones}
          homeAddress={homeAddress}
          latestLocation={latestLocation}
        />

        {homeAddress && (
          <Marker 
            position={[homeAddress.coordinates.latitude, homeAddress.coordinates.longitude]}
            icon={homeIcon}
          >
            <Popup>
              <strong>Adres domowy</strong><br/>
              {homeAddress.formattedAddress}
            </Popup>
          </Marker>
        )}

        {latestLocation && (
          <>
            {latestLocation.accuracyMeters !== null && latestLocation.accuracyMeters > 0 && (
              <Circle
                center={[latestLocation.coordinates.latitude, latestLocation.coordinates.longitude]}
                radius={latestLocation.accuracyMeters}
                pathOptions={{
                  color: MAP_COLORS.seniorAccuracy.stroke,
                  fillColor: MAP_COLORS.seniorAccuracy.fill,
                  fillOpacity: 0.12,
                  weight: 1,
                  dashArray: '4 4',
                }}
              />
            )}
            <Marker
              position={[latestLocation.coordinates.latitude, latestLocation.coordinates.longitude]}
              icon={seniorLocationIcon}
              zIndexOffset={1000}
            >
              <Popup>
                <strong>{seniorName ? `Pozycja: ${seniorName}` : 'Pozycja seniora (na żywo)'}</strong><br/>
                Współrzędne: {latestLocation.coordinates.latitude.toFixed(5)}, {latestLocation.coordinates.longitude.toFixed(5)}<br/>
                {latestLocation.accuracyMeters !== null && (
                  <>Dokładność: ±{Math.round(latestLocation.accuracyMeters)} m<br/></>
                )}
                Aktualizacja: {new Date(latestLocation.capturedAt).toLocaleTimeString('pl-PL')}
              </Popup>
            </Marker>
          </>
        )}

        {geozones.map(zone => {
          const colors = zone.isActive ? MAP_COLORS.activeZone : MAP_COLORS.inactiveZone;
          return (
            <React.Fragment key={zone.zoneId}>
              <Circle
                center={[zone.center.latitude, zone.center.longitude]}
                radius={zone.radiusMeters}
                pathOptions={{ 
                  color: colors.stroke,
                  fillColor: colors.fill,
                  fillOpacity: 0.3
                }}
              >
                <Popup>
                  <strong>{zone.name}</strong><br/>
                  Promień: {zone.radiusMeters}m<br/>
                  Status: {zone.isActive ? 'Aktywna' : 'Nieaktywna'}
                </Popup>
              </Circle>
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
};
