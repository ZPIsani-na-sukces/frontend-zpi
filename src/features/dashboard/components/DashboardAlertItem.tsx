import React from 'react';
import { cn } from '../../../lib/utils';
import { Button } from '../../../components/ui/Button';
import { IncidentStatusCell } from '../../notifications/components/IncidentStatusCell';
import type { NotificationDto } from '../../../types/notifications.types';
import { NOTIFICATION_TYPE_LABELS } from '../constants';
import { formatShortDateTime } from '../utils/formatters';
import { getKeyboardActivationProps } from '../utils/interactive';

export interface DashboardAlertItemProps {
  notification: NotificationDto;
  isMarkingRead: boolean;
  onOpenDetails: (notification: NotificationDto) => void;
  onMarkAsRead: (notificationId: string) => void;
}

export const DashboardAlertItem: React.FC<DashboardAlertItemProps> = ({
  notification,
  isMarkingRead,
  onOpenDetails,
  onMarkAsRead,
}) => {
  const isUnread = !notification.readAt;

  return (
    <li
      role="button"
      {...getKeyboardActivationProps(() => onOpenDetails(notification))}
      className={cn(
        'px-4 sm:px-6 py-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3',
        isUnread ? 'bg-primary/5 hover:bg-primary/10' : 'hover:bg-gray-50/80'
      )}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          {isUnread && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
          <span className="text-caption font-semibold text-gray-500">
            {NOTIFICATION_TYPE_LABELS[notification.type]}
          </span>
          <span className="text-caption text-gray-400">
            | {formatShortDateTime(notification.createdAt)}
          </span>
          {notification.target?.kind === 'incident' && (
            <IncidentStatusCell
              seniorId={notification.seniorId}
              incidentId={notification.target.incidentId}
            />
          )}
        </div>

        <h4
          className={cn(
            'text-body-medium mt-1 truncate',
            isUnread ? 'font-bold text-gray-900' : 'font-medium text-gray-700'
          )}
        >
          {notification.title}
        </h4>

        <p className="text-body-small text-gray-500 line-clamp-1 mt-0.5">{notification.message}</p>
      </div>

      {isUnread && (
        <div className="shrink-0 self-center" onClick={(event) => event.stopPropagation()}>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onMarkAsRead(notification.notificationId)}
            disabled={isMarkingRead}
            className="h-8 px-2.5 text-label-small"
          >
            Odczytano
          </Button>
        </div>
      )}
    </li>
  );
};

