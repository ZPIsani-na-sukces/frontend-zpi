import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import { Home } from 'lucide-react';
import { createElement } from 'react';
import { MAP_COLORS } from '../constants';

const createLucideIcon = (IconComponent: React.ElementType, color: string) => {
  const html = renderToString(
    createElement(IconComponent, { color, size: 32, fill: 'white', className: 'drop-shadow-md' })
  );

  return L.divIcon({
    html,
    className: 'custom-leaflet-icon bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

export const homeIcon = createLucideIcon(Home, MAP_COLORS.homeMarker);
