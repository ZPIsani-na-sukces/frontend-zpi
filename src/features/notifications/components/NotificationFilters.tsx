import React from 'react';
import { FilterX, Inbox, MailCheck, MailQuestion } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Select } from '../../../components/ui/Select';
import { ButtonTabs, type ButtonTab } from '../../../components/ui/ButtonTabs';
import type { NotificationType } from '../../../types/notifications.types';
import type { SeniorSummaryDto } from '../../../types/care.types';

export type ReadStatusFilter = 'all' | 'unread' | 'read';

export interface NotificationFiltersState {
  status: ReadStatusFilter;
  type: NotificationType | '';
  seniorId: string;
}

interface NotificationFiltersProps {
  filters: NotificationFiltersState;
  onChange: (filters: NotificationFiltersState) => void;
  onReset: () => void;
  seniors: SeniorSummaryDto[];
  activeSenior: SeniorSummaryDto | null;
}

const statusTabs: readonly ButtonTab<ReadStatusFilter>[] = [
  { id: 'all', label: 'Wszystkie', icon: <Inbox className="w-4 h-4 shrink-0" /> },
  { id: 'unread', label: 'Nieprzeczytane', icon: <MailQuestion className="w-4 h-4 shrink-0" /> },
  { id: 'read', label: 'Przeczytane', icon: <MailCheck className="w-4 h-4 shrink-0" /> },
];

export const NotificationFilters: React.FC<NotificationFiltersProps> = ({
  filters,
  onChange,
  onReset,
  seniors,
  activeSenior,
}) => {
  const isFiltered =
    filters.status !== 'all' || filters.type !== '' || filters.seniorId !== '';

  const seniorOptions = [
    { value: '', label: 'Wszyscy podopieczni' },
    ...(activeSenior
      ? [
          {
            value: activeSenior.senior.userId,
            label: `Tylko aktywny: ${activeSenior.senior.firstName} ${activeSenior.senior.lastName}`,
          },
        ]
      : []),
    ...seniors
      .filter((s) => s.senior.userId !== activeSenior?.senior.userId)
      .map((s) => ({
        value: s.senior.userId,
        label: `${s.senior.firstName} ${s.senior.lastName}`,
      })),
  ];

  const typeOptions = [
    { value: '', label: 'Wszystkie kategorie' },
    { value: 'sos', label: 'Alerty SOS' },
    { value: 'geofenceExit', label: 'Geostrefy — wyjście' },
    { value: 'geofenceEntry', label: 'Geostrefy — wejście' },
    { value: 'lowBattery', label: 'Poziom baterii' },
    { value: 'routineReminder', label: 'Zadania i leki' },
    { value: 'careInvitation', label: 'Zaproszenia do opieki' },
  ];

  return (
    <div className="flex flex-col gap-3 sm:gap-4 bg-surface p-3 sm:p-4 rounded-xl border border-input-border-subtle shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <ButtonTabs
          tabs={statusTabs}
          activeTab={filters.status}
          onChange={(status) => onChange({ ...filters, status })}
          size="md"
          className="w-full sm:w-auto"
        />

        {isFiltered && (
          <Button
            variant="text"
            size="sm"
            leftIcon={<FilterX className="w-4 h-4" />}
            onClick={onReset}
            className="self-end sm:self-auto text-on-surface/70 hover:text-error"
          >
            Wyczyść filtry
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-input-border-subtle/40">
        <Select
          label="Kategoria alertu"
          options={typeOptions}
          value={filters.type}
          onChange={(e) =>
            onChange({ ...filters, type: e.target.value as NotificationType | '' })
          }
        />

        <Select
          label="Filtruj wg podopiecznego"
          options={seniorOptions}
          value={filters.seniorId}
          onChange={(e) => onChange({ ...filters, seniorId: e.target.value })}
        />
      </div>
    </div>
  );
};
