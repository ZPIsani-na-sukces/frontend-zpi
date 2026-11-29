import React from 'react';
import { CheckCheck, Eye, BellOff } from 'lucide-react';
import { ErrorState } from '../../../components/ui/ErrorState';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty,
} from '../../../components/ui/Table';
import { Button } from '../../../components/ui/Button';
import { Spinner } from '../../../components/ui/Spinner';
import { EmptyState } from '../../../components/ui/EmptyState';
import { LoadMoreButton } from '../../../components/ui/LoadMoreButton';
import { IncidentStatusCell } from './IncidentStatusCell';
import { NotificationItem } from './NotificationItem';
import type {
  NotificationDto,
  NotificationType,
  NotificationDeliveryStatus,
} from '../../../types/notifications.types';

interface NotificationsTableProps {
  items: NotificationDto[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  seniorMap: Record<string, string>;
  onMarkAsRead: (notificationId: string) => void;
  onOpenDetails: (notification: NotificationDto) => void;
  isMarkingRead?: boolean;
  hasNextPage?: boolean;
  isFetchingNextPage?: boolean;
  onFetchNextPage?: () => void;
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

export const NotificationsTable: React.FC<NotificationsTableProps> = ({
  items,
  isLoading,
  isError,
  onRetry,
  seniorMap,
  onMarkAsRead,
  onOpenDetails,
  isMarkingRead = false,
  hasNextPage = false,
  isFetchingNextPage = false,
  onFetchNextPage,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 sm:p-16 gap-3 bg-surface rounded-xl border border-input-border-subtle shadow-xs">
        <Spinner size="lg" />
        <span className="text-body-medium text-on-surface/70">
          Wczytywanie powiadomień...
        </span>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorState description="Nie udało się pobrać listy powiadomień z serwera." onRetry={onRetry} />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="hidden md:block bg-surface rounded-xl border border-input-border-subtle shadow-xs overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-32 text-center">Stan</TableHead>
              <TableHead className="w-32">Kategoria</TableHead>
              <TableHead>Powiadomienie</TableHead>
              <TableHead className="w-36">Status incydentu</TableHead>
              <TableHead className="w-40">Podopieczny</TableHead>
              <TableHead className="w-44">Kanały doręczenia</TableHead>
              <TableHead className="w-36">Otrzymano</TableHead>
              <TableHead className="w-28 text-right">Akcje</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length === 0 ? (
              <TableEmpty
                colSpan={8}
                icon={<BellOff className="w-10 h-10 text-on-surface/30" />}
                title="Brak powiadomień"
                description="Nie znaleziono żadnych powiadomień spełniających wybrane kryteria."
              />
            ) : (
              items.map((notification) => {
                const isUnread = !notification.readAt;
                const seniorName = notification.seniorId
                  ? seniorMap[notification.seniorId]
                  : null;

                const formattedDate = new Date(notification.createdAt).toLocaleString(
                  'pl-PL',
                  {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  }
                );

                return (
                  <TableRow
                    key={notification.notificationId}
                    onClick={() => onOpenDetails(notification)}
                    className={`cursor-pointer transition-colors ${
                      isUnread
                        ? 'bg-primary/5 hover:bg-primary/10 font-medium'
                        : 'hover:bg-black/2'
                    }`}
                  >
                    <TableCell className="text-center whitespace-nowrap">
                      {isUnread ? (
                        <div
                          className="flex flex-col items-center justify-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="text-body-small font-bold text-primary">
                            Nowe
                          </span>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onMarkAsRead(notification.notificationId)}
                            disabled={isMarkingRead}
                            title="Oznacz jako przeczytane"
                          >
                            Odczytano
                          </Button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center justify-center gap-1 text-on-surface/50">
                          <CheckCheck className="w-3.5 h-3.5 text-on-surface/40" />
                          <span className="text-body-small">Odczytano</span>
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      <span className="text-body-medium font-medium text-on-surface">
                        {typeLabels[notification.type]}
                      </span>
                    </TableCell>

                    <TableCell>
                      <div
                        className={`text-body-medium line-clamp-1 ${
                          isUnread ? 'font-bold text-on-surface' : 'text-on-surface/90'
                        }`}
                      >
                        {notification.title}
                      </div>
                      <div className="text-body-small text-on-surface/65 line-clamp-1 mt-0.5">
                        {notification.message}
                      </div>
                    </TableCell>

                    <TableCell className="whitespace-nowrap">
                      <IncidentStatusCell
                        seniorId={notification.seniorId}
                        incidentId={
                          notification.target?.kind === 'incident'
                            ? notification.target.incidentId
                            : null
                        }
                      />
                    </TableCell>

                    <TableCell>
                      {seniorName ? (
                        <span className="font-medium text-on-surface/85">
                          {seniorName}
                        </span>
                      ) : (
                        <span className="text-on-surface/40">—</span>
                      )}
                    </TableCell>

                    <TableCell>
                      <div className="flex flex-col gap-0.5 text-body-small text-on-surface/80">
                        {notification.deliveries.length === 0 ? (
                          <span className="text-on-surface/40">—</span>
                        ) : (
                          notification.deliveries.map((delivery, idx) => {
                            const channelName =
                              delivery.channel === 'sms'
                                ? 'SMS'
                                : delivery.channel === 'push'
                                  ? 'Push'
                                  : 'Aplikacja Opiekun';
                            const statusLabel =
                              deliveryStatusLabels[delivery.status];

                            return (
                              <span key={idx}>
                                {channelName}: {statusLabel}
                              </span>
                            );
                          })
                        )}
                      </div>
                    </TableCell>

                    <TableCell className="whitespace-nowrap text-caption text-on-surface/75">
                      {formattedDate}
                    </TableCell>

                    <TableCell className="text-right whitespace-nowrap">
                      <div
                        className="inline-flex justify-end"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="text"
                          size="sm"
                          leftIcon={<Eye className="w-3.5 h-3.5" />}
                          onClick={() => onOpenDetails(notification)}
                        >
                          Szczegóły
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {items.length === 0 ? (
          <EmptyState
            icon={<BellOff className="w-12 h-12 text-on-surface/30" />}
            title="Brak powiadomień"
            description="Nie znaleziono żadnych powiadomień spełniających wybrane kryteria."
          />
        ) : (
          items.map((notification) => {
            const seniorName = notification.seniorId
              ? seniorMap[notification.seniorId]
              : undefined;

            return (
              <NotificationItem
                key={notification.notificationId}
                notification={notification}
                seniorName={seniorName}
                onMarkAsRead={onMarkAsRead}
                onOpenDetails={onOpenDetails}
                isMarkingRead={isMarkingRead}
              />
            );
          })
        )}
      </div>

      {hasNextPage && onFetchNextPage && (
        <LoadMoreButton
          onClick={onFetchNextPage}
          isLoading={isFetchingNextPage}
          label="Załaduj starsze powiadomienia"
        />
      )}
    </div>
  );
};
