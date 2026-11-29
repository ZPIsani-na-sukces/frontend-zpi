import React from 'react';
import {
  Modal,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '../../../components/ui';
import { NotificationIncidentDetails } from './NotificationIncidentDetails';
import type {
  NotificationDto,
  NotificationDeliveryStatus,
} from '../../../types/notifications.types';

const deliveryStatusLabels: Record<NotificationDeliveryStatus, string> = {
  delivered: 'Doręczono',
  sent: 'Wysłano',
  pending: 'Oczekuje',
  failed: 'Błąd doręczenia',
  cancelled: 'Anulowano',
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

  const descriptionParts = [
    `Otrzymano: ${formattedCreated}`,
    seniorName ? `Podopieczny: ${seniorName}` : null,
    formattedRead ? `Odczytano (${formattedRead})` : 'Nieprzeczytane',
  ].filter(Boolean);

  const deliveriesCard = (
    <Card shadow="none" className="overflow-hidden">
      <CardHeader>
        <CardTitle className="text-title-medium">Kanały doręczenia</CardTitle>
      </CardHeader>
      {notification.deliveries.length === 0 ? (
        <CardContent>
          <p className="text-body-small text-on-surface/60">
            Brak informacji o kanałach doręczenia.
          </p>
        </CardContent>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kanał</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Wysłano</TableHead>
              <TableHead>Doręczono</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {notification.deliveries.map((delivery, index) => {
              const channelLabel =
                delivery.channel === 'sms'
                  ? 'SMS'
                  : delivery.channel === 'push'
                    ? 'Powiadomienie Push'
                    : 'Aplikacja Opiekun';

              const sentTime = delivery.sentAt
                ? new Date(delivery.sentAt).toLocaleTimeString('pl-PL', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })
                : '—';

              const deliveredTime = delivery.deliveredAt
                ? new Date(delivery.deliveredAt).toLocaleTimeString('pl-PL', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })
                : '—';

              return (
                <TableRow key={index}>
                  <TableCell className="font-medium text-on-surface">
                    {channelLabel}
                  </TableCell>
                  <TableCell>{deliveryStatusLabels[delivery.status]}</TableCell>
                  <TableCell>{sentTime}</TableCell>
                  <TableCell>{deliveredTime}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </Card>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="full"
      title={notification.title}
      description={descriptionParts.join(' · ')}
      footer={
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2 w-full">
          <Button
            variant="secondary"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Zamknij
          </Button>
          {isUnread && (
            <Button
              variant="primary"
              size="md"
              onClick={() => onMarkAsRead(notification.notificationId)}
              disabled={isMarkingRead}
              className="w-full sm:w-auto"
            >
              Oznacz jako przeczytane
            </Button>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto p-4 sm:p-6">
        <Card shadow="none">
          <CardHeader>
            <CardTitle className="text-title-medium">Treść powiadomienia</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-body-medium text-on-surface leading-relaxed">
              {notification.message}
            </p>
          </CardContent>
        </Card>

        {notification.target?.kind === 'incident' && notification.seniorId ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {deliveriesCard}
            <NotificationIncidentDetails
              seniorId={notification.seniorId}
              incidentId={notification.target.incidentId}
            />
          </div>
        ) : (
          deliveriesCard
        )}
      </div>
    </Modal>
  );
};

