import React, { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { GeoZoneDto, HomeAddressDto } from '../../../types/geozones.types';
import { homeIcon } from '../utils/mapIcons';
import { DEFAULT_MAP_CENTER, MAP_COLORS } from '../constants';

const MapBoundsFitter: React.FC<{ geozones: GeoZoneDto[]; homeAddress?: HomeAddressDto }> = ({ geozones, homeAddress }) => {
  const map = useMap();
  
  useEffect(() => {
    const bounds = L.latLngBounds([]);
    if (homeAddress) {
      bounds.extend([homeAddress.coordinates.latitude, homeAddress.coordinates.longitude]);
    }
    geozones.forEach(zone => {
      const latLng: L.LatLngTuple = [zone.center.latitude, zone.center.longitude];
      bounds.extend(latLng);
    });
    
    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [map, geozones, homeAddress]);

  return null;
};

export interface MapViewProps {
  geozones: GeoZoneDto[];
  homeAddress?: HomeAddressDto;
}

export const MapView: React.FC<MapViewProps> = ({ geozones, homeAddress }) => {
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
        
        <MapBoundsFitter geozones={geozones} homeAddress={homeAddress} />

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
