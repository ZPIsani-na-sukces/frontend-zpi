import React from 'react';
import { Check, ChevronRight, User, Clock } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { IncidentStatusCell } from './IncidentStatusCell';
import type {
  NotificationDto,
  NotificationType,
  NotificationDeliveryStatus,
} from '../../../types/notifications.types';

interface NotificationItemProps {
  notification: NotificationDto;
  seniorName?: string;
  onMarkAsRead: (notificationId: string) => void;
  onOpenDetails: (notification: NotificationDto) => void;
  isMarkingRead?: boolean;
}

const typeLabels: Record<NotificationType, string> = {
  sos: 'SOS',
  geofenceExit: 'Geostrefa — wyjście',
  geofenceEntry: 'Geostrefa — wejście',
  lowBattery: 'Bateria',
  routineReminder: 'Zadanie',
  careInvitation: 'Zaproszenie',
};

const deliveryStatusLabels: Record<NotificationDeliveryStatus, string> = {
  delivered: 'Doręczono',
  sent: 'Wysłano',
  pending: 'Oczekuje',
  failed: 'Błąd',
  cancelled: 'Anulowano',
};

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
      className={`group relative flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer ${
        isUnread
          ? 'bg-surface border-primary/30 shadow-xs hover:border-primary hover:shadow-sm'
          : 'bg-surface/80 border-input-border-subtle/80 opacity-90 hover:opacity-100 hover:border-input-border-subtle'
      }`}
    >
      <div className="flex flex-col gap-1 sm:gap-1.5 flex-1 min-w-0 w-full">
        <div className="flex flex-wrap items-center gap-2 text-caption text-on-surface/65">
          {isUnread && (
            <>
              <span className="inline-flex items-center gap-1.5 font-bold text-primary">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span>Nowe</span>
              </span>
              <span className="text-on-surface/30">|</span>
            </>
          )}
          <span className="font-semibold text-on-surface/80">
            {typeLabels[notification.type]}
          </span>
          <span className="text-on-surface/30">|</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </span>
          {notification.target?.kind === 'incident' && (
            <>
              <span className="text-on-surface/30">|</span>
              <IncidentStatusCell
                seniorId={notification.seniorId}
                incidentId={notification.target.incidentId}
              />
            </>
          )}
        </div>

        <h3
          className={`text-title-small sm:text-title-medium truncate ${
            isUnread ? 'font-bold text-on-surface' : 'font-medium text-on-surface/85'
          }`}
        >
          {notification.title}
        </h3>

        <p className="text-body-small sm:text-body-medium text-on-surface/80 line-clamp-2">
          {notification.message}
        </p>

        {(seniorName || notification.deliveries.length > 0) && (
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-1 text-caption text-on-surface/65">
            {seniorName && (
              <div className="flex items-center gap-1 font-medium text-on-surface/80 shrink-0">
                <User className="w-3.5 h-3.5 text-primary" />
                <span>{seniorName}</span>
              </div>
            )}

            {notification.deliveries.map((delivery, index) => {
              const channelName =
                delivery.channel === 'sms'
                  ? 'SMS'
                  : delivery.channel === 'push'
                    ? 'Push'
                    : 'Aplikacja Opiekun';
              const statusLabel = deliveryStatusLabels[delivery.status];

              return (
                <React.Fragment key={index}>
                  {(seniorName || index > 0) && (
                    <span className="text-on-surface/30">|</span>
                  )}
                  <span>
                    {channelName}: {statusLabel}
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      <div
        className="flex items-center justify-end gap-2 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-input-border-subtle/40 self-stretch md:self-center shrink-0"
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
            className="flex-1 md:flex-initial"
          >
            Przeczytane
          </Button>
        )}

        <Button
          variant="text"
          size="sm"
          rightIcon={<ChevronRight className="w-4 h-4" />}
          onClick={() => onOpenDetails(notification)}
          className="flex-1 md:flex-initial"
        >
          Szczegóły
        </Button>
      </div>
    </div>
  );
};
