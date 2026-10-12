import React from 'react';
import { useIncident } from '../../../hooks/queries/useIncidents';

interface IncidentStatusCellProps {
  seniorId: string | null;
  incidentId: string | null;
}

export const IncidentStatusCell: React.FC<IncidentStatusCellProps> = ({
  seniorId,
  incidentId,
}) => {
  const { data: incident, isLoading } = useIncident(seniorId, incidentId);

  if (!seniorId || !incidentId) {
    return <span className="text-body-small text-on-surface/40">—</span>;
  }

  if (isLoading) {
    return <span className="text-body-small text-on-surface/40">...</span>;
  }

  if (!incident) {
    return <span className="text-body-small text-on-surface/40">—</span>;
  }

  if (incident.status === 'open') {
    return (
      <span className="text-body-small font-bold text-error">
        Otwarty
      </span>
    );
  }

  if (incident.status === 'acknowledged') {
    return (
      <span className="text-body-small font-semibold text-amber-700">
        W reakcji
      </span>
    );
  }

  if (incident.status === 'resolved') {
    return (
      <span className="text-body-small text-green-700">
        Rozwiązany
      </span>
    );
  }

  return <span className="text-body-small text-on-surface/40">—</span>;
};

