import L from 'leaflet';
import { renderToString } from 'react-dom/server';
import { Home, User } from 'lucide-react';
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

const createSeniorLiveIcon = (color: string) => {
  const html = renderToString(
    createElement(
      'div',
      { className: 'relative flex items-center justify-center w-9 h-9' },
      createElement('span', {
        className: 'absolute inline-flex h-full w-full rounded-full opacity-50 animate-ping',
        style: { backgroundColor: color },
      }),
      createElement(
        'div',
        {
          className: 'relative flex items-center justify-center w-8 h-8 rounded-full border-2 border-white shadow-md',
          style: { backgroundColor: color },
        },
        createElement(User, { color: 'white', size: 18, strokeWidth: 2.5 })
      )
    )
  );

  return L.divIcon({
    html,
    className: 'custom-leaflet-icon bg-transparent border-none',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
  });
};

export const homeIcon = createLucideIcon(Home, MAP_COLORS.homeMarker);
export const seniorLocationIcon = createSeniorLiveIcon(MAP_COLORS.seniorMarker);
