import React from 'react';
import { Button } from '../../../components/ui/Button';
import { Trash2, Edit, MessageSquare } from 'lucide-react';
import type { GeoZoneDto } from '../../../types/geozones.types';
import { MAP_COLORS } from '../constants';

interface GeozoneListItemProps {
  zone: GeoZoneDto;
  onEdit: (zone: GeoZoneDto) => void;
  onDelete: (zoneId: string) => void;
}

export const GeozoneListItem: React.FC<GeozoneListItemProps> = ({ zone, onEdit, onDelete }) => {
  const dotColor = zone.isActive ? MAP_COLORS.activeZone.stroke : MAP_COLORS.inactiveZone.stroke;

  return (
    <li className="flex items-center justify-between p-3 sm:p-3.5 border border-black/10 rounded-lg bg-surface hover:bg-surface-variant/30 transition-colors gap-3">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span
          className="w-3 h-3 rounded-full shrink-0"
          style={{
            backgroundColor: zone.isActive ? MAP_COLORS.activeZone.fill : MAP_COLORS.inactiveZone.fill,
            outline: `2px solid ${dotColor}`,
            outlineOffset: '1px',
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className="text-label-large text-on-surface break-words font-bold">{zone.name}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap text-body-small text-gray-500 mt-0.5">
            <span>Promień: {zone.radiusMeters} m</span>
            {zone.smsOnExitEnabled && (
              <>
                <span className="text-gray-300">|</span>
                <span className="inline-flex items-center gap-1 text-gray-600">
                  <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                  <span>SMS przy wejściu i wyjściu</span>
                </span>
              </>
            )}
            {!zone.isActive && (
              <>
                <span className="text-gray-300">|</span>
                <span className="text-gray-400 font-medium">Nieaktywna</span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Button variant="text" size="sm" onClick={() => onEdit(zone)} className="p-2" title="Edytuj" aria-label="Edytuj">
          <Edit className="w-4 h-4" />
        </Button>
        <Button variant="text" size="sm" onClick={() => onDelete(zone.zoneId)} className="text-error p-2" title="Usuń" aria-label="Usuń">
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </li>
  );
};
