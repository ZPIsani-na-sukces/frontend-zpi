import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface DashboardInfoTileProps {
  icon: LucideIcon;
  title: string;
  description: string;
  meta?: string;
  action?: React.ReactNode;
  muted?: boolean;
}

export const DashboardInfoTile: React.FC<DashboardInfoTileProps> = ({
  icon: Icon,
  title,
  description,
  meta,
  action,
  muted = false,
}) => (
  <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200/80">
    <div className="flex items-center gap-3 min-w-0 flex-1">
      <Icon className={cn('w-4 h-4 shrink-0', muted ? 'text-gray-400' : 'text-gray-500')} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-label-medium text-gray-900">{title}</span>
          {meta && <span className="text-caption text-gray-500">{meta}</span>}
        </div>
        <p className="text-body-small text-gray-500 truncate">{description}</p>
      </div>
    </div>
    {action}
  </div>
);

