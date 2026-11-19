import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useMedicalRecordsList } from '../../hooks/queries/useMedicalRecords';
import { PageLayout } from '../../components/layout/PageLayout';
import { NoSeniorSelectedState } from '../../components/layout/NoSeniorSelectedState';
import { PageHeader, Button, Input, Select, EmptyState, Spinner } from '../../components/ui';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { Search, Plus } from 'lucide-react';
import { ErrorState } from '../../components/ui/ErrorState';
import type { MedicalRecordType } from '../../types/medicalRecords.types';
import { MedicalRecordsTable } from './components/MedicalRecordsTable';
import { AddMedicalRecordModal } from './components/AddMedicalRecordModal';
import { RECORD_TYPE_FILTER_OPTIONS, RECORD_SORT_OPTIONS } from './constants';

export const MedicalRecordsContainer: React.FC = () => {
  const { seniorId, isLoadingSeniors } = useActiveSenior();
  
  const [search, setSearch] = useState('');
  const [recordType, setRecordType] = useState<MedicalRecordType | ''>('');
  const [sort, setSort] = useState('-documentDate');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useMedicalRecordsList(
    seniorId, 
    { search, recordType, sort }
  );

  if (isLoadingSeniors) {
    return (
      <PageLayout>
        <div className="flex justify-center p-10">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!seniorId) {
    return (
      <PageLayout>
        <PageHeader
          title="Historia medyczna"
          description="Przeglądaj i zarządzaj dokumentacją medyczną podopiecznego."
        />
        <NoSeniorSelectedState />
      </PageLayout>
    );
  }

  const allItems = data?.pages.flatMap((page) => page.items) || [];

  return (
    <PageLayout>
      <PageHeader
        title="Historia medyczna"
        description="Przeglądaj i zarządzaj dokumentacją medyczną podopiecznego."
        action={
          <Button onClick={() => setIsAddModalOpen(true)} className="w-full sm:w-auto whitespace-nowrap" leftIcon={<Plus className="w-4 h-4 mr-2" />}>
            Dodaj dokument
          </Button>
        }
      />

      <div className="flex flex-col gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-1">
          <Input
            placeholder="Szukaj dokumentów..."
            aria-label="Szukaj dokumentów"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
          />
          <Select
            options={RECORD_TYPE_FILTER_OPTIONS}
            value={recordType}
            onChange={(e) => setRecordType(e.target.value as MedicalRecordType | '')}
            aria-label="Typ dokumentu"
          />
          <Select
            options={RECORD_SORT_OPTIONS}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sortuj"
          />
        </div>

        {isLoading ? (
          <div className="flex justify-center p-8 sm:p-10">
            <Spinner size="lg" />
          </div>
        ) : isError ? (
          <ErrorState description="Nie udało się pobrać dokumentacji medycznej z serwera." onRetry={() => refetch()} className="py-10" />
        ) : allItems.length === 0 ? (
          <EmptyState
            title="Brak dokumentów"
            description="Nie znaleziono żadnych dokumentów medycznych. Dodaj pierwszy wpis, aby rozpocząć."
            className="py-10"
          />
        ) : (
          <>
            <MedicalRecordsTable records={allItems} seniorId={seniorId} />
            {hasNextPage && (
              <div className="mt-4 sm:mt-6 flex justify-center">
                <LoadMoreButton
                  onClick={() => fetchNextPage()}
                  isLoading={isFetchingNextPage}
                />
              </div>
            )}
          </>
        )}
      </div>

      <AddMedicalRecordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        seniorId={seniorId}
      />
    </PageLayout>
  );
};
