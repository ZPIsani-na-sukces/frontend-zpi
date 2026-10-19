import React from 'react';
import { TableRow, TableCell } from '../../../components/ui/Table';
import { getStatusBadge, translateType } from '../../routines/utils';
import type { TaskOccurrenceDto } from '../../../types/routines.types';
import { formatTime } from '../utils/formatters';
import { getKeyboardActivationProps } from '../utils/interactive';

export interface DashboardTaskTableRowProps {
  occurrence: TaskOccurrenceDto;
  onSelect: () => void;
}

export const DashboardTaskTableRow: React.FC<DashboardTaskTableRowProps> = ({
  occurrence,
  onSelect,
}) => (
  <TableRow {...getKeyboardActivationProps(onSelect)} className="cursor-pointer">
    <TableCell>
      <div className="text-label-large text-gray-900">{occurrence.title}</div>
      {occurrence.instructions && (
        <div className="text-body-small text-gray-500 line-clamp-1">{occurrence.instructions}</div>
      )}
    </TableCell>
    <TableCell className="text-gray-600 font-medium">{translateType(occurrence.type)}</TableCell>
    <TableCell className="text-gray-600 font-medium">{formatTime(occurrence.scheduledAt)}</TableCell>
    <TableCell className="text-right">{getStatusBadge(occurrence.status, 'sm')}</TableCell>
  </TableRow>
);

