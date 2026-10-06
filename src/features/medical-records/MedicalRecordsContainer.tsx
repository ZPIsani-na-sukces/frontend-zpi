import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useMedicalRecordsList } from '../../hooks/queries/useMedicalRecords';
import { PageLayout } from '../../components/layout/PageLayout';
import { Button, Input, Select, EmptyState, Spinner } from '../../components/ui';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { Search, Plus } from 'lucide-react';
import type { MedicalRecordType } from '../../types/medicalRecords.types';
import { MedicalRecordsTable } from './components/MedicalRecordsTable';
import { AddMedicalRecordModal } from './components/AddMedicalRecordModal';

const TYPE_OPTIONS: { value: MedicalRecordType | ''; label: string }[] = [
  { value: '', label: 'Wszystkie typy' },
  { value: 'testResult', label: 'Wyniki badań' },
  { value: 'prescription', label: 'Recepta' },
  { value: 'dischargeSummary', label: 'Wypis ze szpitala' },
  { value: 'consultation', label: 'Konsultacja' },
  { value: 'other', label: 'Inne' }
];

const SORT_OPTIONS = [
  { value: '-documentDate', label: 'Od najnowszych (data dokumentu)' },
  { value: 'documentDate', label: 'Od najstarszych (data dokumentu)' },
  { value: '-createdAt', label: 'Ostatnio dodane' },
  { value: 'title', label: 'Alfabetycznie po tytule' }
];

export const MedicalRecordsContainer: React.FC = () => {
  const { activeSenior } = useActiveSenior();
  
  const [search, setSearch] = useState('');
  const [recordType, setRecordType] = useState<MedicalRecordType | ''>('');
  const [sort, setSort] = useState('-documentDate');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useMedicalRecordsList(
    activeSenior?.senior.userId ?? '', 
    { search, recordType, sort }
  );

  if (!activeSenior) {
    return (
      <PageLayout title="Historia medyczna">
        <EmptyState title="Wybierz podopiecznego" description="Wybierz podopiecznego z górnego paska, aby zobaczyć jego historię medyczną." />
      </PageLayout>
    );
  }

  const allItems = data?.pages.flatMap((page) => page.items) || [];

  return (
    <PageLayout title="Historia medyczna">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <Input
              placeholder="Szukaj dokumentów..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            />
            <Select
              options={TYPE_OPTIONS}
              value={recordType}
              onChange={(e) => setRecordType(e.target.value as MedicalRecordType | '')}
              placeholder="Typ dokumentu"
            />
            <Select
              options={SORT_OPTIONS}
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              placeholder="Sortuj"
            />
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="whitespace-nowrap" leftIcon={<Plus className="w-4 h-4 mr-2" />}>
            Dodaj dokument
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-8">
            <Spinner size="lg" />
          </div>
        ) : allItems.length === 0 ? (
          <EmptyState
            title="Brak dokumentów"
            description="Nie znaleziono żadnych dokumentów medycznych. Dodaj pierwszy wpis, aby rozpocząć."
          />
        ) : (
          <>
            <MedicalRecordsTable records={allItems} seniorId={activeSenior.senior.userId} />
            {hasNextPage && (
              <LoadMoreButton
                onClick={() => fetchNextPage()}
                isLoading={isFetchingNextPage}
              />
            )}
          </>
        )}
      </div>

      <AddMedicalRecordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        seniorId={activeSenior.senior.userId}
      />
    </PageLayout>
  );
};
