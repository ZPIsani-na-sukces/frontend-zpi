import React from 'react';
import {
  CheckCheck,
  Calendar,
  CheckCircle2,
  User,
  MessageSquare,
  Bell,
} from 'lucide-react';
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { NotificationIncidentDetails } from './NotificationIncidentDetails';
import type {
  NotificationDto,
  NotificationDeliveryStatus,
} from '../../../types/notifications.types';

const deliveryStatusConfig: Record<
  NotificationDeliveryStatus,
  { label: string; dotClass: string }
> = {
  delivered: { label: 'Doręczono', dotClass: 'bg-green-600' },
  sent: { label: 'Wysłano', dotClass: 'bg-primary' },
  pending: { label: 'Oczekuje', dotClass: 'bg-amber-500' },
  failed: { label: 'Błąd doręczenia', dotClass: 'bg-red-600' },
  cancelled: { label: 'Anulowano', dotClass: 'bg-on-surface/40' },
};

interface NotificationDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notification: NotificationDto | null;
  seniorName?: string;
  onMarkAsRead: (notificationId: string) => void;
  isMarkingRead?: boolean;
}

export const NotificationDetailsModal: React.FC<NotificationDetailsModalProps> = ({
  isOpen,
  onClose,
  notification,
  seniorName,
  onMarkAsRead,
  isMarkingRead = false,
}) => {
  if (!notification) return null;

  const isUnread = !notification.readAt;

  const formattedCreated = new Date(notification.createdAt).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const formattedRead = notification.readAt
    ? new Date(notification.readAt).toLocaleString('pl-PL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={notification.title}
      footer={
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2 w-full">
          {isUnread && (
            <Button
              variant="primary"
              size="md"
              leftIcon={<CheckCheck className="w-4 h-4" />}
              onClick={() => onMarkAsRead(notification.notificationId)}
              disabled={isMarkingRead}
              className="w-full sm:w-auto"
            >
              Oznacz jako przeczytane
            </Button>
          )}
          <Button variant="secondary" size="md" onClick={onClose} className="w-full sm:w-auto">
            Zamknij
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 text-body-small text-on-surface/70 pb-3 sm:pb-4 border-b border-input-border-subtle/50">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            <span>Otrzymano: {formattedCreated}</span>
          </div>

          {seniorName && (
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-primary shrink-0" />
              <span>Podopieczny: <strong className="text-on-surface">{seniorName}</strong></span>
            </div>
          )}

          <div className="flex items-center gap-1.5">
            <CheckCircle2
              className={`w-4 h-4 shrink-0 ${formattedRead ? 'text-green-600' : 'text-amber-500'}`}
            />
            <span>
              Stan: {formattedRead ? `Odczytano (${formattedRead})` : 'Nieprzeczytane'}
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-label-medium text-on-surface/70 uppercase tracking-wider mb-2">
            Treść powiadomienia
          </h4>
          <p className="text-body-medium sm:text-body-large text-on-surface bg-background p-3 sm:p-4 rounded-xl border border-input-border-subtle/60 leading-relaxed">
            {notification.message}
          </p>
        </div>

        {notification.target?.kind === 'incident' && notification.seniorId && (
          <NotificationIncidentDetails
            seniorId={notification.seniorId}
            incidentId={notification.target.incidentId}
          />
        )}

        <div>
          <h4 className="text-label-medium text-on-surface/70 uppercase tracking-wider mb-2">
            Kanały doręczenia i statusy
          </h4>

          {notification.deliveries.length === 0 ? (
            <p className="text-body-small text-on-surface/60">Brak informacji o kanałach doręczenia.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {notification.deliveries.map((delivery, index) => {
                const statusMeta = deliveryStatusConfig[delivery.status];
                const isSms = delivery.channel === 'sms';
                const channelLabel =
                  delivery.channel === 'sms'
                    ? 'SMS'
                    : delivery.channel === 'push'
                      ? 'Powiadomienie Push'
                      : 'Aplikacja (In-App)';
                const sentTime = delivery.sentAt
                  ? new Date(delivery.sentAt).toLocaleTimeString('pl-PL', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })
                  : null;
                const deliveredTime = delivery.deliveredAt
                  ? new Date(delivery.deliveredAt).toLocaleTimeString('pl-PL', {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })
                  : null;

                return (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 p-3 rounded-lg bg-background border border-input-border-subtle"
                  >
                    <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
                      <div className="flex items-center gap-2 font-medium text-body-medium text-on-surface">
                        {isSms ? (
                          <MessageSquare className="w-4 h-4 text-primary shrink-0" />
                        ) : (
                          <Bell className="w-4 h-4 text-primary shrink-0" />
                        )}
                        <span>{channelLabel}</span>
                      </div>
                      <span className="text-on-surface/30 hidden sm:inline">|</span>

                      <div className="flex items-center gap-1.5 text-body-small text-on-surface/80">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${statusMeta.dotClass}`} />
                        <span>{statusMeta.label}</span>
                      </div>
                    </div>

                    <div className="text-caption sm:text-body-small text-on-surface/60 flex items-center gap-3 sm:gap-4">
                      {sentTime && <span>Wysłano: {sentTime}</span>}
                      {deliveredTime && <span>Doręczono: {deliveredTime}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
