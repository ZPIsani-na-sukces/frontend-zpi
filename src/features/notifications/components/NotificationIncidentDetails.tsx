import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Input,
  Spinner,
} from '../../../components/ui';
import { useIncident } from '../../../hooks/queries/useIncidents';
import {
  useAcknowledgeIncident,
  useResolveIncident,
} from '../../../hooks/mutations/useIncidents';

interface NotificationIncidentDetailsProps {
  seniorId: string;
  incidentId: string;
}

export const NotificationIncidentDetails: React.FC<
  NotificationIncidentDetailsProps
> = ({ seniorId, incidentId }) => {
  const { data: incident, isLoading, isError } = useIncident(
    seniorId,
    incidentId
  );
  const acknowledgeMutation = useAcknowledgeIncident();
  const resolveMutation = useResolveIncident();

  const [resolutionNote, setResolutionNote] = useState('');
  const [showResolveForm, setShowResolveForm] = useState(false);

  if (isLoading) {
    return (
      <Card shadow="none">
        <CardContent className="flex items-center justify-center p-6">
          <Spinner size="md" />
          <span className="ml-3 text-body-small text-on-surface/70">
            Wczytywanie statusu incydentu...
          </span>
        </CardContent>
      </Card>
    );
  }

  if (isError || !incident) {
    return (
      <Card shadow="none">
        <CardContent className="text-body-small text-on-surface/60">
          Brak dodatkowych informacji o incydencie powiązanym.
        </CardContent>
      </Card>
    );
  }

  const handleAcknowledge = () => {
    acknowledgeMutation.mutate({ seniorId, incidentId });
  };

  const handleResolve = () => {
    resolveMutation.mutate(
      {
        seniorId,
        incidentId,
        data: { note: resolutionNote.trim() || null },
      },
      {
        onSuccess: () => {
          setShowResolveForm(false);
          setResolutionNote('');
        },
      }
    );
  };

  const occurredDate = new Date(incident.occurredAt).toLocaleString('pl-PL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const acknowledgedDate = incident.acknowledgedAt
    ? new Date(incident.acknowledgedAt).toLocaleString('pl-PL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const resolvedDate = incident.resolvedAt
    ? new Date(incident.resolvedAt).toLocaleString('pl-PL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  return (
    <Card shadow="none">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 space-y-0">
        <CardTitle className="text-title-medium">Powiązany incydent</CardTitle>

        <div>
          {incident.status === 'open' && (
            <span className="text-body-small font-semibold text-error">
              Status: Otwarty
            </span>
          )}
          {incident.status === 'acknowledged' && (
            <span className="text-body-small font-semibold text-amber-700">
              Status: W trakcie reakcji
            </span>
          )}
          {incident.status === 'resolved' && (
            <span className="text-body-small font-semibold text-green-700">
              Status: Rozwiązany
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5 text-body-medium text-on-surface/80">
          <div>Zgłoszono: {occurredDate}</div>

          {incident.position?.coordinates && (
            <div>
              Pozycja GPS: {incident.position.coordinates.latitude.toFixed(4)},{' '}
              {incident.position.coordinates.longitude.toFixed(4)}
            </div>
          )}

          {incident.details.kind === 'geofenceExit' && (
            <div>Strefa: {incident.details.zoneName}</div>
          )}

          {incident.details.kind === 'lowBattery' && (
            <div>Poziom baterii: {incident.details.batteryLevelPercent}%</div>
          )}

          {incident.acknowledgedBy && acknowledgedDate && (
            <div>
              Potwierdzono reakcję przez:{' '}
              <span className="font-medium text-on-surface">
                {incident.acknowledgedBy.firstName}{' '}
                {incident.acknowledgedBy.lastName}
              </span>{' '}
              ({acknowledgedDate})
            </div>
          )}

          {incident.resolvedBy && resolvedDate && (
            <div>
              Rozwiązano przez:{' '}
              <span className="font-medium text-on-surface">
                {incident.resolvedBy.firstName} {incident.resolvedBy.lastName}
              </span>{' '}
              ({resolvedDate})
            </div>
          )}

          {incident.resolutionNote && (
            <div>Notatka: {incident.resolutionNote}</div>
          )}
        </div>

        {incident.status !== 'resolved' && (
          <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full">
              {incident.status === 'open' && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleAcknowledge}
                  isLoading={acknowledgeMutation.isPending}
                  className="w-full sm:w-auto"
                >
                  Potwierdź reakcję
                </Button>
              )}

              {!showResolveForm && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowResolveForm(true)}
                  className="w-full sm:w-auto"
                >
                  Rozwiąż incydent
                </Button>
              )}
            </div>

            {showResolveForm && (
              <div className="flex flex-col gap-3 pt-2">
                <Input
                  label="Notatka rozwiązania (opcjonalnie)"
                  placeholder="np. Skontaktowano się telefonicznie z podopiecznym."
                  value={resolutionNote}
                  onChange={(e) => setResolutionNote(e.target.value)}
                />
                <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowResolveForm(false)}
                    className="w-full sm:w-auto"
                  >
                    Anuluj
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={handleResolve}
                    isLoading={resolveMutation.isPending}
                    className="w-full sm:w-auto"
                  >
                    Zapisz i rozwiąż
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

