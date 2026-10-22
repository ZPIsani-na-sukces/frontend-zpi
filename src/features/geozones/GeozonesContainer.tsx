import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useGeozones, useHomeAddress, useLatestLocation } from '../../hooks/queries/useGeozones';
import { useCreateGeozone, useUpdateGeozone, useDeleteGeozone, useUpdateHomeAddress } from '../../hooks/mutations/useGeozones';
import { HomeAddressForm } from './components/HomeAddressForm';
import { GeozonesMap } from './components/GeozonesMap';
import { GeozoneModal } from './components/GeozoneModal';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { PageHeader } from '../../components/ui/PageHeader';
import { ButtonTabs } from '../../components/ui/ButtonTabs';
import { Spinner } from '../../components/ui/Spinner';
import { MapPin, Home } from 'lucide-react';
import { ErrorState } from '../../components/ui/ErrorState';

import type { GeoZoneDto, SaveGeoZoneRequest, SaveHomeAddressRequest } from '../../types/geozones.types';

import { PageLayout } from '../../components/layout/PageLayout';
import { NoSeniorSelectedState } from '../../components/layout/NoSeniorSelectedState';

export const GeozonesContainer: React.FC = () => {
  const { seniorId, seniorName, isLoadingSeniors } = useActiveSenior();

  const { data: geozones = [], isLoading: isLoadingGeozones, isError: isErrorGeozones, refetch: refetchGeozones } = useGeozones(seniorId);
  const { data: homeAddress, isLoading: isLoadingHome, isError: isErrorHome, refetch: refetchHome } = useHomeAddress(seniorId);
  const { data: latestLocation } = useLatestLocation(seniorId);

  const createMutation = useCreateGeozone();
  const updateMutation = useUpdateGeozone();
  const deleteMutation = useDeleteGeozone();
  const updateHomeMutation = useUpdateHomeAddress();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingZone, setEditingZone] = useState<GeoZoneDto | undefined>(undefined);
  const [zoneToDelete, setZoneToDelete] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'geozones' | 'home'>('geozones');

  const handleOpenCreateModal = () => {
    setEditingZone(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (zone: GeoZoneDto) => {
    setEditingZone(zone);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingZone(undefined);
  };

  const handleSaveGeozone = (data: SaveGeoZoneRequest) => {
    if (!seniorId) return;
    
    if (editingZone) {
      updateMutation.mutate(
        { seniorId, zoneId: editingZone.zoneId, data, etag: editingZone.version },
        { onSuccess: handleCloseModal }
      );
    } else {
      createMutation.mutate(
        { seniorId, data },
        { onSuccess: handleCloseModal }
      );
    }
  };

  const handleDeleteGeozone = (zoneId: string) => {
    setZoneToDelete(zoneId);
  };

  const handleConfirmDeleteZone = () => {
    const zone = geozones.find((z) => z.zoneId === zoneToDelete);
    if (!seniorId || !zone) return;
    deleteMutation.mutate(
      { seniorId, zoneId: zone.zoneId, etag: zone.version },
      {
        onSuccess: () => {
          setZoneToDelete(null);
        }
      }
    );
  };

  const handleSaveHomeAddress = (data: SaveHomeAddressRequest) => {
    if (!seniorId) return;
    updateHomeMutation.mutate({ seniorId, data, etag: homeAddress?.version });
  };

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
          title="Zarządzanie geostrefami"
          description="Skonfiguruj adres domowy oraz obszary bezpieczne dla seniora."
        />
        <NoSeniorSelectedState />
      </PageLayout>
    );
  }

  if (isLoadingGeozones || isLoadingHome) {
    return (
      <PageLayout>
        <div className="flex justify-center p-8 sm:p-10">
          <Spinner />
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <PageHeader 
        title="Zarządzanie geostrefami" 
        description="Skonfiguruj adres domowy oraz obszary bezpieczne dla seniora."
        action={
          activeTab === 'geozones' && (
            <Button onClick={handleOpenCreateModal} className="w-full sm:w-auto flex items-center justify-center gap-2">
              Dodaj geostrefę
            </Button>
          )
        }
      />

      <ButtonTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'geozones', label: 'Geostrefy', icon: <MapPin className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> },
          { id: 'home', label: 'Adres domowy', icon: <Home className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" /> },
        ]}
      />

      {activeTab === 'home' && (
        isErrorHome ? (
          <ErrorState description="Nie udało się pobrać adresu domowego z serwera." onRetry={() => refetchHome()} className="py-10" />
        ) : (
          <HomeAddressForm
            initialData={homeAddress}
            onSave={handleSaveHomeAddress}
            isLoading={updateHomeMutation.isPending}
          />
        )
      )}

      {activeTab === 'geozones' && (
        isErrorGeozones ? (
          <ErrorState description="Nie udało się pobrać geostref z serwera." onRetry={() => refetchGeozones()} className="py-10" />
        ) : (
          <GeozonesMap
            geozones={geozones}
            homeAddress={homeAddress}
            latestLocation={latestLocation}
            seniorName={seniorName}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteGeozone}
          />
        )
      )}

      <GeozoneModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveGeozone}
        initialData={editingZone}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <ConfirmDialog
        isOpen={Boolean(zoneToDelete)}
        onClose={() => setZoneToDelete(null)}
        onConfirm={handleConfirmDeleteZone}
        title="Usuń strefę"
        description="Czy na pewno chcesz usunąć tę strefę?"
        confirmText="Usuń"
        cancelText="Anuluj"
        variant="danger"
        isLoading={deleteMutation.isPending}
      />
    </PageLayout>
  );
};
