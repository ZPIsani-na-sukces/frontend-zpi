import React from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { Badge } from '../../../../components/ui/Badge';
import type { IncidentDto } from '../../../../types/incidents.types';
import { pluralizePl } from '../../utils/formatters';
import { DashboardStatCard } from '../DashboardStatCard';

export interface DashboardSecurityCardProps {
  activeIncidents: IncidentDto[];
  unreadNotificationsCount: number;
  onClick: () => void;
}

export const DashboardSecurityCard: React.FC<DashboardSecurityCardProps> = ({
  activeIncidents,
  unreadNotificationsCount,
  onClick,
}) => {
  const incidentsCount = activeIncidents.length;
  const hasSosIncident = activeIncidents.some((incident) => incident.type === 'sos');

  return (
    <DashboardStatCard
      title="Bezpieczeństwo"
      onClick={onClick}
      icon={
        incidentsCount > 0 ? (
          <ShieldAlert className="w-5 h-5 text-error shrink-0" />
        ) : (
          <ShieldCheck className="w-5 h-5 text-gray-400 shrink-0" />
        )
      }
      footer={
        <>
          <span>Nieprzeczytane powiadomienia</span>
          <span className="font-bold text-gray-900">{unreadNotificationsCount}</span>
        </>
      }
    >
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-headline-small font-bold text-gray-900">
          {incidentsCount === 0
            ? 'Brak alertów'
            : `${incidentsCount} ${pluralizePl(incidentsCount, ['incydent', 'incydenty', 'incydentów'])}`}
        </span>
        {hasSosIncident && (
          <Badge variant="error" size="sm">
            SOS
          </Badge>
        )}
      </div>
    </DashboardStatCard>
  );
};

