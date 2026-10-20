import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { TaskOccurrenceDto } from '../../../../types/routines.types';
import { getOccurrenceStats } from '../../utils/occurrences';
import { DashboardStatCard } from '../DashboardStatCard';

export interface DashboardTasksSummaryCardProps {
  occurrences: TaskOccurrenceDto[];
  onClick: () => void;
}

export const DashboardTasksSummaryCard: React.FC<DashboardTasksSummaryCardProps> = ({
  occurrences,
  onClick,
}) => {
  const { total, confirmed, pending, missedOrSkipped } = getOccurrenceStats(occurrences);

  return (
    <DashboardStatCard
      title="Dzisiejsze zadania"
      onClick={onClick}
      icon={<CheckCircle2 className="w-5 h-5 text-gray-400 shrink-0" />}
      footer={
        <>
          <span>Oczekujące: {pending}</span>
          <span>Pominięte: {missedOrSkipped}</span>
        </>
      }
    >
      <div className="flex items-baseline gap-2">
        <span className="text-headline-small font-bold text-gray-900">
          {confirmed}/{total}
        </span>
        <span className="text-body-small text-gray-500">wykonanych</span>
      </div>
    </DashboardStatCard>
  );
};

