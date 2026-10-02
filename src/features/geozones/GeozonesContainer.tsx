import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useGeozones, useHomeAddress } from '../../hooks/queries/useGeozones';
import { useCreateGeozone, useUpdateGeozone, useDeleteGeozone, useUpdateHomeAddress } from '../../hooks/mutations/useGeozones';
import { HomeAddressForm } from './components/HomeAddressForm';
import { GeozonesMap } from './components/GeozonesMap';
import { GeozoneModal } from './components/GeozoneModal';
import { Button } from '../../components/ui/Button';
import { Plus } from 'lucide-react';
import type { GeoZoneDto, SaveGeoZoneRequest, SaveHomeAddressRequest } from '../../types/geozones.types';
import { cn } from '../../lib/utils';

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
    if (!seniorId) return;
    if (window.confirm('Czy na pewno chcesz usunąć tę strefę?')) {
      deleteMutation.mutate({ seniorId, zoneId });
    }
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-title-large font-bold">Zarządzanie geostrefami</h2>
          <p className="text-body-medium text-on-surface-variant">
            Skonfiguruj adres domowy oraz obszary bezpieczne dla seniora.
          </p>
        </div>
        {activeTab === 'geozones' && (
          <Button onClick={handleOpenCreateModal} className="flex items-center gap-2">
            Dodaj geostrefę
          </Button>
        )}
      </div>

      <div className="flex border-b border-black/10 mb-4">
        <button 
          className={cn(
            "px-4 py-2 font-medium text-sm transition-colors border-b-2",
            activeTab === 'geozones' ? "border-primary text-primary" : "border-transparent text-on-surface-variant hover:text-on-surface hover:border-black/20"
          )}
          onClick={() => setActiveTab('geozones')}
        >
          Geostrefy
        </button>
        <button 
          className={cn(
            "px-4 py-2 font-medium text-sm transition-colors border-b-2",
            activeTab === 'home' ? "border-primary text-primary" : "border-transparent text-on-surface-variant hover:text-on-surface hover:border-black/20"
          )}
          onClick={() => setActiveTab('home')}
        >
          Adres domowy
        </button>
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
    </div>
  );
};
