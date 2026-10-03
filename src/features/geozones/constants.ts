import type { CoordinatesDto } from '../../types/geozones.types';

export const DEFAULT_MAP_CENTER: CoordinatesDto = {
  latitude: 52.2297,
  longitude: 21.0122,
};

export const MAP_COLORS = {
  activeZone: { stroke: '#16a34a', fill: '#22c55e' },
  inactiveZone: { stroke: '#9ca3af', fill: '#e5e7eb' },
  modalZone: { stroke: '#2563eb', fill: '#3b82f6' },
  homeMarker: '#2563eb',
} as const;
