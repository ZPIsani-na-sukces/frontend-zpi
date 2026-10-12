import React from 'react';
import { Check, ChevronRight, User, Clock } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { NotificationTypeBadge } from './NotificationTypeBadge';
import { NotificationDeliveryStatusBadge } from './NotificationDeliveryStatusBadge';
import type { NotificationDto } from '../../../types/notifications.types';

interface NotificationItemProps {
  notification: NotificationDto;
  seniorName?: string;
  onMarkAsRead: (notificationId: string) => void;
  onOpenDetails: (notification: NotificationDto) => void;
  isMarkingRead?: boolean;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  seniorName,
  onMarkAsRead,
  onOpenDetails,
  isMarkingRead = false,
}) => {
  const isUnread = !notification.readAt;

  const formattedDate = new Date(notification.createdAt).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      onClick={() => onOpenDetails(notification)}
      className={`group relative flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5 rounded-xl border transition-all duration-200 cursor-pointer ${
        isUnread
          ? 'bg-surface border-primary/30 shadow-xs hover:border-primary hover:shadow-sm'
          : 'bg-surface/80 border-input-border-subtle/80 opacity-90 hover:opacity-100 hover:border-input-border-subtle'
      }`}
    >
      <div className="flex items-start gap-4 flex-1 min-w-0">
        <div className="shrink-0 mt-0.5">
          <NotificationTypeBadge type={notification.type} />
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-title-medium truncate ${
                isUnread ? 'font-bold text-on-surface' : 'font-medium text-on-surface/85'
              }`}
            >
              {notification.title}
            </h3>

            {isUnread && (
              <Badge variant="neutral" size="sm">
                Nowe
              </Badge>
            )}
          </div>

          <p className="text-body-medium text-on-surface/80 line-clamp-2">
            {notification.message}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-caption text-on-surface/65">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{formattedDate}</span>
            </div>

            {seniorName && (
              <div className="flex items-center gap-1 font-medium text-on-surface/80">
                <User className="w-3.5 h-3.5 text-primary" />
                <span>{seniorName}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5 ml-auto md:ml-0">
              {notification.deliveries.map((delivery, index) => (
                <NotificationDeliveryStatusBadge
                  key={index}
                  channel={delivery.channel}
                  status={delivery.status}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex items-center gap-2 self-end md:self-center shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        {isUnread && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Check className="w-4 h-4" />}
            onClick={() => onMarkAsRead(notification.notificationId)}
            disabled={isMarkingRead}
            title="Oznacz jako przeczytane"
          >
            Przeczytane
          </Button>
        )}

        <Button
          variant="text"
          size="sm"
          rightIcon={<ChevronRight className="w-4 h-4" />}
          onClick={() => onOpenDetails(notification)}
        >
          Szczegóły
        </Button>
      </div>
    </div>
  );
};
