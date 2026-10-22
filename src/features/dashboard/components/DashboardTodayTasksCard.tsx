import React from 'react';
import { ListTodo } from 'lucide-react';
import { ErrorState } from '../../../components/ui/ErrorState';
import { Card, CardContent } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { Spinner } from '../../../components/ui/Spinner';
import { EmptyState } from '../../../components/ui/EmptyState';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
} from '../../../components/ui/Table';
import type { TaskOccurrenceDto } from '../../../types/routines.types';
import { DASHBOARD_VISIBLE_ITEMS } from '../constants';
import { sortOccurrencesByPriority } from '../utils/occurrences';
import { DashboardCardHeader } from './DashboardCardHeader';
import { DashboardTaskListItem } from './DashboardTaskListItem';
import { DashboardTaskTableRow } from './DashboardTaskTableRow';

export interface DashboardTodayTasksCardProps {
  occurrences: TaskOccurrenceDto[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
  onNavigateRoutines: () => void;
}

export const DashboardTodayTasksCard: React.FC<DashboardTodayTasksCardProps> = ({
  occurrences,
  isLoading,
  isError = false,
  onRetry,
  onNavigateRoutines,
}) => {
  const visibleOccurrences = sortOccurrencesByPriority(occurrences).slice(
    0,
    DASHBOARD_VISIBLE_ITEMS.tasks
  );

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      );
    }

    if (isError) {
      return (
        <ErrorState description="Nie udało się pobrać dzisiejszych zadań." onRetry={onRetry} compact className="py-8 px-4" />
      );
    }

    if (visibleOccurrences.length === 0) {
      return (
        <EmptyState
          icon={<ListTodo className="w-8 h-8" />}
          title="Brak zaplanowanych zadań na dziś"
          description="Dodaj harmonogram leków, posiłków lub nawodnienia w zakładce Zadania."
          action={
            <Button variant="secondary" size="sm" onClick={onNavigateRoutines}>
              Przejdź do zadań
            </Button>
          }
          className="py-8 px-4"
        />
      );
    }

    return (
      <>
        <div className="hidden md:block">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Zadanie</TableHead>
                <TableHead>Typ</TableHead>
                <TableHead>Godzina</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visibleOccurrences.map((occurrence) => (
                <DashboardTaskTableRow
                  key={occurrence.occurrenceId}
                  occurrence={occurrence}
                  onSelect={onNavigateRoutines}
                />
              ))}
            </TableBody>
          </Table>
        </div>

        <ul className="divide-y divide-gray-100 md:hidden">
          {visibleOccurrences.map((occurrence) => (
            <DashboardTaskListItem
              key={occurrence.occurrenceId}
              occurrence={occurrence}
              onSelect={onNavigateRoutines}
            />
          ))}
        </ul>
      </>
    );
  };

  return (
    <Card shadow="xs" className="overflow-hidden">
      <DashboardCardHeader
        icon={ListTodo}
        title="Dzisiejsze zadania"
        actionLabel="Zarządzaj zadaniami"
        onAction={onNavigateRoutines}
      />
      <CardContent className="p-0">{renderContent()}</CardContent>
    </Card>
  );
};
