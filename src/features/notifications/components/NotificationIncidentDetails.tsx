import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle,
  MapPin,
  Clock,
  User,
  FileText,
} from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Spinner } from '../../../components/ui/Spinner';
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
      <div className="flex items-center justify-center p-6 bg-background rounded-xl border border-input-border-subtle">
        <Spinner size="md" />
        <span className="ml-3 text-body-small text-on-surface/70">
          Wczytywanie statusu incydentu...
        </span>
      </div>
    );
  }

  if (isError || !incident) {
    return (
      <div className="p-4 bg-background rounded-xl border border-input-border-subtle text-body-small text-on-surface/60">
        Brak dodatkowych informacji o incydencie powiązanym.
      </div>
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
    <div className="flex flex-col gap-3 sm:gap-4 p-3.5 sm:p-5 rounded-xl border border-input-border-subtle bg-surface shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pb-3 border-b border-input-border-subtle/50">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0" />
          <h4 className="text-title-small font-bold text-on-surface">
            Zarządzanie powiązanym incydentem
          </h4>
        </div>

        <div>
          {incident.status === 'open' && (
            <span className="text-body-small font-bold text-error">
              Status: Otwarty
            </span>
          )}
          {incident.status === 'acknowledged' && (
            <span className="text-body-small font-bold text-amber-700">
              Status: W trakcie reakcji
            </span>
          )}
          {incident.status === 'resolved' && (
            <span className="text-body-small font-bold text-green-700">
              Status: Rozwiązany
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-body-small text-on-surface/80">
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-on-surface/50 shrink-0" />
          <span>Zgłoszono: {occurredDate}</span>
        </div>

        {incident.position?.coordinates && (
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-on-surface/50 shrink-0" />
            <span>
              Pozycja GPS: {incident.position.coordinates.latitude.toFixed(4)},{' '}
              {incident.position.coordinates.longitude.toFixed(4)}
            </span>
          </div>
        )}

        {incident.details.kind === 'geofenceExit' && (
          <div className="col-span-1 md:col-span-2">
            <span>Strefa: {incident.details.zoneName}</span>
          </div>
        )}

        {incident.details.kind === 'lowBattery' && (
          <div className="col-span-1 md:col-span-2">
            <span>Poziom baterii: {incident.details.batteryLevelPercent}%</span>
          </div>
        )}

        {incident.acknowledgedBy && acknowledgedDate && (
          <div className="flex items-center gap-1.5 col-span-1 md:col-span-2">
            <User className="w-4 h-4 text-on-surface/50 shrink-0" />
            <span>
              Potwierdzono reakcję przez:{' '}
              <strong>
                {incident.acknowledgedBy.firstName}{' '}
                {incident.acknowledgedBy.lastName}
              </strong>{' '}
              ({acknowledgedDate})
            </span>
          </div>
        )}

        {incident.resolvedBy && resolvedDate && (
          <div className="flex items-center gap-1.5 col-span-1 md:col-span-2">
            <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
            <span>
              Rozwiązano przez:{' '}
              <strong>
                {incident.resolvedBy.firstName} {incident.resolvedBy.lastName}
              </strong>{' '}
              ({resolvedDate})
            </span>
          </div>
        )}

        {incident.resolutionNote && (
          <div className="flex items-start gap-1.5 col-span-1 md:col-span-2 bg-background p-3 rounded-lg border border-input-border-subtle">
            <FileText className="w-4 h-4 text-on-surface/50 mt-0.5 shrink-0" />
            <span>Notatka: {incident.resolutionNote}</span>
          </div>
        )}
      </div>

      {incident.status !== 'resolved' && (
        <div className="flex flex-col gap-3 pt-3 border-t border-input-border-subtle/50">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full">
            {incident.status === 'open' && (
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ShieldCheck className="w-4 h-4" />}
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
                leftIcon={<CheckCircle className="w-4 h-4" />}
                onClick={() => setShowResolveForm(true)}
                className="w-full sm:w-auto"
              >
                Rozwiąż incydent
              </Button>
            )}
          </div>

          {showResolveForm && (
            <div className="flex flex-col gap-2 p-3 bg-background rounded-lg border border-input-border-subtle">
              <Input
                label="Notatka rozwiązania (opcjonalnie)"
                placeholder="np. Skontaktowano się telefonicznie z podopiecznym."
                value={resolutionNote}
                onChange={(e) => setResolutionNote(e.target.value)}
              />
              <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2 mt-1">
                <Button
                  variant="text"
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
    </div>
  );
};

