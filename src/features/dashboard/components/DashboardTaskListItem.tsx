import React from 'react';
import { getStatusBadge, translateType } from '../../routines/utils';
import type { TaskOccurrenceDto } from '../../../types/routines.types';
import { formatTime } from '../utils/formatters';
import { getKeyboardActivationProps } from '../utils/interactive';

export interface DashboardTaskListItemProps {
  occurrence: TaskOccurrenceDto;
  onSelect: () => void;
}

export const DashboardTaskListItem: React.FC<DashboardTaskListItemProps> = ({
  occurrence,
  onSelect,
}) => (
  <li
    role="button"
    {...getKeyboardActivationProps(onSelect)}
    className="p-4 flex items-center justify-between gap-3 hover:bg-gray-50/80 transition-colors cursor-pointer"
  >
    <div className="min-w-0 flex-1">
      <div className="flex items-center gap-2 text-caption text-gray-500">
        <span className="font-semibold">{translateType(occurrence.type)}</span>
        <span>| {formatTime(occurrence.scheduledAt)}</span>
      </div>
      <h4 className="text-label-large font-bold text-gray-900 truncate mt-0.5">{occurrence.title}</h4>
      {occurrence.instructions && (
        <p className="text-body-small text-gray-500 truncate mt-0.5">{occurrence.instructions}</p>
      )}
    </div>
    <div className="shrink-0">{getStatusBadge(occurrence.status, 'sm')}</div>
  </li>
);

