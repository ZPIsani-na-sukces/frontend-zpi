import React from 'react';
import { Circle, useMapEvents } from 'react-leaflet';
import type { CoordinatesDto } from '../../../types/geozones.types';
import { MAP_COLORS } from '../constants';

interface LocationPickerProps {
  onChange: (lat: number, lng: number) => void;
  position?: CoordinatesDto;
  radius?: number;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ onChange, position, radius }) => {
  useMapEvents({
    click(e) {
      onChange(e.latlng.lat, e.latlng.lng);
    },
  });

  if (!position || !radius) return null;

  return (
    <Circle
      center={[position.latitude, position.longitude]}
      radius={radius}
      pathOptions={{ color: MAP_COLORS.modalZone.stroke, fillColor: MAP_COLORS.modalZone.fill, fillOpacity: 0.3 }}
    />
  );
};
