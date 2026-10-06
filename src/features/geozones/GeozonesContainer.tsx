import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useGeozones, useHomeAddress } from '../../hooks/queries/useGeozones';
import { useCreateGeozone, useUpdateGeozone, useDeleteGeozone, useUpdateHomeAddress } from '../../hooks/mutations/useGeozones';
import { HomeAddressForm } from './components/HomeAddressForm';
import { GeozonesMap } from './components/GeozonesMap';
import { GeozoneModal } from './components/GeozoneModal';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { PageHeader } from '../../components/ui/PageHeader';
import { MapPin, Home } from 'lucide-react';

import type { GeoZoneDto, SaveGeoZoneRequest, SaveHomeAddressRequest } from '../../types/geozones.types';

import { PageLayout } from '../../components/layout/PageLayout';

export const GeozonesContainer: React.FC = () => {
  const { activeSenior } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;

  const { data: geozones = [], isLoading: isLoadingGeozones } = useGeozones(seniorId);
  const { data: homeAddress, isLoading: isLoadingHome } = useHomeAddress(seniorId);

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
        { seniorId, zoneId: editingZone.zoneId, data },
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
    if (!seniorId || !zoneToDelete) return;
    deleteMutation.mutate(
      { seniorId, zoneId: zoneToDelete },
      {
        onSuccess: () => {
          setZoneToDelete(null);
        }
      }
    );
  };

  const handleSaveHomeAddress = (data: SaveHomeAddressRequest) => {
    if (!seniorId) return;
    updateHomeMutation.mutate({ seniorId, data });
  };

  if (!seniorId) {
    return <div className="p-4 text-center">Wybierz seniora, aby zarządzać geostrefami.</div>;
  }

  if (isLoadingGeozones || isLoadingHome) {
    return <div className="p-4 text-center">Ładowanie...</div>;
  }

  return (
    <PageLayout>
      <PageHeader 
        title="Zarządzanie geostrefami" 
        description="Skonfiguruj adres domowy oraz obszary bezpieczne dla seniora."
        action={
          activeTab === 'geozones' && (
            <Button onClick={handleOpenCreateModal} className="flex items-center gap-2">
              Dodaj geostrefę
            </Button>
          )
        }
      />

      <div className="flex gap-2">
        <Button
          variant={activeTab === 'geozones' ? 'primary' : 'secondary'}
          size="lg"
          leftIcon={<MapPin className="w-5 h-5" />}
          onClick={() => setActiveTab('geozones')}
          className="flex-1"
        >
          Geostrefy
        </Button>
        <Button
          variant={activeTab === 'home' ? 'primary' : 'secondary'}
          size="lg"
          leftIcon={<Home className="w-5 h-5" />}
          onClick={() => setActiveTab('home')}
          className="flex-1"
        >
          Adres domowy
        </Button>
      </div>

      {activeTab === 'home' && (
        <HomeAddressForm
          initialData={homeAddress}
          onSave={handleSaveHomeAddress}
          isLoading={updateHomeMutation.isPending}
        />
      )}

      {activeTab === 'geozones' && (
        <GeozonesMap
          geozones={geozones}
          homeAddress={homeAddress}
          onEdit={handleOpenEditModal}
          onDelete={handleDeleteGeozone}
        />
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
