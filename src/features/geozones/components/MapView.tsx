import React, { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import { Home } from 'lucide-react';
import type { GeoZoneDto, HomeAddressDto } from '../../../types/geozones.types';

const createCustomIcon = (IconComponent: React.ElementType, color: string) => {
  const html = renderToString(<IconComponent color={color} size={32} fill="white" className="drop-shadow-md" />);
  
  return L.divIcon({
    html: html,
    className: 'custom-leaflet-icon bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

const homeIcon = createCustomIcon(Home, '#2563eb');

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
  const defaultCenter: L.LatLngTuple = [52.2297, 21.0122];

  return (
    <div className="w-full h-[400px] border border-black/10 rounded-lg relative overflow-hidden z-0">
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

        {geozones.map(zone => (
          <React.Fragment key={zone.zoneId}>
            <Circle
              center={[zone.center.latitude, zone.center.longitude]}
              radius={zone.radiusMeters}
              pathOptions={{ 
                color: zone.isActive ? '#16a34a' : '#9ca3af',
                fillColor: zone.isActive ? '#22c55e' : '#e5e7eb',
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
        ))}
      </MapContainer>
    </div>
  );
};
